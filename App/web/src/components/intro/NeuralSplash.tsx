'use client';
import { useEffect, useRef, useId, type CSSProperties } from 'react';
import './neural.css';

const motto = 'Personas + IA, creando juntos';
// Coordinates share the wordmark's frame: the spine crosses its letters,
// then folds back to the + that connects the two parts of the signature.
const spine = [[76,117],[107,110],[133,124],[158,109],[190,120],[222,110],[249,126],[258,146],[245,166]];
// One input fans out into seven signal lanes and converges on one output.
// Batch each column into two SVG paths: no per-frame JS or per-edge DOM nodes.
const columns = Array.from({length:13}, (_,i) => {
  if (i === 0 || i === 12) return [spine[i === 0 ? 0 : 8]];
  const spread = 80;
  return Array.from({length:7}, (_,j) => [Math.round(56+i*308/12+4*Math.sin(i*3+j*2)), Math.round(115+(j-3)*spread/3+4*Math.cos(i+j*3))]);
});
const mesh = columns.slice(1).map((nodes,i) => {
  const links:string[] = [];
  for (const [a,start] of columns[i].entries()) for (const [b,end] of nodes.entries()) {
    if (i === 0 || nodes.length === 1 || Math.abs(a-b)<=1) links.push(`M${start}L${end}`);
  }
  return { wires:links.join(''), dots:nodes.map(([x,y])=>`M${x-1.6},${y}h3.2`).join('') };
});
const timing = (delay:number, duration:number): CSSProperties => ({'--delay':`${delay}ms`,'--duration':`${duration}ms`} as CSSProperties);
// Lateral view: frontal pole left, temporal lobe below the lateral fissure,
// separate striated cerebellum and tapering brainstem at the posterior base.
const cortex = 'M64 108 C60 97 68 83 78 80 Q78 65 94 62 Q99 49 118 50 Q127 38 144 42 Q158 29 176 35 Q191 25 209 33 Q227 26 243 36 Q263 31 275 45 Q295 42 304 58 Q320 58 324 74 Q339 78 338 94 Q351 105 344 119 Q350 134 335 144 Q329 156 310 154 C286 151 275 150 260 158 C244 169 229 176 208 177 Q182 188 169 176 Q151 179 143 166 Q132 158 140 145 Q119 151 107 140 Q91 146 82 134 Q65 135 66 121 Q59 116 64 108Z';
const folds = [
  'M77 104 C80 90 96 96 101 84 S95 71 110 64 M87 119 Q95 105 110 107 T126 94 Q131 88 127 79',
  'M124 55 Q114 70 127 73 T147 63 Q151 56 147 48 M158 43 Q150 55 162 62 T167 81',
  'M188 38 C175 49 192 55 179 67 S184 84 170 95 M212 39 C195 47 214 57 198 71 S202 87 187 94',
  'M237 42 Q221 52 231 60 T223 82 M255 47 Q243 57 254 68 T248 86 M275 55 Q261 62 275 76 T270 96',
  'M295 65 Q282 71 294 84 T292 103 M315 83 Q301 88 313 99 T309 118 M331 104 Q318 111 325 120 T313 135',
  'M111 133 C122 124 135 134 149 126 S163 110 179 112 C204 115 210 96 231 98',
  'M149 153 C150 141 168 149 180 136 S202 136 212 124 M167 164 C176 152 191 162 204 148 S224 146 232 133',
  'M203 168 Q218 157 230 159 T252 145 M275 138 Q284 129 294 132 T309 123',
];
function Circuit() {
  const clip = useId();
  return <svg viewBox="0 0 420 266" className="nn-circuit" role="img" aria-label={`Cerebro de perfil. AgenticOS. ${motto}`}>
    <defs><clipPath id={clip}><path d={cortex} style={{fill:'currentColor',stroke:'none'}}/></clipPath></defs>
    <text x="210" y="24" textAnchor="middle" className="nn-caption">AMPLIFICADOR COGNITIVO</text>
    <path className="nn-stem" d="M220 160 Q236 162 239 177 C241 190 251 198 255 212 L268 208 Q257 187 262 171 L275 151Z"/>
    <path className="nn-stem" d="M253 160 C266 149 284 151 304 151 Q328 150 326 165 Q330 178 313 182 Q302 194 282 190 Q266 191 258 180 Q248 174 253 160Z"/>
    <path className="nn-folia" d="M259 162 Q288 154 317 157 M257 168 Q284 160 321 163 M261 174 Q291 166 319 169 M267 180 Q288 173 312 175 M276 185 Q291 180 302 181"/>
    <path className="nn-cortex" d={cortex}/>
    <g className="nn-branches" clipPath={`url(#${clip})`}>{mesh.map(({wires,dots},i)=><g key={i} style={timing(300+i*100,220)}>
      <path className="nn-wires" d={wires}/><path className="nn-dots" d={dots}/>
    </g>)}</g>
    <g className="nn-folds">{folds.map(d=><path key={d} d={d}/>)}</g>
    <image href="/brand/neural-wordmark.svg" x="90" y="75" width="224" height="63"/>
    <g className="nn-spine">{spine.map(([x,y],i)=><g key={x} style={timing(250+i*155,155)}>
      {i>0 && <path pathLength="1" d={`M${spine[i-1]} L${x},${y}`}/>}<circle cx={x} cy={y} r={i===0||i===8?3:2}/>
    </g>)}</g>
    <g className="nn-lead" style={timing(1650,480)}><path pathLength="1" d="M245 166 Q239 179 253 197 L262 210 L250 220 H170 L155 230 V239"/><circle cx="155" cy="239" r="3"/></g>
    <text className="nn-signature" y="252" aria-hidden="true"><tspan x="143" textAnchor="end">Personas</tspan><tspan x="155" textAnchor="middle" fill="var(--color-verde)">+</tspan><tspan x="167">IA, creando juntos</tspan></text>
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
