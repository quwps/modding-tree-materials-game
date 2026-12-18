const $=q=>document.querySelector(q),key='prism-drift-tmt';
let s=fresh(),tab=0,page=0,chosen=0,toastTimer,away=0,storeOK=true;
function msg(t){$('#toast').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',4000)}
const fmt=n=>Math.floor(n).toLocaleString('en-US'),clock=n=>n>=3600?Math.floor(n/3600)+'h '+Math.floor(n/60%60)+'m':Math.floor(n/60)+'m '+Math.floor(n%60)+'s';
const button=(id,t,cl='',off=false)=>'<button data-act="'+id+'" class="'+cl+'" '+(off?'disabled':'')+'>'+t+'</button>';
const select=(id,labels,pick)=>'<div class="tabs">'+labels.map((x,j)=>button(id+'-'+j,x,j===pick?'on':'')).join('')+'</div>';
const box=(title,content)=>'<section class="panel"><h2 class="row">'+title+'</h2><div class="pad">'+content+'</div></section>';
const icon=(i,wide=false)=>'<img alt="" src="'+art(i,wide)+'">';
const show=f=>f.replace(/\d+/g,n=>'<sub>'+n+'</sub>');
const perks=['Autobuy starts after Quartz.','Choose an upgrade priority.','Auto-mix unlocks. Seed recovers up to 18% from uneven feeds.','Prism gains 1.8% per Lens level. Lattices grow to 4 × 4.','A perfect mix gives 45% more insight for this specimen.','Balanced tracks the preferred catalyst automatically. Output grants +12% growth.','Study grants +55% insight.','Solve two phases for another 18% growth. Some boards flip diagonally.','Flux converts unspent insight to a growth bonus up to 28%.','Exact ratios boost growth by another 22%.','Reach level 8 on every tool for +27% growth.','The preferred catalyst grants another 25% growth.'];
function lab(){
 let m=mineral(s),i=s.i,z=zone(s),r=stats(s),e=efficiency(s),p=s.stock/goal(s),f=feeds(s),need=m.atoms.map((a,j)=>f[j]/a[1]),lim=m.atoms.filter((a,j)=>need[j]===Math.min(...need)).map(a=>a[0]).join(', ');
 return `<div class="grid"><div class="stack">
 <section class="panel"><h2 class="row"><span>✦ ${zones[z][0]}</span><small>REGION ${z+1} / 12</small></h2>
 <div class="hero">${icon(i,true)}<div class="tag">${zones[z][1]} · ${1+i%8}/8</div></div>
 <div class="pad"><div class="row"><strong>${m.name} <b>${show(m.formula)}</b></strong><b>+${r.rate.toFixed(2)} /s</b></div>
 <div class="row"><span>${fmt(s.stock)} / ${fmt(goal(s))} units</span><span class="gold">${phases[stage(s)]} · ${(100*p).toFixed(1)}%</span></div>
 <div class="bar" role="progressbar" aria-label="Growth" aria-valuenow="${Math.floor(100*p)}"><i style="width:${100*p}%"></i></div>
 <div class="row sub"><span>Next · ${catalog[i+1]?.name||'Sky restored'}</span><span>~${clock((goal(s)-s.stock)/r.rate)} at this rate</span></div>
 ${button('pulse','ϟ Pulse · 2× for 2 min &nbsp; '+Math.floor(s.bank)+'/4'+(s.boost?' · '+clock(s.boost)+' left':''),'mint',!tmp.lab.clickables[11].canClick)}
 </div></section>
 ${box('Element feeds <b>'+Math.round(e*100)+'% yield</b>',`<div class="tabs">${m.atoms.map(([a,n],j)=>button('feed-'+j,'<strong>'+a+'</strong> × '+f[j],f[j]===n?'on':'')).join('')}</div>
 <p>${e>.999?'<b>✓ Balanced.</b> All feeds run out together.':'Limited by <b>'+lim+'</b>. Tap feeds to match '+m.atoms.map(a=>a[1]).join(' : ')+'.'}</p>
 <div class="row">${button('clear','Reset feeds')}${z>=2?button('align','Match ratio','hot'):'<small>Each tap adds one part.</small>'}</div>`)}
 </div><div class="stack">
 ${box('Lab upgrades <b>+'+r.insight.toFixed(1)+' insight/s</b>', ['Collector','Reactor','Lens'].map((name,j)=>button('buy-'+j,icon([1,4,6][j])+'<span>'+name+' <em>Lv. '+s.levels[j]+'</em><small>'+['+19% base growth','Up to +11% growth by yield','+35% base insight'][j]+'</small></span><span class="gold">'+(s.levels[j]===22?'MAX':fmt(price(s,j))+' ✦')+'</span>','buy',!tmp.lab.buyables[toolIDs[j]].canBuy)).join('')+
 (hasMilestone('lab',0)?select('auto',z>=2?['Manual','Autobuy','Auto-mix']:['Manual','Autobuy'],s.auto):'<small>Complete Quartz to unlock automatic purchases.</small>')+
 (z?select('policy',['Balanced','Output','Study'],s.policy):'')+
 (s.auto===2?'<small>Autobuy + perfect feeds on arrival. Mixer uses 19% of growth.</small>':''))}
 ${box('Catalysts <span class="lilac">'+(i<2?'Locked':modes[fit(s)]+' favored')+'</span>',i<2?'Complete Periclase to unlock three catalysts.':select('mode',modes,s.mode)+'<small>Match the phase for ×1.38 growth. Flux also adds 60% insight.</small>')}
 ${box('Field log <span class="gold">#'+String(i+1).padStart(2,'0')+'</span>','<p>'+zones[z][3]+'</p><b>'+perks[z]+'</b>'+button('tab-1','Open lattice puzzle →','hot')+'<small>Every 8 specimens, tools and insight reset. Keep medals, pulses and regional bonuses.</small>')}
 </div></div>`
}
function puzzles(){
 let w=width(s),pat=pattern(s),win=s.solve.includes(board(s)),t=trial(s),ok=charge(s)===0&&sum(s.ions)===t[3];
 return '<div class="grid">'+box('Crystal lattice <b>'+phases[stage(s)]+'</b>',
 '<p>Light every dark site. A tap flips itself and its '+(zone(s)>=7&&board(s)%2?'diagonal':'horizontal and vertical')+' neighbors.</p><div class="board" style="grid-template-columns:repeat('+w+',1fr)">'+Array.from({length:w*w},(_,j)=>button('tile-'+j,pat>>j&1?'○':'✦',pat>>j&1?'':'mint',win)).join('')+'</div>'+
 (win?'<b>✓ Stable! New board next phase.</b>':button('restart','Restart lattice'))+'<small>Each solved phase adds 5.5% growth to this specimen and ½ pulse. Solved '+solved(s)+'/4.</small>')+
 box('Charge balance <b>Trial '+(s.trials+1)+'</b>','<p>Build a neutral group of exactly <b>'+t[3]+' ions</b>. Each tile shows its charge and count. Tap to cycle from 1 to 6.</p><div class="tabs">'+s.ions.map((x,j)=>button('ion-'+j,'<strong>'+(j<2?'+':'')+t[j]+'</strong><br>× '+x)).join('')+'</div><div class="row"><span>Count '+sum(s.ions)+' / '+t[3]+'</span><span>Net charge '+charge(s)+'</span></div>'+button('submit','Bind ions · +1 pulse & insight','mint',!ok)+'<small>Pulses also recharge every 30 minutes, up to four. Trials are optional and stay available between phases.</small>'+button('tab-0','← Back to lab'))+'</div>'
}
function gallery(){
 let n=s.i+Number(!!s.finish),a=catalog[chosen];
 return box('Achievements <b>'+s.marks.length+' / 96</b>',
 select('page',['01–24','25–48','49–72','73–96'],page)+
 '<div class="row"><span>'+a.name+' · '+show(a.formula)+' · '+zones[Math.floor(chosen/8)][0]+'</span>'+button('claim','Claim all ('+(n-s.marks.length)+')','mint',!tmp.medals.clickables[11].canClick)+'</div>'+
 '<small>Finish a specimen to earn its medal. Each claimed medal adds 0.6% growth. Current bonus +'+(s.marks.length*.6).toFixed(1)+'%.</small><div class="tiles">'+catalog.slice(page*24,page*24+24).map((m,j)=>{let k=j+page*24;return button('show-'+k,m.name+icon(k)+'<small>'+show(m.formula)+'</small><i>'+(s.marks.includes(k)?'✓':hasAchievement('medals',11+10*Math.floor(k/8)+k%8)?'★':'×')+'</i>','tile '+(k<n?'done':'lock')+(k===chosen?' on':''))}).join('')+'</div>')
}
function atlas(){
 return box('Region atlas · '+player.atlas.milestones.length+'/12 <b>'+clock(s.time)+'</b>','<p>Grow all 96 specimens to relight the sky. Every region adds a permanent rule. Growth continues offline without a time cap.</p>'+zones.map((a,j)=>'<div><h3 class="'+(j<=zone(s)?'cyan':'lilac')+'">'+(j<zone(s)||s.finish?'✓ ':j+1+'. ')+a[0]+' · '+a[1]+'</h3>'+perks[j]+'<br><small>'+catalog.slice(j*8,j*8+8).map(m=>m.name).join(' • ')+'</small></div>').join(''))
}
function settings(){
 return '<div class="grid">'+box('Save options',button('save','Save now')+button('export','Export save file')+button('import','Import save file')+button('restore','Restore pre-import backup')+'<small>Autosave every 5 seconds. Use one tab per save. Export before changing browsers or moving the file.</small><p>Play time · '+clock(s.time)+'</p>')+
 box('Jukebox',button('music','Music · '+(s.music?'On':'Off'),s.music?'on':'')+button('fx','Effects · '+(s.fx?'On':'Off'),s.fx?'on':'')+select('track',songs,s.track)+button('quiet','Popups · '+(s.quiet?'Off':'On'))+'<small>Built on The Modding Tree 2.7 by Acamaeda. Original pixel art and synthesized score. Inspired by The Modding Tree and Celestial Incremental. Formulas use idealized compositions and flattened atom counts. Rates are fictional.</small>')+'</div>'
}
function sync(el,html){
 let root=document.createElement('template');root.innerHTML=html;
 function patch(a,b){
 if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}
 if(a.nodeType===1&&b.nodeType===1){
 for(let attr of [...a.attributes])if(!b.hasAttribute(attr.name))a.removeAttribute(attr.name);
 for(let attr of b.attributes)if(a.getAttribute(attr.name)!==attr.value)a.setAttribute(attr.name,attr.value)
 }
 for(let j=0;j<b.childNodes.length;j++){
 let x=a.childNodes[j],y=b.childNodes[j];
 if(!x)a.append(y.cloneNode(true));else if(x.nodeName!==y.nodeName)x.replaceWith(y.cloneNode(true));else patch(x,y)
 }
 while(a.childNodes.length>b.childNodes.length)a.lastChild.remove()
 }
 patch(el,root.content)
}
function render(){
 if(!$('#view'))return;tab=routes.indexOf(player.tab);let focus=document.activeElement?.dataset?.act,n=s.i+Number(!!s.finish);
 $('#wallet').innerHTML='<div><small>✦ INSIGHT</small><b class="gold">'+fmt(s.xp)+'</b></div><div><small>SPECIMENS</small><b>'+n+' / 96</b></div>';
 sync($('#view'),s.finish&&tab<2?box('✦ The sky is alive',icon(95,true).replace('<img','<img style="width:100%"')+'<strong>96 crystals · '+clock(s.finish)+'</strong>All twelve signals meet. Above the glass city, the first sunrise in a thousand years spills across the salt sea.'+button('replay','Start a 30× remix · new boards & phases','mint')+'<small>Remix replaces this run. A backup is kept. Fastest remix · '+(s.best?clock(s.best):'—')+'</small>'):[lab,puzzles,gallery,atlas,settings][tab]());
 $('#status').textContent=storeOK?'Autosave on · Offline growth on':'Storage unavailable · Export your save';
 if(focus&&document.activeElement?.dataset?.act!==focus)document.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true})
}
function persist(){
 try{save();storeOK=true}catch{storeOK=false}
}
function checkedRun(raw){
 const a=JSON.parse(raw)
 if(!valid(a)||a.run%1||a.bank>4||a.marks.some((k,j)=>k!==j||k>=a.i+Number(!!a.finish)))throw Error('Invalid save')
 return Object.fromEntries(Object.keys(fresh()).map(k=>[k,a[k]]))
}
function replaceRun(run){
 // Rebuild layer data to avoid carrying future achievements into earlier saves.
 const base=getStartPlayer()
 for(const id of routes)Vue.set(player,id,base[id])
 player.lab.run=run
 s=run
 player.timePlayed=s.time
 player.time=Date.now()
 player.keepGoing=false
 player.offTime=undefined
 tmp.gameEnded=false
 tab=page=chosen=0
 commitBalances()
 showTab('lab')
 updateTemp()
 gameLoop(Math.max(0,(player.time-s.stamp)/1000))
 updateTemp()
 persist()
 Vue.nextTick(render)
}
function restore(raw){
 try{
  let a=checkedRun(raw)
  if(!confirm('Replace this run and back it up?'))return
  localStorage.setItem(key+'backup',JSON.stringify(s))
  replaceRun(a)
  msg('Save loaded')
 }catch{msg('Could not restore. Check save file and storage.')}
}
function bootDrift(){
 updateLayers()
 const old=localStorage.getItem('prism-drift-1')
 const migrating=!localStorage.getItem(key)&&!!old
 let initial
 if(migrating)initial=checkedRun(old)
 Vue.component('drift-page',{props:['layer'],template:'<div id="view"></div>',mounted(){
  tab=routes.indexOf(this.layer)
  if(tab===2){chosen=s.i;page=Math.floor(s.i/24)}
  render()
  if(tab===3)Vue.nextTick(resizeCanvas)
 }})
 load()
 s=player.lab.run
 if(initial)replaceRun(initial)
 else{
  away=Math.max(0,player.offTime?.remain||0)
  player.offTime=undefined
  // Apply the absence through the official layer loop in one bounded pass.
  gameLoop(away)
  updateTemp()
 }
 $('#logo').src=art(0)
 $('#boot').hidden=true
 if(initial)msg('Your Prism Drift save moved to TMT. Original kept.')
 else if(away>60)msg('Welcome back · '+clock(away)+' away')
 persist()
 let previous=s.i,phase=stage(s),finished=s.finish
 setInterval(()=>{
  const changed=s.i!==previous||s.finish!==finished||stage(s)!==phase
  if(changed){
   if(!s.quiet)msg(s.finish?'Sky restored!':s.i>previous?catalog[previous].name+' complete · '+mineral(s).name+' unlocked':phases[stage(s)]+' · New lattice')
   if(s.fx)[7,12,16,19].forEach((n,j)=>note(n,.5,.04,'sine',j*.1))
   if(s.finish)persist()
  }
  previous=s.i;phase=stage(s);finished=s.finish
  if(player.tab==='lab'||changed)render()
  else if($('#wallet b'))$('#wallet b').textContent=fmt(s.xp)
 },500)
 Vue.nextTick(render)
 window.addEventListener('pagehide',persist)
 window.addEventListener('scroll',()=>{if(player.tab==='atlas')needCanvasUpdate=true},{passive:true})
}

