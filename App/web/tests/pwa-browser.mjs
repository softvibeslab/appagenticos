// Uses a local production test server; simulates install events without installing an OS app.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const { base } = JSON.parse(readFileSync(process.env.CONTEXT_UI_FIXTURE, 'utf8'));
assert.equal(new URL(base).hostname, '127.0.0.1');
const info = await (await fetch((process.env.CHROME_DEBUG_URL || 'http://127.0.0.1:9333') + '/json/version')).json();
const ws = new WebSocket(info.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { const p = pending.get(m.id);clearTimeout(p.timer);pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result); } };
function send(method, params = {}, sessionId) { return new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(Error('Timeout '+method));},15000);pending.set(n,{resolve,reject,timer});ws.send(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})}));}); }
const { browserContextId } = await send('Target.createBrowserContext');
try {
  const { targetId } = await send('Target.createTarget',{url:'about:blank',browserContextId});
  const { sessionId } = await send('Target.attachToTarget',{targetId,flatten:true});
  const cdp=(m,p={})=>send(m,p,sessionId);
  await cdp('Page.enable');
  const run=async expression=>{const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
  const wait=async expression=>{for(let n=0;n<100;n++){if(await run(expression))return;await new Promise(r=>setTimeout(r,100));}throw Error('Not reached: '+expression);};
  const click=text=>run(`(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(text)});if(!e||e.disabled)throw Error('button unavailable');e.click();})()`);
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await cdp('Page.navigate',{url:base+'/'});
  await wait("!!document.getElementById('install-title')");
  assert.ok(await run('document.documentElement.scrollWidth<=document.documentElement.clientWidth'));
  const m=await (await fetch(base+'/manifest.webmanifest')).json();
  assert.equal(m.display,'standalone');assert.equal(m.start_url,'/inicio');
  for(const icon of m.icons)assert.ok((await fetch(base+icon.src)).ok);
  await wait("!!navigator.serviceWorker.controller");
  assert.deepEqual(await run('caches.keys()'),[]);
  const sw=await fetch(base+'/sw.js');assert.match(sw.headers.get('cache-control'),/no-store/);
  await click('Ahora no');await wait("!document.getElementById('install-title')");
  assert.ok(await run("Number(localStorage.getItem('agenticos:install-snoozed-until'))>Date.now()"));
  await cdp('Page.navigate',{url:base+'/instalar'});
  await wait("document.body.innerText.includes('Este navegador no ofrece') || document.body.innerText.includes('Instalar en este dispositivo')");
  for(const title of ['iPhone y iPad','Android','Mac','Windows y otros equipos'])assert.ok(await run(`document.body.innerText.includes(${JSON.stringify(title)})`));
  await run("window.__promptCalls=0;const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.__promptCalls++};e.userChoice=Promise.resolve({outcome:'dismissed'});window.dispatchEvent(e)");
  await wait("[...document.querySelectorAll('button')].some(e=>e.textContent.trim()==='Instalar en este dispositivo')");
  assert.equal(await run('window.__promptCalls'),0,'must wait for user click');
  await click('Instalar en este dispositivo');
  await wait("document.body.innerText.includes('Puedes instalarla después')");
  assert.equal(await run('window.__promptCalls'),1);
  await run("window.dispatchEvent(new Event('appinstalled'))");
  await wait("document.body.innerText.includes('ya está instalada')");
  // A separate tab with an iOS-style navigator, not a claim of Safari hardware testing.
  const ios = await send('Target.createTarget',{url:'about:blank',browserContextId});
  const iosSession=await send('Target.attachToTarget',{targetId:ios.targetId,flatten:true});
  await send('Page.enable',{},iosSession.sessionId);
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'userAgent',{get:()=> 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1'});"},iosSession.sessionId);
  await send('Page.navigate',{url:base+'/instalar'},iosSession.sessionId);
  let iosMatched=false;
  for(let n=0;n<50;n++){const r=await send('Runtime.evaluate',{expression:"[...document.querySelectorAll('article')].some(e=>e.textContent.includes('iPhone y iPad')&&e.textContent.includes('Guía sugerida'))",returnByValue:true},iosSession.sessionId);if(r.result.value){iosMatched=true;break;}await new Promise(r=>setTimeout(r,100));}
  if (!iosMatched) {
    const state = await send('Runtime.evaluate',{expression:"JSON.stringify({ua:navigator.userAgent,ready:document.readyState,text:document.body.innerText.slice(0,1600)})",returnByValue:true},iosSession.sessionId);
    throw new Error('iOS simulation did not select guidance: ' + state.result.value);
  }
  // Simulate iOS standalone in a fresh document: prompt must remain hidden.
  await cdp('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'standalone',{get:()=>true});"});
  await run("localStorage.removeItem('agenticos:install-snoozed-until')");
  await cdp('Page.navigate',{url:base+'/instalar'});
  await wait("document.body.innerText.includes('ya está instalada')");
  assert.ok(await run("!document.getElementById('install-title')"));
  const screenshot=await cdp('Page.captureScreenshot',{format:'png'});
  writeFileSync(path.join(process.env.PI_SCRATCH_DIR,'pwa-mobile.png'),Buffer.from(screenshot.data,'base64'));
  console.log('PASS PWA: manifest/icons/SW, no cache, dismissal, native event user action, appinstalled, iOS guide and standalone (simulated).');
} finally { await send('Target.disposeBrowserContext',{browserContextId});ws.close();writeFileSync(process.env.CONTEXT_UI_FIXTURE+'.done','done'); }
