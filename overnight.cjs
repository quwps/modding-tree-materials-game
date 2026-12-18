// Append to src/core.js or use the documented one-line command for index.html.
const assert=require('node:assert/strict')
for(const gaps of [[5,5,5,9],[7,8,9],[12,12]])for(const policy of [0,1,2]){
 let drift=0,s=fresh(),visits=0,longest=0,last=0,phaseAt=0,maxPhase=0,points=[]
 while(!s.finish){
  action(s,'policy-'+policy)
  if(zone(s)>=2)action(s,'auto-2')
  action(s,'claim');action(s,'mode-'+fit(s));action(s,'pulse')
  let remaining=gaps[visits++%gaps.length]*3600
  const direct=JSON.parse(JSON.stringify(s))
  tick(direct,remaining)
  while(remaining>0&&!s.finish){
   let mineralBefore=s.i,phaseBefore=stage(s)
   tick(s,30); remaining-=30
   if(phaseBefore!==stage(s)||s.i!==mineralBefore||s.finish){maxPhase=Math.max(maxPhase,s.time-phaseAt);phaseAt=s.time}
   if(mineralBefore!==s.i||s.finish){
    longest=Math.max(longest,s.time-last);last=s.time
    if([8,48].includes(s.i)||s.finish)points.push((s.time/3600).toFixed(2))
   }
   assert(valid(s));assert(s.time<1000*3600)
  }
  drift=Math.max(drift,Math.abs(s.time-direct.time))
  assert(s.i===direct.i);assert(drift<5);assert(valid(direct))
  s=direct
 }
 console.log(gaps.join('/'),['Balanced','Output','Study'][policy],visits,...points,(s.time/3600).toFixed(2),drift.toFixed(2),(longest/3600).toFixed(2),(maxPhase/3600).toFixed(2))
}
