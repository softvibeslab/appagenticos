'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import './neural.css';

const motto = 'Personas + IA, creando juntos';
// Coordinates share the wordmark's frame: the spine crosses its letters,
// then folds back to the + that connects the two parts of the signature.
const spine = [[20,98],[67,78],[112,100],[157,83],[208,94],[252,78],[305,96],[354,75],[400,89]];
const branches = [[1,50,46,99,55],[2,117,132,165,120],[3,177,49,223,60],[5,259,125,291,133],[6,313,53,349,45],[7,374,120,406,109]];
const timing = (delay:number, duration:number): CSSProperties => ({'--delay':`${delay}ms`,'--duration':`${duration}ms`} as CSSProperties);
function Circuit() {
  return <svg viewBox="0 0 420 200" className="nn-circuit" role="img" aria-label={`AgenticOS. ${motto}`}>
    <g className="nn-branches">{branches.map(([i,x,y,u,v])=><g key={i} style={timing(440+i*145,390)}>
      <path pathLength="1" d={`M${spine[i]} L${x},${y} L${u},${v} L${spine[i+1]}`}/><circle cx={x} cy={y} r="2.5"/><circle cx={u} cy={v} r="2"/>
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
