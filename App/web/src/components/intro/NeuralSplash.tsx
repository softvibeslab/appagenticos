'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import './neural.css';

const motto = 'Personas + IA, creando juntos';
// Coordinates share the wordmark's frame: the spine crosses its letters,
// then folds back to the + that connects the two parts of the signature.
const spine = [[20,98],[67,78],[112,100],[157,83],[208,94],[252,78],[305,96],[354,75],[400,89]];
// One input fans out into seven signal lanes and converges on one output.
// Batch each column into two SVG paths: no per-frame JS or per-edge DOM nodes.
const columns = Array.from({length:13}, (_,i) => {
  if (i === 0 || i === 12) return [spine[i === 0 ? 0 : 8]];
  const spread = 55 * Math.sin(Math.PI*i/12);
  return Array.from({length:7}, (_,j) => [Math.round(20+i*380/12+4*Math.sin(i*3+j*2)), Math.round(93+(j-3)*spread/3+4*Math.cos(i+j*3))]);
});
const mesh = columns.slice(1).map((nodes,i) => {
  const links:string[] = [];
  for (const [a,start] of columns[i].entries()) for (const [b,end] of nodes.entries()) {
    if (i === 0 || nodes.length === 1 || Math.abs(a-b)<=1) links.push(`M${start}L${end}`);
  }
  return { wires:links.join(''), dots:nodes.map(([x,y])=>`M${x-1.6},${y}h3.2`).join('') };
});
const timing = (delay:number, duration:number): CSSProperties => ({'--delay':`${delay}ms`,'--duration':`${duration}ms`} as CSSProperties);
function Circuit() {
  return <svg viewBox="0 0 420 200" className="nn-circuit" role="img" aria-label={`AgenticOS. ${motto}`}>
    <text x="210" y="24" textAnchor="middle" className="nn-caption">AMPLIFICADOR COGNITIVO</text>
    <g className="nn-branches">{mesh.map(({wires,dots},i)=><g key={i} style={timing(300+i*100,220)}>
      <path className="nn-wires" d={wires}/><path className="nn-dots" d={dots}/>
    </g>)}</g>
    <image href="/brand/neural-wordmark.svg" x="30" y="40" width="360" height="96"/>
    <g className="nn-spine">{spine.map(([x,y],i)=><g key={x} style={timing(250+i*155,155)}>
      {i>0 && <path pathLength="1" d={`M${spine[i-1]} L${x},${y}`}/>}<circle cx={x} cy={y} r={i===0||i===8?3:2}/>
    </g>)}</g>
    <g className="nn-lead" style={timing(1650,480)}><path pathLength="1" d="M400 89 L380 128 H174 L155 147 V164"/><circle cx="155" cy="164" r="3"/></g>
    <text className="nn-signature" y="177" aria-hidden="true"><tspan x="143" textAnchor="end">Personas</tspan><tspan x="155" textAnchor="middle" fill="var(--color-verde)">+</tspan><tspan x="167">IA, creando juntos</tspan></text>
  </svg>;
}

export function NeuralSplash({ launch=false }: { launch?:boolean }) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current!;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    if(media.matches || document.hidden || (launch && !(matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & {standalone?:boolean}).standalone))) return;
    let timer:number|undefined;
    const stop=()=>{delete el.dataset.playing;clearTimeout(timer);window.removeEventListener('keydown',key,true);el.removeEventListener('click',stop);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',stop);};
    const key=(e:KeyboardEvent)=>{if(launch || e.key==='Escape' || el.closest('.ib-workbench')?.contains(document.activeElement)){if(launch){e.preventDefault();e.stopPropagation();}stop();}};
    const visibility=()=>{if(document.hidden)stop();};
    const frame=requestAnimationFrame(()=>{
      if(launch){const stamp=String(performance.timeOrigin);try{if(sessionStorage.getItem('agenticos:launch-document')===stamp)return;sessionStorage.setItem('agenticos:launch-document',stamp);}catch{/* Root layout survives route changes. */}}
      el.dataset.playing='true';timer=window.setTimeout(stop,3000);
      window.addEventListener('keydown',key,true);el.addEventListener('click',stop);media.addEventListener('change',stop);document.addEventListener('visibilitychange',visibility);
    });
    return ()=>{cancelAnimationFrame(frame);stop();};
  },[launch]);
  return <div ref={ref} className={launch?'nn-host nn-launch':'nn-host nn-preview'}><Circuit/><button type="button" className="nn-skip">Omitir intro</button></div>;
}