$('#file').onchange=async e=>{let f=e.target.files[0];if(f&&f.size<100000)restore(await f.text());else msg('Invalid save');e.target.value=''}
document.addEventListener('click',e=>{
 let id=e.target.closest('button')?.dataset.act;if(!id)return;
 if(!audio&&window.AudioContext)audio=new AudioContext();
 audio?.resume();let [k,x]=id.split('-'),j=Number(x);
 if(k==='tab'){showTab(routes[j]);tab=j;if(j===2){chosen=s.i;page=Math.floor(chosen/24)}window.scrollTo(0,0)}
 else if(k==='page'){page=j;chosen=j*24}
 else if(k==='show')chosen=j;
 else if(k==='track')s.track=j;
 else if(['fx','music','quiet'].includes(k))s[k]=!s[k];
 else if(k==='export'){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='Prism-Drift-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 else if(k==='import')$('#file').click();
 else if(k==='restore'){try{restore(localStorage.getItem(key+'backup'))}catch{msg('No backup')}}
 else if(k==='replay'&&s.finish&&confirm('Start a fresh remix and back up this completed run?')){try{localStorage.setItem(key+'backup',JSON.stringify(s));replaceRun({...fresh(s.run+1,s.best),music:s.music,fx:s.fx,track:s.track,quiet:s.quiet})}catch{msg('Backup failed')}}
 else dispatchDrift(id);
 if(s.fx)note(k==='buy'?19:k==='tile'?j+5:12,.19,.035,'triangle');
 updateTemp();persist();Vue.nextTick(render);if(k==='save')msg(storeOK?'Saved locally':'Export to keep this run')
})
