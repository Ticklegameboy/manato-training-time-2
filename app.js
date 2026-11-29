'use strict';
const M=window.SeatedModel,$=id=>document.getElementById(id),canvas=$('scene'),ctx=canvas.getContext('2d');
const transition=createPixelTransition(),sfx=createManatoSfx({base:'assets/manato-sfx-v1/'}),bgm=createManatoBgm({base:'assets/manato-bgm-v1/'}),voice=createManatoVoice({base:'assets/manato-voice-v1/',extraBase:'assets/manato-voice-v2/',breathBase:'assets/seated-breath-v1/'});
let game=M.create(),paused=false,loaded=false,current='',phase=0,last=performance.now(),pointer=null,keyHeld=false,pointerPoint=null,pointerButton=false,displayed=null;

const UI={
 'zh-Hant':{title:'真斗 · 坐姿訓練 2.0',stamina:'體力',language:'語言',ready:'坐姿訓練',copy:'真斗想提高對搔癢的忍耐力，拜託你協助訓練。\n按住胸腹或腳掌干擾，敏感區傷害加倍。\n鬆開一秒後恢復體力。',loading:'正在載入動畫…',progress:'動畫載入',failed:'部分資源載入失敗，正在自動重試…',hint:'點擊或長按進行搔癢',start:'開始訓練',wait:'載入中…',retry:'重試載入',resume:'繼續訓練',again:'重新開始',controls:'按住畫面或空格干擾 · 鬆開恢復\nEsc 暫停',credits:'音樂鳴謝',pauseTitle:'訓練暫停',pauseCopy:'準備好後繼續。',pause:'暫停遊戲',unpause:'繼續遊戲',done:'本輪訓練完成',doneCopy:'兄弟，我投降了',scene:'按住畫面進行干擾'},
 ja:{title:'真斗 · 座位トレーニング 2.0',stamina:'体力',language:'言語',ready:'座位トレーニング',copy:'くすぐりへの耐性を鍛えるため、真斗に協力を頼まれた。\n胸・お腹・足を長押し。弱点への刺激は効果が倍。\n指を離して1秒後から体力が回復。',loading:'アニメーション読み込み中…',progress:'読み込み',failed:'一部の素材を自動再読み込み中…',hint:'タップまたは長押しでくすぐる',start:'トレーニング開始',wait:'読み込み中…',retry:'再読み込み',resume:'再開',again:'最初から',controls:'画面またはスペースを長押し · 離すと回復\nEsc で一時停止',credits:'音楽クレジット',pauseTitle:'一時停止',pauseCopy:'準備ができたら再開しよう。',pause:'一時停止',unpause:'再開',done:'トレーニング終了',doneCopy:'兄弟、降参だ。',scene:'画面を長押しして刺激'},
 en:{title:'Manato · Seated Training 2.0',stamina:'Stamina',language:'Language',ready:'Seated Training',copy:'Manato asked you to help build his tickle endurance.\nHold his chest, belly or feet to interfere. Sensitive areas take double damage.\nRecovery begins one second after release.',loading:'Loading animations…',progress:'Animations',failed:'Retrying failed assets automatically…',hint:'Tap or hold to tickle.',start:'Start training',wait:'Loading…',retry:'Retry loading',resume:'Resume',again:'Restart',controls:'Hold the screen or Space · Release to recover\nEsc to pause',credits:'Music credits',pauseTitle:'Training paused',pauseCopy:'Continue when you are ready.',pause:'Pause game',unpause:'Resume game',done:'Training complete',doneCopy:'Bro, I give up.',scene:'Hold to interfere'}
};
let loadDone=0,loadTotal=0,loadFailed=false;
function ui(key){return (UI[window.MANATO_I18N?.language]||UI['zh-Hant'])[key];}
function loadingLabel(){return loaded?ui('hint'):(loadFailed?ui('failed')+' ':ui('progress')+' ')+(loadTotal?loadDone+' / '+loadTotal:'');}
function updateLoadingUi(){
 const percent=loadTotal?Math.round(loadDone/loadTotal*100):0;
 $('loading').textContent=loadingLabel();$('loadPercent').textContent=percent+'%';
 $('loadFill').style.width=percent+'%';$('loadMeter').setAttribute('aria-valuenow',String(percent));
 $('loadPanel').hidden=loaded;$('start').hidden=!loaded;$('startHint').hidden=!loaded;
}
function showGameplay(){
 $('launchPage').hidden=true;document.body.classList.remove('launching');
 document.querySelector('.game').inert=false;
}
function refreshUi(){
 document.title=ui('title');document.querySelector('.game').setAttribute('aria-label',ui('title'));
 for(const [id,key] of Object.entries({staminaLabel:'stamina',languageLabel:'language',retry:'retry',resume:'resume',again:'again',controls:'controls',musicCredits:'credits',endingTitle:'doneCopy'}))$(id).textContent=ui(key);
 $('stamina').setAttribute('aria-label',ui('stamina'));canvas.setAttribute('aria-label',ui('scene'));
 updateLoadingUi();$('startLabel').textContent=ui(loaded?'start':'wait');
 const lang=window.MANATO_I18N?.language||'zh-Hant';
 const cover={'zh-Hant':['鍛鍊時間','真斗','兄弟，幫我練練忍耐力。'],ja:['トレーニング','真斗','なあ、我慢の特訓に付き合ってくれ。'],en:['TRAINING TIME','MANATO','Bro, help me build my endurance.']}[lang];
 $('modeLabel').textContent=cover[0];$('titleLabel').textContent=cover[1];$('subtitleLabel').textContent=cover[2];
 $('startHint').textContent=ui('hint');$('launchPage').setAttribute('aria-label',ui('title'));
 $('overlayTitle').textContent=ui(paused?'pauseTitle':game.state==='won'?'done':'ready');
 $('overlayCopy').textContent=ui(paused?'pauseCopy':game.state==='won'?'doneCopy':'copy');
 $('pause').setAttribute('aria-label',ui(paused?'unpause':'pause'));
 for(const [id,lang] of [['langZh','zh-Hant'],['langJa','ja'],['langEn','en']])$(id).setAttribute('aria-pressed',String((window.MANATO_I18N?.language||'zh-Hant')===lang));
}

