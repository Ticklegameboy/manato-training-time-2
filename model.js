(function(root){
 'use strict';
 const MAX=200;
 const labels={breath1:'普通呼吸 1',breath2:'普通呼吸 2',suppress2:'咬牙忍笑 2',suppress1:'咬牙忍笑 1',laugh1:'普通大笑 1',laugh3:'普通大笑 3',shake2:'摇头大笑 2',shake1:'摇头大笑 1',angry:'皱眉咬牙呼吸',mouth1:'张嘴喘息 1',mouth3:'张嘴喘息 3'};
 const ids={breath1:'V2-previews-breathing-a',breath2:'V1-previews-breathing',suppress2:'V57-D',suppress1:'V57-C',laugh1:'V58-B',laugh3:'V50-B',shake2:'V59-C-curl',shake1:'V61-D-curl',angry:'V64-C',mouth1:'V66-B',mouth3:'V56-B'};
 function action(stamina,held){
  const p=stamina/MAX;
  if(held){if(p>.85)return 'suppress2';if(p>.70)return 'suppress1';if(p>.55)return 'laugh1';if(p>.40)return 'laugh3';if(p>.25)return 'shake2';return 'shake1';}
  if(stamina>=MAX)return 'breath1';if(p>.70)return 'breath2';if(p>.40)return 'angry';if(p>.25)return 'mouth1';return 'mouth3';
 }
 function create(){return {stamina:MAX,idle:0,held:false,state:'ready',elapsed:0,endTime:0,lastHit:-1,lastAttempt:-Infinity,repeat:0,contactHit:false};}
 function damageScale(stamina){const p=stamina/MAX;return p<.35?.5:p>=.65&&p<.85?2/3:1;}
 function recoveryTotal(seconds){return Math.max(0,seconds)*2.4;}
 function hit(s,multiplier){
  if(s.state!=='playing'||multiplier<=0||s.elapsed-s.lastAttempt<.085)return null;
  s.lastAttempt=s.elapsed;const damage=.4375*multiplier*damageScale(s.stamina);
  s.stamina=Math.max(0,s.stamina-damage);s.lastHit=s.elapsed;s.held=true;s.contactHit=true;s.idle=0;
  return {damage,critical:multiplier===2};
 }
 function press(s,multiplier){s.repeat=0;s.contactHit=false;return hit(s,multiplier);}
 function release(s){if(s.contactHit)s.lastHit=s.elapsed;s.repeat=0;s.contactHit=false;}
 function step(s,dt,multiplier=0){
  if(s.state==='dropping'){s.endTime+=dt;if(s.endTime>=2)s.state='won';return;}
  if(s.state!=='playing')return;
  s.elapsed+=dt;
  let result=null;
  if(multiplier>0){s.repeat+=dt;if(s.repeat>=.25){s.repeat%=.25;result=hit(s,multiplier);}if(s.contactHit)s.lastHit=s.elapsed;}
  else{s.repeat=0;s.contactHit=false;}
  if(s.state!=='playing')return result;
  if(s.stamina<=0){s.stamina=0;s.state='won';s.held=false;s.contactHit=false;return result;}
  const rest=s.elapsed-s.lastHit-1;s.held=rest<0;s.idle=Math.max(0,rest);
  s.stamina=Math.min(MAX,s.stamina+recoveryTotal(rest)-recoveryTotal(rest-dt));
  return result;
 }
 const api={MAX,labels,ids,action,create,step,press,release,hit,damageScale,recoveryTotal,thresholds:[85,70,55,40,25]};
 if(typeof module!=='undefined')module.exports=api;else root.SeatedModel=api;
})(typeof window==='undefined'?globalThis:window);
