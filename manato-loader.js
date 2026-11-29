'use strict';
window.ManatoLoader=(()=>{
 function pool(limit){
  let active=0;const queue=[];
  function pump(){while(active<limit&&queue.length){
   const {task,resolve,reject}=queue.shift();active++;
   Promise.resolve().then(task).then(resolve,reject).finally(()=>{active--;pump();});
  }}
  return task=>new Promise((resolve,reject)=>{queue.push({task,resolve,reject});pump();});
 }
 const pictures=pool(4),sounds=pool(2),images=new Map(),audioContexts=new WeakMap();
 const failures=new Set(),sleepers=new Set(),listeners=new Set();
 function status(){return {retrying:failures.size};}
 function notify(){for(const fn of listeners)fn(status());}
 function retryNow(){for(const wake of [...sleepers])wake();}
 window.addEventListener('online',retryNow);
 function delay(ms){return new Promise(resolve=>{
  const wake=()=>{window.clearTimeout(timer);sleepers.delete(wake);resolve();};
  const timer=window.setTimeout(wake,ms);sleepers.add(wake);
 });}
 async function retry(queue,task){
  const id={};let attempt=0;
  for(;;){
   try{const value=await queue(task);if(failures.delete(id))notify();return value;}
   catch{failures.add(id);notify();await delay(Math.min(15000,1000*2**Math.min(attempt++,4)));}
  }
 }
 function deadline(task,url,cancel){
  return new Promise((resolve,reject)=>{
   let finished=false;
   const finish=(error,value)=>{
    if(finished)return;finished=true;window.clearTimeout(timer);
    if(error){error.assetURL=url;reject(error);}else resolve(value);
   };
   const timer=window.setTimeout(()=>{finish(new Error('Asset timed out: '+url));cancel?.();},30000);
   Promise.resolve().then(task).then(value=>finish(null,value),error=>finish(error));
  });
 }
 function image(url){
  if(images.has(url))return images.get(url);
  const promise=retry(pictures,()=>{
   const im=new Image();
   return deadline(()=>new Promise((resolve,reject)=>{
    im.onload=()=>{im.onload=im.onerror=null;resolve(im);};
    im.onerror=()=>{im.onload=im.onerror=null;reject(new Error('Image unavailable: '+url));};im.src=url;
   }),url,()=>{im.onload=im.onerror=null;im.src='';});
  });
  images.set(url,promise);return promise;
 }
 function audio(url,context){
  let cache=audioContexts.get(context);if(!cache){cache=new Map();audioContexts.set(context,cache);}
  if(cache.has(url))return cache.get(url);
  const promise=retry(sounds,()=>{
   const controller=typeof AbortController==='function'?new AbortController():null;
   return deadline(async()=>{
    const response=await fetch(url,{signal:controller?.signal,cache:'no-cache'});
    if(!response.ok)throw new Error('Audio unavailable: '+url);
    return await context.decodeAudioData(await response.arrayBuffer());
   },url,()=>controller?.abort());
  });
  cache.set(url,promise);return promise;
 }
 return {image,audio,retryNow,status,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);}};
})();