const fxCanvas=$('hitEffects'),fxCtx=fxCanvas.getContext('2d');
const speechCanvas=$('speechEffects'),speechCtx=speechCanvas.getContext('2d');
function resizeSpeech(){
 const r=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
 const w=Math.max(256,Math.round(r.width*dpr)),h=Math.max(384,Math.round(r.height*dpr));
 if(speechCanvas.width!==w||speechCanvas.height!==h){speechCanvas.width=w;speechCanvas.height=h;}
 speechCtx.setTransform(w/256,0,0,h/384,0,0);
}
new ResizeObserver(resizeSpeech).observe(canvas);
const speech=SeatedDialogue.create();
let hitEffects=[];
const pixelGlyphs={
 '0':['111','101','101','101','111'],'1':['010','110','010','010','111'],
 '2':['111','001','111','100','111'],'3':['111','001','111','001','111'],
 '4':['101','101','111','001','001'],'5':['111','100','111','001','111'],
 '6':['111','100','111','101','111'],'7':['111','001','010','010','010'],
 '8':['111','101','111','101','111'],'9':['111','101','111','001','111'],
 '/':['001','001','010','100','100'],
 B:['11110','11001','11001','11110','11001','11001','11110'],
 u:['00000','00000','11001','11001','11001','11001','01111'],
 r:['0000','0000','1011','1100','1000','1000','1000'],
 s:['0000','0000','0111','1000','0110','0001','1110'],
 t:['0100','0100','1111','0100','0100','0100','0011']
};
function pixelText(text,x,y,color,scale=1){
 fxCtx.fillStyle=color;
 for(const char of text){const glyph=pixelGlyphs[char];if(!glyph){x+=3*scale;continue;}
  glyph.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='1')fxCtx.fillRect(Math.round(x+i*scale),Math.round(y+j*scale),scale,scale);});
  x+=(glyph[0].length+1)*scale;
 }
}
function spark(x,y,critical){hitEffects.push({x:Math.round(x),y:Math.round(y),critical,age:0,duration:critical?.56:.32});}
function drawHitEffects(){
 for(const fx of hitEffects){
  const ringTime=fx.age/.32, gold=fx.critical?'#ffd34e':'#eefaff';
  if(ringTime<1){
   const radius=Math.round(3+10*(1-(1-ringTime)**2));
   fxCtx.globalAlpha=Math.min(1,(1-ringTime)*2);fxCtx.fillStyle=gold;
   // Draw the contour on the native pixel grid; no smooth vector circle.
   for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
    const d=x*x+y*y;if(d<=radius*radius&&d>(radius-1.5)**2)fxCtx.fillRect(fx.x+x,fx.y+y,1,1);
   }
   if(fx.age<.08){fxCtx.fillStyle='#fff9dc';fxCtx.fillRect(fx.x-1,fx.y-3,2,6);fxCtx.fillRect(fx.x-3,fx.y-1,6,2);}
   if(fx.critical){const reach=radius+3;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])fxCtx.fillRect(fx.x+dx*reach-1,fx.y+dy*reach-1,2,2);}
  }
  if(fx.critical){
   const t=fx.age/fx.duration,x=Math.max(3,Math.min(224,fx.x-13));
   const y=Math.max(3,Math.round(fx.y-13-7*Math.sin(Math.min(1,t*2)*Math.PI/2)-5*t));
   fxCtx.globalAlpha=Math.min(1,(1-t)*4);
   for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[2,2]])pixelText('Burst',x+dx,y+dy,'#171017');
   pixelText('Burst',x,y,gold);
  }
 }
 fxCtx.globalAlpha=1;
}

