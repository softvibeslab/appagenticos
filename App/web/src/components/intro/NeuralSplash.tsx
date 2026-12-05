'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import './neural.css';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const DURATION = 3000;

// Deterministic spherical mesh: local connectivity plus bridges across three sectors.
function mesh() {
  const nodes = Array.from({ length: 84 }, (_, i) => {
    const y = 1 - (2 * i + 1) / 84, r = Math.sqrt(1 - y*y), a = i * 2.39996323;
    const x = r * Math.cos(a), z = r * Math.sin(a);
    return { x, y, z, group: Math.floor((Math.atan2(y,x) + Math.PI) / (2*Math.PI/3)) % 3,
      birth: 900 + Math.hypot(x,y) * 1010 + (i % 5) * 16 };
  });
  const edges: [number,number][] = [];
  for (let i=0;i<nodes.length;i++) for (let j=i+1;j<nodes.length;j++) {
    const a=nodes[i], b=nodes[j];
    if ((a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2 < .25) edges.push([i,j]);
  }
  return {nodes,edges};
}

export function NeuralSplash({ launch = false }: { launch?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el=ref.current!;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    // In preview the final brand plate remains visible underneath the take.
    if (media.matches || (launch && !(matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & {standalone?:boolean}).standalone))) return;
    if (launch) {
      const stamp=String(performance.timeOrigin);
      try { if (sessionStorage.getItem('agenticos:launch-document')===stamp) return; sessionStorage.setItem('agenticos:launch-document',stamp); } catch { /* Root layout persists across internal navigation. */ }
    }
    const canvas=el.querySelector('canvas')!, ctx=canvas.getContext('2d');
    if (!ctx) return;
    const {nodes,edges}=mesh();
    const style=getComputedStyle(el);
    const colors=['verde','menta','cristal'].map(c=>style.getPropertyValue('--color-'+c).trim());
    el.dataset.playing='true';
    const rect=canvas.getBoundingClientRect(), side=Math.max(1,rect.width), dpr=Math.min(devicePixelRatio || 1,2);
    canvas.width=canvas.height=Math.round(side*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const start=performance.now(); let raf=0;
    const stop=()=>{delete el.dataset.playing;cancelAnimationFrame(raf);clearTimeout(timer);window.removeEventListener('keydown',key,true);el.removeEventListener('click',stop);media.removeEventListener('change',stop);document.removeEventListener('visibilitychange',visibility);};
    const key=(e: KeyboardEvent)=>{if(launch || e.key==='Escape' || el.closest('.ib-workbench')?.contains(document.activeElement)){if(launch){e.preventDefault();e.stopPropagation();}stop();}};
    const visibility=()=>{if(document.hidden)stop();};
    const timer=window.setTimeout(stop,DURATION);
    window.addEventListener('keydown',key,true);el.addEventListener('click',stop);media.addEventListener('change',stop);document.addEventListener('visibilitychange',visibility);
    const projected=nodes.map(()=>({x:0,y:0,z:0,v:0}));
    const dot=(x:number,y:number,r:number,color:string,alpha:number)=>{ctx.globalAlpha=clamp(alpha);ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();};
    function draw(now:number){
      if(!ctx)return;
      const t=now-start;if(t>=DURATION){stop();return;}
      ctx.clearRect(0,0,side,side);const mid=side/2;
      if(t>=600){
        const pulse=clamp((t-600)/300);ctx.strokeStyle=colors[0];ctx.globalAlpha=.38*(1-pulse);ctx.beginPath();ctx.arc(mid,mid,2+side*.22*pulse,0,2*Math.PI);ctx.stroke();
        dot(mid,mid,3+2*Math.sin(Math.PI*pulse),colors[2],clamp((t-600)/70)*(1-.75*clamp((t-900)/600)));
      }
      if(t>=900){
        const a=.2+Math.min(t-900,1300)*.00027, cos=Math.cos(a),sin=Math.sin(a);
        nodes.forEach((n,i)=>{const p=projected[i];p.v=clamp((t-n.birth)/160);p.z=n.z*cos-n.x*sin;const k=side*.39*(3/(3-p.z*.5))*(.8+.2*p.v);p.x=mid+(n.x*cos+n.z*sin)*k;p.y=mid+n.y*k*.92;});
        edges.forEach(([i,j],e)=>{const p=projected[i],q=projected[j],v=Math.min(p.v,q.v);if(!v)return;
          ctx.globalAlpha=v*(.24+.2*(p.z+1)/2);ctx.strokeStyle=colors[nodes[i].group];ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+(q.x-p.x)*v,p.y+(q.y-p.y)*v);ctx.stroke();
          if(e%13===0&&v===1){const k=((t-900)/650+e*.17)%1;dot(p.x+(q.x-p.x)*k,p.y+(q.y-p.y)*k,1.5,colors[2],.88);}});
        projected.forEach((p,i)=>{if(p.v)dot(p.x,p.y,(1.4+(p.z+1)*.8)*p.v,colors[nodes[i].group],p.v*(.55+.22*(p.z+1)));});
      }
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);return stop;
  },[launch]);
  return <div className={launch?'nn-host nn-launch':'nn-host nn-preview'}>
    {!launch && <p className="nn-end">Personas + IA, creando juntas</p>}
    <div ref={ref} className="nn-take" aria-label="Intro de AgenticOS">
      <canvas aria-hidden="true"/><div className="nn-brand"><Image src="/brand/neural-wordmark.svg" alt="AgenticOS" width={300} height={62} unoptimized loading="eager"/><small>Motor · Evaluación · Control</small></div>
      <button type="button" className="nn-skip">Omitir intro</button>
    </div></div>;
}
