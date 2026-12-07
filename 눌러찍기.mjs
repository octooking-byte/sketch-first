// 실제 화면을 무화면 브라우저로 띄워 단계마다 누르고 찍는다(크롬 원격 조종, CDP).
// 쓰는 법: node 눌러찍기.mjs <주소> <출력폴더> <단계.json> [phone|desk]
// 단계.json 보기: [{"shot":"1_처음"},{"click":"#start"},{"text":"다음"},{"wait":1500},{"shot":"2_다음","view":1},{"tap":"#map"},{"eval":"document.title"}]
//   click: 선택자의 .click() · text: 보이는 글이 같은 단추 · 링크를 누름(선택자를 모를 때) · tap: 선택자 가운데를 실제 마우스로 누름(지도 · 그림판)
//   wait: 밀리초 · eval: 그 화면에서 돌릴 JS(값이 있으면 찍어 준다) · shot: 그림 이름(view:1이면 보이는 창만, 없으면 페이지 전체)
// 브라우저는 환경변수 BROWSER, 없으면 엣지 · 크롬 기본 자리를 찾는다. 로컬 파일 주소는 file:///C:/... 꼴(Git Bash면 cygpath -m).
// 로컬 파일에서도 모듈 스크립트가 돌게 --allow-file-access-from-files를 켠다. 브라우저 프로필은 임시 폴더에 만들고 끝나면 지운다.
import {spawn} from 'child_process';import fs from 'fs';import os from 'os';import path from 'path';
const [,,URL,OUT,STEPS,KIND='phone']=process.argv;
if(!URL||!OUT||!STEPS){console.error('쓰는 법: node 눌러찍기.mjs <주소> <출력폴더> <단계.json> [phone|desk]');process.exit(2);}
if(process.env.BROWSER&&!fs.existsSync(process.env.BROWSER)){console.error('BROWSER 경로에 파일이 없음:',process.env.BROWSER);process.exit(1);}
const cand=[process.env.BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium'].filter(Boolean);
const BR=cand.find(p=>fs.existsSync(p));if(!BR){console.error('브라우저를 못 찾음. BROWSER 환경변수에 크롬 · 엣지 경로를 넣는다');process.exit(1);}
fs.mkdirSync(OUT,{recursive:true});
const PROF=fs.mkdtempSync(path.join(os.tmpdir(),'눌러찍기-'));
const STEP_LIST=JSON.parse(fs.readFileSync(STEPS,'utf8'));// 브라우저를 띄우기 전에 읽어, 형식 오류면 여기서 멈춘다
let ws,closing=false;
const p=spawn(BR,['--headless=new','--disable-gpu','--allow-file-access-from-files','--remote-debugging-port=0',`--user-data-dir=${PROF}`,'about:blank']);
const bye=async c=>{closing=true;try{if(ws?.readyState===1)ws.send(JSON.stringify({id:1e9,method:'Browser.close'}))}catch{}const gone=()=>p.exitCode!==null||p.signalCode!==null,w=ms=>gone()?0:Promise.race([new Promise(r=>p.once('exit',r)),sleep(ms)]);await w(3000);if(!gone())p.kill();await w(2000);try{fs.rmSync(PROF,{recursive:true,force:true,maxRetries:10,retryDelay:300})}catch{}process.exit(c)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(const ev of['uncaughtException','unhandledRejection'])process.on(ev,e=>{console.error('오류:',e?.message||e);bye(1)});// 어떤 오류로 멈춰도 브라우저를 끄고 프로필을 지운다
let tabs;for(let i=0;i<20&&!tabs;i++){await sleep(500);try{const port=fs.readFileSync(path.join(PROF,'DevToolsActivePort'),'utf8').split('\n')[0].trim();tabs=await (await fetch(`http://127.0.0.1:${port}/json`)).json();}catch{}}// 포트 0: 브라우저가 빈 포트를 골라 프로필 폴더에 적는다(다른 브라우저에 붙지 않게)
if(!tabs){console.error('브라우저 원격 조종에 못 붙음');await bye(1);}
ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);ws.onerror=ws.onclose=()=>{if(!closing){console.error('브라우저 연결이 끊김');bye(1)}};await new Promise(r=>ws.onopen=r);
let id=0;const wait={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait[m.id]){wait[m.id](m);delete wait[m.id];}};
const C=(method,params={})=>new Promise(r=>{const i=++id;wait[i]=r;ws.send(JSON.stringify({id:i,method,params}));setTimeout(()=>{if(wait[i]){console.error('브라우저가 60초 동안 답하지 않음:',method);bye(1)}},60000).unref();});
const E=async s=>{const r=await C('Runtime.evaluate',{expression:s,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)console.error('오류:',s,r.result.exceptionDetails.text);return r.result?.result?.value;};
const [w,h,mobile]=KIND==='desk'?[1280,800,false]:[390,844,true];
await C('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});
await C('Page.enable');const nav=await C('Page.navigate',{url:URL});if(nav.result?.errorText){console.error('주소를 못 엶:',nav.result.errorText,URL);await bye(1);}await sleep(4000);
for(const s of STEP_LIST){
 if(s.wait)await sleep(s.wait);
 if(s.click){const ok=await E(`(()=>{const e=document.querySelector(${JSON.stringify(s.click)});if(!e)return false;e.click();return true})()`);if(!ok)console.error('못 찾음:',s.click);await sleep(s.after??1200);}
 if(s.text){const ok=await E(`(()=>{const t=${JSON.stringify(s.text)},e=[...document.querySelectorAll('button,a,[role=button],[role=tab],[onclick],label,summary')].find(e=>e.offsetParent!==null&&e.textContent.trim().replace(/\\s+/g,' ')===t);if(!e)return false;e.click();return true})()`);if(!ok)console.error('못 찾음(글):',s.text);await sleep(s.after??1200);}
 if(s.tap){const c=await E(`(()=>{const e=document.querySelector(${JSON.stringify(s.tap)});if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
  if(!c)console.error('못 찾음:',s.tap);else for(const t of['mousePressed','mouseReleased'])await C('Input.dispatchMouseEvent',{type:t,x:c[0],y:c[1],button:'left',clickCount:1});await sleep(s.after??800);}
 if(s.eval){const v=await E(s.eval);if(v!==undefined)console.log('값:',typeof v==='string'?v:JSON.stringify(v));}
 if(s.shot){const r=await C('Page.captureScreenshot',{format:'png',captureBeyondViewport:!s.view});const f=path.join(OUT,`${s.shot}.png`);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(r.result.data,'base64'));console.log('찍음',s.shot);}
}
await bye(0);// Browser.close로 엣지의 자식 프로세스까지 닫은 뒤 프로필을 지운다