const showZones=new URLSearchParams(location.search).has('zones');
function pointInPolygon(x,y,points){
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,ay]=points[j],[bx,by]=points[i],cross=(x-ax)*(by-ay)-(y-ay)*(bx-ax);
  if(Math.abs(cross)<1e-6&&x>=Math.min(ax,bx)-1e-6&&x<=Math.max(ax,bx)+1e-6&&y>=Math.min(ay,by)-1e-6&&y<=Math.max(ay,by)+1e-6)return true;
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }
 return inside;
}
const splitZoneCache=new WeakMap();
// Partition the existing critical polygon; both pieces retain its multiplier.
// Half-plane clipping preserves the original union, including the shared edge.
function splitCriticalZones(source){
 if(splitZoneCache.has(source))return splitZoneCache.get(source);
 const result=source.flatMap(z=>{
  const name=z.name||z.id||'';if(!name.includes('armpit'))return [z];
  const xs=z.points.map(p=>p[0]),ys=z.points.map(p=>p[1]);
  const left=name.includes('left'),sign=left?1:-1;
  const outer=left?Math.min(...xs):-Math.max(...xs);
  const threshold=outer+.43*(Math.max(...xs)-Math.min(...xs))+.4*(Math.min(...ys)+.38*(Math.max(...ys)-Math.min(...ys)));
  const distance=p=>sign*p[0]+.4*p[1]-threshold;
  function clip(side){
   const out=[];
   for(let i=0;i<z.points.length;i++){
    const a=z.points[i],b=z.points[(i+1)%z.points.length],da=distance(a)*side,db=distance(b)*side;
    if(da>=0)out.push(a);
    if((da>=0)!==(db>=0)){const t=da/(da-db);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
   }return out;
  }
  return [{...z,points:clip(-1)},{...z,id:name.replace('armpit','chest'),name:name.replace('armpit','chest'),points:clip(1)}].filter(p=>p.points.length>=3);
 });
 splitZoneCache.set(source,result);return result;
}
function zones(){const source=displayed&&SeatedHitZones[displayed.id]?.[displayed.sourceFrame];return source?splitCriticalZones(source):[];}
function hitTest(x,y){
 if(!displayed)return 0;
 const t=SeatedAlignment[displayed.action],px=(x-256*(1-t.sx)-t.x)/t.sx,py=(y-400*(1-t.sy)-t.y)/t.sy;
 return zones().reduce((m,z)=>pointInPolygon(px,py,z.points)?Math.max(m,z.multiplier):m,0);
}
function dialogueRegion(x,y){
 if(!displayed)return 'chest';
 const t=SeatedAlignment[displayed.action],px=(x-256*(1-t.sx)-t.x)/t.sx,py=(y-400*(1-t.sy)-t.y)/t.sy;
 const matches=zones().filter(z=>pointInPolygon(px,py,z.points)).sort((a,b)=>b.multiplier-a.multiplier);
 const z=matches[0];if(!z)return 'chest';const name=z.name||z.id||'';
 for(const region of ['chest','armpit','navel','waist','ball','arch'])if(name.includes(region))return region;
 if(name.includes('foot'))return 'foot';
 const torso=zones().find(z=>(z.name||z.id)==='torso');
 const ys=torso?torso.points.map(p=>p[1]):[150,395];
 return py<Math.min(...ys)+(Math.max(...ys)-Math.min(...ys))*.47?'chest':'abdomen';
}
function speechAnchor(){
 const t=displayed&&SeatedAlignment[displayed.action];
 return t?{x:(256+t.x)/2,y:(170*t.sy+400*(1-t.sy)+t.y)/2}:{x:128,y:85};
}
function contact(){return pointer!==null?(pointerButton?1:pointerPoint?hitTest(pointerPoint.x,pointerPoint.y):0):keyHeld?1:0;}
function locate(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*512/r.width,y:(e.clientY-r.top)*768/r.height};}
function feedback(hit){
 if(!hit)return;
 const p=pointer!==null&&!pointerButton&&pointerPoint?pointerPoint:{x:256,y:160};
 spark(p.x/2,p.y/2,hit.critical);speech.hit(game,dialogueRegion(p.x,p.y),hit.critical);
}
function drawZones(){
 const t=SeatedAlignment[displayed.action];ctx.save();ctx.translate(256*(1-t.sx)+t.x,400*(1-t.sy)+t.y);ctx.scale(t.sx,t.sy);
 for(const z of [...zones()].sort((a,b)=>a.multiplier-b.multiplier)){ctx.beginPath();z.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=z.multiplier===2?'rgba(255,50,60,.35)':'rgba(50,255,100,.22)';ctx.strokeStyle=z.multiplier===2?'#ff323c':'#32ff64';ctx.lineWidth=1.5;ctx.fill();ctx.stroke();}ctx.restore();
}
const pictures=new Map(),unlocked=new Set();
const backgroundUrl='assets/fixed-scene/background.png';
const endingFrames=Array.from({length:4},(_,i)=>'assets/ending-breath-v1/frames/0'+i+'.png');
const endingOrder=[0,1,2,3,2,1];
let endingTime=0,endingFrame=0;
try{JSON.parse(localStorage.getItem('manato-seated-unlocks')||'[]').forEach(n=>unlocked.add(n));}catch{}
function saveUnlocks(){try{localStorage.setItem('manato-seated-unlocks',JSON.stringify([...unlocked]));}catch{}}
function refreshMarks(){ $('marks').replaceChildren(...M.thresholds.filter(n=>unlocked.has(n)).map(n=>{const el=document.createElement('i');el.className='mark';el.style.left=n+'%';el.title=n+'%';return el;})); }
refreshMarks();
let loadPromise=null;
ManatoLoader.subscribe(({retrying})=>{
 loadFailed=retrying>0;$('retry').hidden=loaded||!loadFailed;updateLoadingUi();
});
function load(){
 if(loadPromise)return loadPromise;
 const urls=[...new Set([backgroundUrl,...endingFrames,...Object.values(SEATED_ANIMATIONS).flatMap(a=>a.frames)])];
 loadTotal=urls.length;loadDone=urls.filter(url=>pictures.has(url)).length;updateLoadingUi();
 loadPromise=Promise.all(urls.filter(url=>!pictures.has(url)).map(async url=>{
  const im=await ManatoLoader.image(url);pictures.set(url,im);loadDone++;updateLoadingUi();
 })).then(()=>{loaded=true;$('retry').hidden=true;$('start').disabled=false;refreshUi();});
 return loadPromise;
}
function reset(){clearEnding();showGameplay();release();hitEffects=[];game=M.create();game.state='playing';paused=false;phase=0;current='';voice.reset();speech.reset();$('overlay').hidden=true;$('pause').disabled=false;$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label',ui('pause'));}
function begin(){if(!loaded||transition.active)return;voice.unlock();bgm.unlock();transition.start(()=>{reset();canvas.focus({preventScroll:true});});}
$('start').onclick=begin;$('again').onclick=begin;$('retry').onclick=()=>ManatoLoader.retryNow();
function releaseContact(){M.release(game);}
function release(){releaseContact();pointer=null;pointerPoint=null;pointerButton=false;keyHeld=false;}
function allowed(){return loaded&&game.state==='playing'&&!paused&&!transition.active;}
function hold(){if(!allowed())return;voice.unlock();feedback(M.press(game,contact()));}
for(const el of [canvas]){
 el.addEventListener('pointerdown',e=>{if(!allowed()||pointer!==null||e.button>0)return;e.preventDefault();pointer=e.pointerId;pointerButton=el!==canvas;pointerPoint=pointerButton?null:locate(e);el.setPointerCapture(e.pointerId);if(!keyHeld)hold();});
 el.addEventListener('pointermove',e=>{if(e.pointerId===pointer&&!pointerButton){pointerPoint=locate(e);}});
 el.addEventListener('pointerup',e=>{if(e.pointerId===pointer){if(!keyHeld)releaseContact();pointer=null;pointerPoint=null;pointerButton=false;}});
 el.addEventListener('pointercancel',release);el.addEventListener('lostpointercapture',()=>{if(pointer!==null)release();});
 el.addEventListener('contextmenu',e=>e.preventDefault());
}
document.addEventListener('keydown',e=>{if(e.code==='Space'&&allowed()&&!e.target.closest('button,a,input')){e.preventDefault();if(!e.repeat){keyHeld=true;if(pointer===null)hold();}}if(e.code==='Escape'&&game.state==='playing')setPaused(!paused);});
document.addEventListener('keyup',e=>{if(e.code==='Space'){keyHeld=false;if(pointer===null)releaseContact();}});
function setPaused(value){
 if(!['playing','dropping'].includes(game.state))return;paused=value;release();
 if(value){voice.pause();bgm.pause();sfx.pause();$('overlayTitle').textContent=ui('pauseTitle');$('overlayCopy').textContent=ui('pauseCopy');$('loading').hidden=true;$('start').hidden=true;$('again').hidden=true;$('resume').hidden=false;$('overlay').hidden=false;}
 else{voice.unlock();bgm.resume();sfx.resume();$('overlay').hidden=true;}
 $('pause').textContent=value?'▶':'Ⅱ';$('pause').setAttribute('aria-label',ui(value?'unpause':'pause'));
}
$('pause').onclick=()=>setPaused(!paused);$('resume').onclick=()=>setPaused(false);
window.addEventListener('blur',()=>{release();setPaused(true);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();setPaused(true);bgm.pause();voice.pause();sfx.pause();}else if(!paused){bgm.resume();sfx.resume();}});
function clearEnding(){
 endingTime=0;endingFrame=0;document.querySelector('.game').classList.remove('ending');
 $('endingControls').hidden=true;$('again').hidden=true;$('floaters').hidden=false;
}
function finish(){
 release();voice.stop();speech.reset();hitEffects=[];endingTime=0;
 $('pause').disabled=true;$('overlay').hidden=true;$('floaters').hidden=true;
 $('endingTitle').textContent=ui('doneCopy');$('endingControls').hidden=false;$('again').hidden=false;
 document.querySelector('.game').classList.add('ending');
}
function drawEnding(dt){
 if(!document.hidden&&!transition.active)endingTime+=dt*1000;
 endingFrame=endingOrder[Math.floor(endingTime/220)%endingOrder.length];
 const im=pictures.get(endingFrames[endingFrame]);
 if(im){ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,512,768);ctx.drawImage(im,0,0,512,768);}
 current='ending';displayed=null;
}
function audioState(action){
 const mode=action.startsWith('suppress')?'suppress':action.startsWith('laugh')?'hanging':action.startsWith('shake')?'shaking':action==='breath1'?'idle':'breathingExhausted';
 const a=SEATED_ANIMATIONS[M.ids[action]];
 // Keep middle-stage breathing close to early-stage cadence: one audio breath per loop.
 const breathCycleMs=a?a.durations.reduce((sum,ms)=>sum+ms,0):0;
 return {state:game.state,paused:paused||transition.active,mode,renderMode:mode,motion:mode==='suppress'?'pulling':'hanging',phase,breathClip:'breath-sync-'+action,breathCycleMs};
}
function draw(action,dt){
 if(current!==action){current=action;phase=0;}
 const a=SEATED_ANIMATIONS[M.ids[action]];if(!a)return;
 if(!paused&&!transition.active)phase+=dt*1000;
 const total=a.durations.reduce((x,y)=>x+y,0);let t=phase%total,index=0;
 while(index<a.sequence.length-1&&t>=a.durations[index])t-=a.durations[index++];
 const sourceFrame=a.sequence[index],im=pictures.get(a.frames[sourceFrame]),background=pictures.get(backgroundUrl);if(im&&background){drawSeatedFrame(ctx,im,action,background);displayed={action,id:M.ids[action],sourceFrame};if(showZones)drawZones();}
}
const runnerFrames=['assets/runner/01.png','assets/runner/02.png'];
const runnerReady=new Set();
runnerFrames.forEach(src=>ManatoLoader.image(src).then(()=>runnerReady.add(src)));
document.querySelectorAll('[data-load-src]').forEach(el=>{
 const src=el.dataset.loadSrc;ManatoLoader.image(src).then(()=>{el.src=src;});
});
function updateRunner(now){
 if(loaded||$('launchPage').hidden)return;
 const runner=$('runner'),src=runnerFrames[Math.floor(now/70)%runnerFrames.length];
 runner.style.left=(8+(loadTotal?loadDone/loadTotal:0)*84)+'%';
 if(runnerReady.has(src)&&runner.getAttribute('src')!==src)runner.src=src;
}
function tick(now){
 updateRunner(now);
 const dt=Math.min(.05,(now-last)/1000);last=now;transition.step(dt);sfx.updateTransition(transition.snapshot());
 const before=game.state;
 if(!paused&&!transition.active){feedback(M.step(game,dt,allowed()?contact():0));if(game.held){let changed=false;for(const n of M.thresholds)if(game.stamina/M.MAX*100<n&&!unlocked.has(n)){unlocked.add(n);changed=true;}if(changed){saveUnlocks();refreshMarks();}}}
 if(!paused&&!transition.active)speech.step(game,dt);
 if(before!=='won'&&game.state==='won')finish();
 const action=['dropping','won'].includes(game.state)?'shake1':M.action(game.stamina,game.held);
 if(game.state==='won')drawEnding(dt);else draw(action,dt);
 if(!paused&&!transition.active){for(const fx of hitEffects)fx.age+=dt;hitEffects=hitEffects.filter(fx=>fx.age<fx.duration);}
 fxCtx.clearRect(0,0,256,384);drawHitEffects();
 resizeSpeech();speechCtx.clearRect(0,0,256,384);if(game.state!=='won')speech.draw(speechCtx,speechAnchor());
 const percent=game.stamina/M.MAX*100;$('staminaText').textContent=Math.ceil(percent)+'%';$('stamina').setAttribute('aria-valuenow',String(Math.round(percent)));$('staminaFill').style.width=percent+'%';$('staminaFill').style.background=percent>55?'#d9f64b':percent>25?'#ffb34b':'#ff655d';

 voice.update(audioState(action));bgm.update({state:game.state,paused:paused||document.hidden,voiceActive:!!voice.snapshot().active,transition:transition.active});
 requestAnimationFrame(tick);
}
if(new URLSearchParams(location.search).has('debug'))window.seatedDebug={snapshot:()=>({...game,paused,loaded,endingFrame,endingTime,action:current,id:M.ids[current],displayed,contact:contact(),effects:hitEffects.map(fx=>({...fx})),bgm:bgm.snapshot(),voice:voice.snapshot(),speech:speech.snapshot()}),set:(stamina,held=false)=>{clearEnding();showGameplay();release();game.state='playing';game.stamina=stamina;game.held=held;game.lastHit=held?game.elapsed:game.elapsed-1;game.lastAttempt=-Infinity;game.idle=0;paused=false;$('overlay').hidden=true;},model:M,hitTest,zones,dialogueRegion};
for(const [id,lang] of [['langZh','zh-Hant'],['langJa','ja'],['langEn','en']])$(id).onclick=()=>{window.MANATO_I18N.set(lang);bgm.unlock();};
window.MANATO_I18N.onChange(refreshUi);refreshUi();
load();sfx.load();voice.load();requestAnimationFrame(tick);

document.querySelector('.game').inert=document.body.classList.contains('launching');
