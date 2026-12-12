/* CELPIP Coach: dashboard, Learn and Tests for all four modules.
   Runs inside Claude (audio, microphone, AI feedback and account saving through window.claude)
   and anywhere else, such as GitHub Pages, using the browser's own speech features and localStorage. */
{
/* ================= shared ================= */
const main=document.getElementById('main'),navEl=document.getElementById('nav'),cdEl=document.getElementById('cd');
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I='<i aria-hidden="true">i</i>';
const MOD={R:'Reading',L:'Listening',W:'Writing',S:'Speaking'};
const rLevel=r=>r>=33?10:r>=31?9:r>=28?8:r>=24?7:r>=19?6:r>=15?5:r>=10?4:r>=8?3:2;
const lLevel=r=>r>=35?10:r>=33?9:r>=30?8:r>=27?7:r>=22?6:r>=17?5:r>=11?4:r>=7?3:2;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
let attempts=[],settings={exam:'2026-12-17',target:{R:9,L:9,W:9,S:9},lessons:{},plan:{},resetAt:0},store=null,where='browser';
let tts=null,dict=null,samp=null,iv=null,inClaude=false;
const LS='celpip-coach-v1';
try{const s=JSON.parse(localStorage.getItem(LS)||'{}');if(Array.isArray(s.attempts))attempts=s.attempts;if(s.settings)settings=Object.assign(settings,s.settings);}catch(e){}
const lsSave=()=>{try{localStorage.setItem(LS,JSON.stringify({attempts,settings}));}catch(e){}};
function saveAttempt(a){a.id='a'+Date.now()+Math.random().toString(36).slice(2,7);a.ts=Date.now();attempts.push(a);lsSave();if(store)store.collection('attempts').doc(a.id).set(a).catch(()=>{});}
let setT=null;function saveSettings(){lsSave();clearTimeout(setT);setT=setTimeout(()=>{if(store)store.doc('settings/main').set(settings).catch(()=>{});},600);}
const scored=()=>attempts.filter(a=>a.src==='test'&&a.ts>=(settings.resetAt||0));

/* ---- browser fallbacks: speech synthesis and speech recognition ---- */
function browserTTS(){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return null;
  const F=/female|samantha|victoria|karen|zira|jenny|aria|libby|sonia|clara|moira|tessa|fiona|susan|hazel|natasha|emma|ava|allison|google uk english female|google us english/i;
  const M=/\bmale|daniel|alex|david|mark|guy|ryan|liam|thomas|fred|george|james|william|google uk english male|arthur|oliver/i;
  let lineCb=null,rate=1;
  const voices=()=>speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  const pick=key=>{const vs=voices();if(!vs.length)return null;const fem=key==='f'||key==='airy'||key==='glassy',mal=key==='m'||key==='rounded'||key==='buttery';
    let pool=fem?vs.filter(v=>F.test(v.name)&&!/\bmale\b/i.test(v.name)):mal?vs.filter(v=>M.test(v.name)):vs;if(!pool.length)pool=vs;
    const ca=pool.filter(v=>/en-CA/i.test(v.lang));const p=ca.length?ca:pool;return p[(key==='glassy'||key==='buttery')&&p.length>1?1:0];};
  const parts=t=>String(t).match(/[^.!?]+[.!?]*["”']?\s*/g)||[t];
  return {browser:true,
    speak(x,opt){opt=opt||{};const lines=Array.isArray(x)?x:[{text:x,voice:opt.voice}];speechSynthesis.cancel();
      return new Promise((res,rej)=>{let i=0;const q=[];lines.forEach((l,li)=>parts(l.text).forEach((t,k)=>q.push({t,v:l.voice,li,first:k===0,id:l.id})));
        let wd=null,dead=false;
        const next=()=>{clearTimeout(wd);if(dead)return;if(i>=q.length)return res();const c=q[i];const u=new SpeechSynthesisUtterance(c.t);const v=pick(c.v);if(v)u.voice=v;u.lang=v?v.lang:'en-CA';u.rate=rate;
          let ended=false;const fin=()=>{if(ended)return;ended=true;i++;next();};
          u.onstart=()=>{if(c.first&&lineCb)lineCb({line:c.li,id:c.id});};u.onend=fin;
          u.onerror=e=>{if(e.error==='interrupted'||e.error==='canceled'){dead=true;clearTimeout(wd);rej({code:'viewer_stopped'});}else fin();};
          wd=setTimeout(()=>{if(!ended){if(i===0&&!speechSynthesis.speaking){dead=true;speechSynthesis.cancel();rej({code:'no_audio'});}else fin();}},c.t.split(/\s+/).length*700+6000);
          speechSynthesis.speak(u);};
        const begin=()=>{if(!voices().length){rej({code:'no_voice'});return;}next();};
        if(!speechSynthesis.getVoices().length){let done=false;speechSynthesis.onvoiceschanged=()=>{if(!done){done=true;begin();}};setTimeout(()=>{if(!done){done=true;begin();}},900);}else begin();});},
    onLine(cb){lineCb=cb;return ()=>{lineCb=null;};},stop(){try{speechSynthesis.cancel();}catch(e){}},setRate(r){rate=r;}};}
function browserDictation(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  let rec=null,onP=()=>{},onF=()=>{},stopRes=null;
  return {browser:true,onPartial(f){onP=f;},onFinal(f){onF=f;},onState(){},
    start(){rec=new SR();rec.lang='en-CA';rec.continuous=true;rec.interimResults=true;
      rec.onresult=e=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)onF({text:r[0].transcript.trim()});else interim+=r[0].transcript;}onP({text:interim.trim()});};
      rec.onend=()=>{if(stopRes){stopRes();stopRes=null;}};
      try{rec.start();return Promise.resolve();}catch(e){return Promise.reject(e);}},
    stop(){return new Promise(r=>{if(!rec)return r();stopRes=r;try{rec.stop();}catch(e){r();}setTimeout(r,1500);});}};}
tts=browserTTS();dict=browserDictation();
(async()=>{const c=window.claude;if(!c||!c.use)return;inClaude=true;
  c.use('tts').then(t=>{if(t)tts=t;}).catch(()=>{});c.use('dictation').then(d=>{if(d)dict=d;}).catch(()=>{});c.use('sample').then(s=>{samp=s;}).catch(()=>{});
  try{const db=await c.use('db');if(!db)return;const to=p=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('t')),10000))]);
    const snap=await to(db.collection('attempts').get());const remote=snap.docs.map(d=>d.data());const ids=new Set(remote.map(r=>r.id));
    const localOnly=attempts.filter(a=>!ids.has(a.id));store=db;where='account';
    attempts=remote.concat(localOnly).filter(a=>a&&a.id&&a.m).sort((x,y)=>x.ts-y.ts);
    try{const s=await to(db.doc('settings/main').get());if(s.exists)settings=Object.assign(settings,s.data());}catch(e){}
    lsSave();for(const a of localOnly){try{await db.collection('attempts').doc(a.id).set(a);}catch(e){}}
    if(view==='dash')dash();}catch(e){}})();

let view='dash';
function daysLeft(){return Math.round((new Date(settings.exam+'T00:00:00')-new Date(today()+'T00:00:00'))/86400000);}
function setNav(v){view=v;clearInterval(iv);if(tts)try{tts.stop();}catch(e){}
  navEl.innerHTML=[['dash','Dashboard'],['learn','Learn'],['tests','Tests']].map(([k,l])=>'<button data-v="'+k+'"'+(k===v?' aria-current="page"':'')+'>'+l+'</button>').join('');
  navEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.v)));
  const d=daysLeft();cdEl.textContent=d>0?d+' day'+(d>1?'s':'')+' to your exam':d===0?'Exam day: good luck!':'';window.scrollTo(0,0);}
function go(v){if(v==='dash')dash();else if(v==='learn')learn('les');else testsHome();}
function examBox(title,body,timer){return '<div class="wrap" style="padding-top:12px"><div class="box"><div class="tbar"><h1>'+title+'</h1>'+(timer?'<span class="tr" id="tmw">Time remaining: <b id="tm"></b></span><button class="btn" id="nx">NEXT</button>':'<button class="btn2" id="ex">Exit</button>')+'</div>'+body+'</div></div>';}
function confirmBox(title,text,okLabel,onOk){const m=document.createElement('div');m.className='modal';m.innerHTML='<div role="dialog" aria-modal="true"><h2 style="margin:0 0 8px;font-size:17px">'+title+'</h2><p style="margin:0 0 14px">'+text+'</p><p class="row" style="justify-content:flex-end"><button class="btn2" id="mc">Cancel</button><button class="btn" id="mo">'+okLabel+'</button></p></div>';document.body.appendChild(m);m.querySelector('#mc').addEventListener('click',()=>m.remove());m.querySelector('#mo').addEventListener('click',()=>{m.remove();onOk();});m.querySelector('#mo').focus();}

/* ================= TEST CONTENT (data/*.js, repo format) ================= */
const TESTS=(window.CELPIP_DATA?CELPIP_DATA.all():[]);
const RPN={1:'Reading Correspondence',2:'Reading to Apply a Diagram',3:'Reading for Information',4:'Reading for Viewpoints'};
const LPNAMES={1:'Listening to Problem Solving',2:'Listening to a Daily Life Conversation',3:'Listening for Information',4:'Listening to a News Item',5:'Listening to a Discussion',6:'Listening for Viewpoints'};

/* ================= estimates (scored = Tests only, since last start-over) ================= */
function rEst(){const s=scored().filter(a=>a.m==='R');const full=s.filter(a=>a.full);const latest={};s.forEach(a=>(a.parts||[]).forEach(p=>{latest[p.part]=p;}));
  const ks=Object.keys(latest);if(!ks.length)return null;const sc=ks.reduce((t,k)=>t+latest[k].score,0),tot=ks.reduce((t,k)=>t+latest[k].total,0);const raw=Math.round(sc/tot*38);
  return {lv:rLevel(raw),raw,parts:ks.length,of:4,full:full.length};}
function lEst(){const s=scored().filter(a=>a.m==='L');const latest={};s.forEach(a=>(a.parts||[]).forEach(p=>{latest[p.part]=p;}));
  const ks=Object.keys(latest);if(!ks.length)return null;const sc=ks.reduce((t,k)=>t+latest[k].score,0),tot=ks.reduce((t,k)=>t+latest[k].total,0);const raw=Math.round(sc/tot*38);
  return {lv:lLevel(raw),raw,parts:ks.length,of:6};}
function aiEst(m){const a=scored().filter(x=>x.m===m&&x.level);if(!a.length)return null;const l=a.slice(-3);return {lv:Math.round(l.reduce((s,x)=>s+x.level,0)/l.length*10)/10,n:a.length};}
const est=m=>m==='R'?rEst():m==='L'?lEst():aiEst(m);

/* ================= DASHBOARD ================= */
function dash(){setNav('dash');
  const sk=['L','R','W','S'].map(m=>{const e=est(m),t=settings.target[m];const lv=e?e.lv:null;const col=lv===null?'#c7d6e4':lv>=t?'var(--ok)':lv>=t-1?'var(--amb)':'var(--no)';
    const sub=!e?'No scored test yet':m==='R'||m==='L'?'≈'+e.raw+'/38 · '+e.parts+' of '+e.of+' parts scored':'average of last '+Math.min(3,e.n)+' rated tasks';
    return '<div class="sk"><h3>'+MOD[m]+'</h3><div class="lv">'+(lv===null?'–':lv)+' <small>/ target '+t+'</small></div><div class="meter" role="img" aria-label="Level '+(lv||0)+' of 12, target '+t+'"><i style="width:'+((lv||0)/12*100)+'%;background:'+col+'"></i><b style="left:'+(t/12*100)+'%"></b></div><div class="muted">'+sub+'</div><p style="margin:8px 0 0"><label class="muted">Target <select data-tg="'+m+'">'+[7,8,9,10,11].map(x=>'<option'+(x===t?' selected':'')+'>'+x+'</option>').join('')+'</select></label></p></div>';}).join('');
  const d=daysLeft(),S=scored();const sr=[];
  [1,2,3,4].forEach(p=>{let c=0,t=0;S.filter(x=>x.m==='R').forEach(a=>(a.parts||[]).filter(z=>z.part===p).forEach(z=>{c+=z.score;t+=z.total;}));if(t)sr.push(['Reading P'+p+': '+RPN[p],c,t]);});
  [1,2,3,4,5,6].forEach(p=>{let c=0,t=0;S.filter(x=>x.m==='L').forEach(a=>(a.parts||[]).filter(z=>z.part===p).forEach(z=>{c+=z.score;t+=z.total;}));if(t)sr.push(['Listening P'+p+': '+LPNAMES[p],c,t]);});
  const dimAgg={};S.filter(x=>(x.m==='W'||x.m==='S')&&x.dims).forEach(x=>x.dims.forEach(dm=>{const k=MOD[x.m]+': '+dm.name;(dimAgg[k]=dimAgg[k]||[]).push(dm.level);}));
  const srHTML=(sr.length||Object.keys(dimAgg).length)?sr.sort((a,b)=>a[1]/a[2]-b[1]/b[2]).map(([n,c,t])=>{const p=Math.round(c/t*100);return '<div class="trow"><span>'+n+'</span><div class="bar"><i style="width:'+p+'%;background:'+(p>=87?'var(--ok)':p>=75?'var(--amb)':'var(--no)')+'"></i></div><span class="n">'+c+'/'+t+' · '+p+'%</span></div>';}).join('')+Object.entries(dimAgg).map(([k,v])=>{const av=v.reduce((s,x)=>s+x,0)/v.length;return '<div class="trow"><span>'+esc(k)+'</span><div class="bar"><i style="width:'+(av/12*100)+'%;background:'+(av>=9?'var(--ok)':av>=8?'var(--amb)':'var(--no)')+'"></i></div><span class="n">Level '+av.toFixed(1)+'</span></div>';}).join(''):'<p class="muted">Only <b>Tests</b> count here. Practice in Learn never changes your scores. Aim for 87% or more in every Reading and Listening part.</p>';
  const ld=Object.values(settings.lessons).filter(Boolean).length;
  const pi=PLAN.reduce((s,p)=>s+p.items.length,0),pd=Object.values(settings.plan).filter(Boolean).length;
  const plan=PLAN.map((p,di)=>'<div class="day'+(p.d===today()?' today':'')+'"><h3>'+new Date(p.d+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})+' · '+p.t+'</h3>'+p.items.map((it,ii)=>{const k=di+'-'+ii;return '<label><input type="checkbox" data-pl="'+k+'"'+(settings.plan[k]?' checked':'')+'><span>'+it+'</span></label>';}).join('')+'</div>').join('');
  const log=S.slice(-8).reverse().map(a=>'<tr><td>'+new Date(a.ts).toLocaleDateString(undefined,{month:'short',day:'numeric'})+'</td><td>'+MOD[a.m]+'</td><td>'+esc(a.name)+'</td><td class="n">'+(a.level?'Level '+a.level:a.score+'/'+a.total)+'</td></tr>').join('');
  const weakest=['L','R','W','S'].map(m=>{const e=est(m);return [m,e?e.lv-settings.target[m]:-99];}).sort((a,b)=>a[1]-b[1])[0];
  main.innerHTML='<div class="wrap"><div class="grid">'
   +'<div class="card c12"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Schedule and target scores</h2><span class="row"><span class="muted">'+(where==='account'?'Saved to your account':'Saved in this browser')+'</span><button class="btn2" id="reset">Start over</button></span></div><div class="row" style="margin:10px 0 12px"><label>Exam date <input type="date" id="exd" value="'+esc(settings.exam)+'"></label><span class="pill '+(d<=3?'no':'amb')+'">'+(d>0?d+' days left':d===0?'Today':'Passed')+'</span><span class="muted">Level 9 = CLB 9: Listening ≈ 33/38, Reading ≈ 31/38, Writing and Speaking need Level 9 in all four rating areas.'+(settings.resetAt?' Scores counted since '+new Date(settings.resetAt).toLocaleDateString(undefined,{month:'short',day:'numeric'})+'.':'')+'</span></div><div class="skills">'+sk+'</div></div>'
   +'<div class="card c8"><h2>Success rate by part (Tests only)</h2>'+srHTML+'</div>'
   +'<div class="card c4"><h2>Course progress</h2><p style="margin:0 0 6px">Lessons: <b>'+ld+' / '+LESSONS.length+'</b></p><div class="bar"><i style="width:'+(ld/LESSONS.length*100)+'%;background:var(--btn)"></i></div><p style="margin:10px 0 6px">Study plan: <b>'+pd+' / '+pi+'</b></p><div class="bar"><i style="width:'+(pd/pi*100)+'%;background:var(--btn)"></i></div><p style="margin:10px 0 0">Scored tests: <b>'+S.length+'</b></p>'+(weakest&&weakest[1]>-99?'<p class="pred" style="margin-top:10px">Focus next: '+MOD[weakest[0]]+'</p>':'<p class="pred" style="margin-top:10px">Start with Listening Test 1: Listening comes first on exam day.</p>')+'<p class="row" style="margin-top:10px"><button class="btn" id="gotests">Go to Tests</button><button class="btn2" id="golearn">Learn</button></p></div>'
   +'<div class="card c12"><h2>Your plan to '+new Date(settings.exam+'T12:00:00').toLocaleDateString(undefined,{month:'long',day:'numeric'})+'</h2><div class="plan">'+plan+'</div></div>'
   +'<div class="card c12"><h2>Recent scored tests</h2>'+(log?'<table class="log"><tbody>'+log+'</tbody></table>':'<p class="muted">Nothing yet. Your first scored test will show up here.</p>')+'</div></div></div>';
  main.querySelectorAll('[data-tg]').forEach(s=>s.addEventListener('change',()=>{settings.target[s.dataset.tg]=+s.value;saveSettings();dash();}));
  main.querySelectorAll('[data-pl]').forEach(c=>c.addEventListener('change',()=>{settings.plan[c.dataset.pl]=c.checked;saveSettings();}));
  document.getElementById('exd').addEventListener('change',e=>{if(e.target.value){settings.exam=e.target.value;saveSettings();dash();}});
  document.getElementById('gotests').addEventListener('click',testsHome);document.getElementById('golearn').addEventListener('click',()=>learn('les'));
  document.getElementById('reset').addEventListener('click',()=>confirmBox('Start over?','Your dashboard will count only tests you take from now on. Older results stay saved but are hidden from your scores.','Start over',()=>{settings.resetAt=Date.now();saveSettings();dash();}));}

/* ================= LEARN ================= */
function learn(tab){setNav('learn');
  const tabs=[['les','Lessons'],['R','Reading practice'],['L','Listening practice'],['W','Writing practice'],['S','Speaking practice']].map(([k,l])=>'<button aria-pressed="'+(k===tab)+'" data-lt="'+k+'">'+l+'</button>').join('');
  main.innerHTML='<div class="wrap"><div class="hero"><h1>Learn</h1><p style="margin:0">Lessons, teacher demos and practice with the proof highlighted. Nothing here changes your scores, so you can retry as often as you like.</p></div><div class="sub">'+tabs+'</div><div id="lb"></div></div>';
  main.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>learn(b.dataset.lt)));
  const lb=document.getElementById('lb');
  if(tab==='les'){lb.innerHTML=['L','R','W','S'].map(m=>'<h2 style="font-size:16px;margin:16px 0 8px">'+MOD[m]+'</h2><div class="les">'+LESSONS.filter(l=>l.m===m).map(l=>'<div class="card'+(settings.lessons[l.id]?' done':'')+'"><h2>'+l.t+'</h2><p style="margin:0 0 10px">'+l.b+'</p><label><input type="checkbox" data-ls="'+l.id+'"'+(settings.lessons[l.id]?' checked':'')+'> Done</label></div>').join('')+'</div>').join('');
    lb.querySelectorAll('[data-ls]').forEach(c=>c.addEventListener('change',()=>{settings.lessons[c.dataset.ls]=c.checked;saveSettings();learn('les');}));}
  else if(tab==='R')rLearnHome(lb,1);
  else if(tab==='L')lLearnHome(lb);
  else if(tab==='W')wList(lb,WR.map(w=>Object.assign({src:'learn'},w)));
  else sList(lb,SP.map(s=>Object.assign({src:'learn'},s)));}

/* ---------- Learn: reading practice (by part, with teacher demos) ---------- */
const INS_P1A=`Using the drop-down menu (&#9662;), choose the <em>best</em> option according to the information given in the message.`;
const INS_P1B=`Here is a response to the message. Complete the response by filling in the blanks. Select the <em>best</em> choice for each blank from the drop-down menu (&#9662;).`;
T.forEach((t,i)=>{t.part=1;t.time=11;t.id='p1t'+(i+1);t.sets=[{kind:'mc',ins:INS_P1A,items:t.A},{kind:'fill',ins:INS_P1B,intro:t.B.intro,parts:t.B.parts,outro:t.B.outro}];});
const ALL={1:T,2:T2,3:T3,4:T4};
const QN={1:11,2:8,3:9,4:10};
const opts=o=>'<option value=""></option>'+o.map((x,i)=>'<option value="'+i+'">'+esc(x).replace(/&lt;(\/?)(em|b)&gt;/g,'<$1$2>')+'</option>').join('');
const letter=t=>'<div class="ins">'+I+'<span>Read the following message.</span></div><div class="lt">'+t.letter.map((p,i)=>'<p id="lp'+i+'">'+(t.Z&&t.Z[i]?'<span class="zt">'+t.Z[i]+'</span>':'')+p+'</p>').join('')+'</div>';
const strip=h=>String(h).replace(/<br>/g,' ').replace(/<[^>]+>/g,'');
const tail=x=>{x=x.trim();const i=Math.max(x.lastIndexOf('. '),x.lastIndexOf('! '),x.lastIndexOf('? '));return (i>=0?x.slice(i+2):x).slice(-150);};
const head=x=>{x=x.trim();const m=x.match(/^[^.!?]*[.!?]?/);return ((m&&m[0])||x).slice(0,150);};
function flat(t){const out=[];t.sets.forEach(s=>{
  if(s.kind==='mc')s.items.forEach(q=>out.push({t:q.t+' ...',o:q.o,c:q.c,why:q.why,trap:q.trap,w:q.w}));
  else if(s.kind==='fill')s.parts.forEach((p,i)=>out.push({t:(tail(strip((i===0?s.intro:s.parts[i-1][1])+p[0]))+' ______ '+head(strip(p[1]))).trim(),o:p[2],c:p[3],why:p[4],trap:p[5],w:p[6]}));
  else s.items.forEach(q=>out.push({t:q.t,o:['A','B','C','D','E (not given)'],c:q.c,why:q.why,trap:q.trap,w:q.w}));});return out;}
function mailHTML(t){const s=t.sets.find(x=>x.kind==='fill');let n=0;return '<div class="mail">'+s.intro+s.parts.map(p=>p[0]+'<span class="blk">'+(++n)+'</span>'+p[1]).join('')+s.outro+'</div>';}
function leftHTML(t,review){if(t.part===1)return letter(t);return '<div class="ins">'+I+'<span>'+t.left.ins+'</span></div><div class="lt">'+t.left.html+(review&&t.part===2?mailHTML(t):'')+'</div>';}
function setsHTML(t){let n=0,h='';t.sets.forEach(s=>{h+='<div class="ins">'+I+'<span>'+s.ins+'</span></div>';
  if(s.kind==='mc')h+='<div class="well">'+s.items.map(q=>{const k=n++;return '<div class="q"><label for="s'+k+'">'+(k+1)+'. '+q.t+'</label><select class="d" id="s'+k+'">'+opts(q.o)+'</select></div>';}).join('')+'</div>';
  else if(s.kind==='fill')h+='<div class="well reply">'+s.intro+s.parts.map(p=>{const k=n++;return p[0]+'<b>'+(k+1)+'.</b><select class="d" id="s'+k+'" aria-label="Blank '+(k+1)+'">'+opts(p[2])+'</select>'+p[1];}).join('')+s.outro+'</div>';
  else h+='<div class="well">'+s.items.map(q=>{const k=n++;return '<div class="q pq"><select class="d" id="s'+k+'" aria-label="Statement '+(k+1)+'">'+opts(['A','B','C','D','E'])+'</select><label for="s'+k+'">'+(k+1)+'. '+q.t+'</label></div>';}).join('')+'</div>';});return h;}
function rLearnHome(lb,p){
  lb.innerHTML='<div class="tabs">'+[1,2,3,4].map(n=>'<button class="tab" aria-selected="'+(p===n)+'" data-p="'+n+'">Part '+n+'</button>').join('')+'</div><h2 style="font-size:17px;margin:0 0 6px">Reading Part '+p+': '+RPN[p]+'</h2><div class="strat"><b>How to find the answers: </b>'+STRAT[p]+'</div><div class="tests">'+ALL[p].map((t,i)=>{const at=attempts.filter(a=>a.src!=='test'&&a.test===t.id);
    return '<div class="tb"><b>'+t.name+'</b>'+t.topic+'<br>'+(at.length?'<span class="pill">Practised '+at.length+'× · last '+at[at.length-1].score+'/'+QN[p]+'</span>':'<span class="pill">Not practised yet</span>')+'<p><button class="btn2" data-d="'+i+'">Watch teacher demo</button><button class="btn" data-t="'+i+'">Practise</button></p></div>';}).join('')+'</div>';
  lb.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>rLearnHome(lb,+b.dataset.p)));
  lb.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>rBegin(ALL[p][+b.dataset.t])));
  lb.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{const t=ALL[p][+b.dataset.d];t.part===1?p1demo(t):gdemo(t);}));}
const backToLearnR=p=>{learn('R');rLearnHome(document.getElementById('lb'),p);};
let rc=null,rans=[],rleft=0,rstart=0,rwarn=false;
function rBegin(t){setNav('learn');rc=t;rans=new Array(flat(t).length).fill('');rleft=t.time*60;rstart=Date.now();rwarn=false;
  main.innerHTML=examBox(t.name+' - Reading Part '+t.part+': '+RPN[t.part]+' (practice)','<div class="panes"><div class="pg">'+leftHTML(t)+'</div><div class="pb" id="pb">'+setsHTML(t)+'<p class="warn" id="warn"></p></div></div>',true);
  const tm=document.getElementById('tm');const tick=()=>{tm.textContent=rleft<=60?'less than 1 minute':Math.ceil(rleft/60)+' minutes';};tick();
  iv=setInterval(()=>{rleft--;tick();if(rleft<=0){rSave();rResults(true);}},1000);
  main.querySelectorAll('select.d').forEach(s=>s.addEventListener('change',()=>{document.getElementById('warn').textContent='';rwarn=false;}));
  document.getElementById('nx').addEventListener('click',()=>{const empty=[...main.querySelectorAll('select.d')].filter(s=>s.value==='').length;
    if(empty&&!rwarn){rwarn=true;document.getElementById('warn').textContent=empty+' not answered. Press NEXT again to submit anyway.';const pb=document.getElementById('pb');pb.scrollTop=pb.scrollHeight;return;}rSave();rResults(false);});}
function rSave(){main.querySelectorAll('select.d').forEach(s=>{rans[+s.id.slice(1)]=s.value;});}
function rResults(timeout){clearInterval(iv);const t=rc,items=flat(t),N=items.length;let sc=0;const wrong=[];
  const used=Math.min(t.time*60,Math.round((Date.now()-rstart)/1000));
  const rows=items.map((q,i)=>{const v=rans[i];const ok=v!==''&&+v===q.c;if(ok)sc++;else wrong.push(i+1);
    return '<div class="rv '+(ok?'ok':'no')+'"><h4>'+(i+1)+'. '+(ok?'Correct':(v===''?'Not answered':'Incorrect'))+'</h4><p class="qq">'+esc(q.t)+'</p><p>Options: '+q.o.map((x,k)=>k===q.c?'<u>'+x+'</u>':x).join(' / ')+'</p>'+(ok?'':(v===''?'':'<p>You chose: '+q.o[+v]+'</p>')+'<p><b>Answer: '+q.o[q.c]+'</b></p>')+(q.w?'<p>Where: '+q.w+'</p>':'')+'<p>Why it is right: '+q.why+'</p>'+(ok?'':'<p>Trap: '+q.trap+'</p>')+'</div>';}).join('');
  saveAttempt({m:'R',src:'learn',part:t.part,test:t.id,name:'Practice R P'+t.part+' · '+t.name,score:sc,total:N,secs:used,wrong});
  main.innerHTML=examBox(t.name+' - Part '+t.part+' practice review','<div class="panes"><div class="pg"><div class="ins">'+I+'<span>Highlighted text = the proof for each answer</span></div>'+leftHTML(t,true).replace('<div class="ins">','<div class="ins" hidden>')+'</div><div class="pb"><div class="well"><p class="score">'+sc+' / '+N+'</p><p style="margin:4px 0">Practice only: not counted in your scores.</p><p class="row" style="margin:10px 0"><button class="btn" id="again">Try again</button><button class="btn2" id="back">Back to Learn</button></p></div>'+rows+'</div></div>');
  main.querySelectorAll('[data-e]').forEach(s=>{if(s.dataset.e.trim())s.classList.add('hl');});
  document.getElementById('ex').addEventListener('click',()=>backToLearnR(t.part));document.getElementById('again').addEventListener('click',()=>rBegin(t));document.getElementById('back').addEventListener('click',()=>backToLearnR(t.part));}
let dk=0,ds=[],dcur=null;
const mkItems=c=>c.A.map(q=>({t:q.t+' ...',o:q.o,c:q.c})).concat(c.B.parts.map(p=>({t:p[0].trim()+' ______ '+p[1].trim(),o:p[2],c:p[3]})));
function demoShell(t,left,title){setNav('learn');dcur=t;dk=0;
  main.innerHTML=examBox(title,'<div class="panes demo"><div class="pg" id="dl">'+left+'</div><div class="pb"><div class="well"><p class="dstep" id="dc"></p><div id="dt" aria-live="polite"></div><p class="dnav"><button class="btn2" id="dbk">Back</button><button class="btn" id="dn">Next step</button></p></div></div></div>');
  document.getElementById('ex').addEventListener('click',()=>backToLearnR(t.part));
  document.getElementById('dbk').addEventListener('click',()=>{if(dk>0){dk--;dshow();}});
  document.getElementById('dn').addEventListener('click',()=>{if(dk<ds.length-1){dk++;dshow();}else backToLearnR(t.part);});}
function p1demo(t){ds=[{m:'map'}];t.D.forEach((d,n)=>['find','predict','elim'].forEach(m=>ds.push({m,n})));ds.push({m:'end'});demoShell(t,letter(t),t.name+' - Part 1 teacher demo');dshow();}
function gdemo(t){ds=[{m:'map'}];flat(t).forEach((q,n)=>{ds.push({m:'find',n});ds.push({m:'ans',n});});ds.push({m:'end'});demoShell(t,leftHTML(t,true),t.name+' - Part '+t.part+' teacher demo');dshow();}
function dshow(){const t=dcur,s=ds[dk],dl=document.getElementById('dl');if(!dl)return;
  dl.querySelectorAll('p').forEach(p=>p.classList.remove('dim','tgt'));dl.querySelectorAll('[data-e]').forEach(e=>e.classList.remove('hl'));
  document.getElementById('dc').textContent='Step '+(dk+1)+' of '+ds.length+' · arrow keys work too';let h='';
  if(t.part===1){const items=mkItems(t);
    if(s.m==='map')h='<h3>First: skim and map the letter (30–40 seconds)</h3><p>Read quickly for the story. Give each paragraph a zone (dark blue labels on the left).</p><p class="pred">'+t.story+'</p>';
    else if(s.m==='end')h='<h3>Your turn</h3><p class="pred">Find the zone → find the sentence → predict → eliminate</p><p><button class="btn" id="dgo">Practise '+t.name+'</button></p>';
    else{const d=t.D[s.n],q=items[s.n],n=s.n+1;h='<p class="dq"><b>'+(n<=6?'Question ':'Blank ')+n+'.</b> '+q.t+'</p>';
      dl.querySelectorAll('p[id^=lp]').forEach(p=>p.classList.add(p.id==='lp'+d.z?'tgt':'dim'));
      h+='<h3>1. Find the zone</h3><p>Key idea: <b>'+d.k+'</b></p><p>Go to <b>'+t.Z[d.z]+'</b>.</p>';
      if(s.m!=='find'){dl.querySelectorAll('[data-e]').forEach(e=>{if(e.dataset.e.split(' ').includes(String(n)))e.classList.add('hl');});h+='<h3>2. Find the sentence, then predict</h3><p class="pred">'+d.p+'</p>';}
      if(s.m==='elim')h+='<h3>3. Check every option</h3>'+q.o.map((x,j)=>'<div class="op '+(j===q.c?'y':'x')+'"><b>'+(j===q.c?'✓ ':'✗ ')+x+'</b><span>'+d.r[j]+'</span></div>').join('');
      const tg=dl.querySelector('.tgt');if(tg)tg.scrollIntoView({block:'nearest',behavior:'smooth'});}}
  else{const items=flat(t);
    if(s.m==='map')h='<h3>First: the big picture</h3><p class="pred">'+STRAT[t.part]+'</p>';
    else if(s.m==='end')h='<h3>Your turn</h3><p><button class="btn" id="dgo">Practise '+t.name+'</button></p>';
    else{const q=items[s.n],n=s.n+1;h='<p class="dq"><b>'+n+'.</b> '+esc(q.t)+'</p><h3>1. Where to look</h3><p class="pred">'+q.w+'</p>';
      if(s.m==='ans'){let first=null;dl.querySelectorAll('[data-e]').forEach(e=>{if(e.dataset.e.split(' ').includes(String(n))){e.classList.add('hl');first=first||e;}});if(first)first.scrollIntoView({block:'nearest',behavior:'smooth'});
        h+='<h3>2. The proof</h3><p>'+q.why+'</p><h3>3. The answer</h3>'+q.o.map((x,j)=>'<div class="op '+(j===q.c?'y':'x')+'"><b>'+(j===q.c?'✓ ':'✗ ')+x+'</b></div>').join('')+'<h3>Trap to avoid</h3><p>'+q.trap+'</p>';}}}
  document.getElementById('dt').innerHTML=h;document.getElementById('dn').textContent=dk===ds.length-1?'Back to Learn':'Next step';
  const g=document.getElementById('dgo');if(g)g.addEventListener('click',()=>rBegin(t));}
document.addEventListener('keydown',e=>{if(!document.getElementById('dt')||e.target.matches('input,select,textarea'))return;if(e.key==='ArrowRight'&&dk<ds.length-1){dk++;dshow();}if(e.key==='ArrowLeft'&&dk>0){dk--;dshow();}});

/* ================= evidence highlighting for plain-text passages ================= */
function cleanEv(e){const raw=String(e||'');return [...new Set(cleanEv1(raw.replace(/\([^)]*\)/g,' ')).concat(cleanEv1(raw.replace(/\((?:Paragraph|Para\.?)\s*[A-D]\)|\((?:No |[a-z][^)]{25,})[^)]*\)/g,' '))))];}
function cleanEv1(s){s=s.replace(/(^|[.;!?]\s*)[A-Z][a-z]*:\s*(?=["“])/g,'$1 | ').replace(/\b(Notes?|Email|Diagram|Row|Comment|Reply|Response|Article|Letter|Paragraph [A-D])\s*:/gi,' | ');
  return s.split(/_{2,}|\s\|\s|\|\s|\s\||\s[—–]\s|…|\.\.\.|["“”]\s*(?:and|,|;)?\s*["“”]|;\s|\{\{\d+\}\}/).map(x=>x.replace(/^[\s"“”'’,.:;!?-]+|[\s"“”',:;-]+$/g,'').replace(/\s+/g,' ').trim()).filter(x=>x.length>=3);}
const nz=x=>String(x).toLowerCase().replace(/["“”'‘’]/g,'"').replace(/[–—]/g,'-');
function findRanges(text,items){const r=[];const T=nz(text);items.forEach(({n,ev})=>cleanEv(ev).filter(p=>p.length>=8).forEach(piece=>{const P=nz(piece);let at=T.indexOf(P),len=P.length;if(at<0&&P.length>40){at=T.indexOf(P.slice(0,40));len=40;}if(at>=0)r.push({s:at,e:at+len,n});}));
  r.sort((a,b)=>a.s-b.s||b.e-a.e);const out=[];r.forEach(x=>{const last=out[out.length-1];if(last&&x.s<last.e){last.e=Math.max(last.e,x.e);if(!last.ns.includes(x.n))last.ns.push(x.n);}else out.push({s:x.s,e:x.e,ns:[x.n]});});return out;}
function markText(text,items){const rs=findRanges(text,items);let h='',p=0;rs.forEach(x=>{h+=esc(text.slice(p,x.s))+'<mark class="ev" data-q="'+x.ns.join(' ')+'">'+esc(text.slice(x.s,x.e))+'</mark>';p=x.e;});return h+esc(text.slice(p));}
const paras=html=>html.split(/\n{2,}/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('');

/* ================= TESTS ================= */
function testsHome(){setNav('tests');
  const card=t=>{const mods=['listening','reading','writing','speaking'].filter(m=>t.modules[m]);
    return '<div class="card"><h2>'+esc(t.title||t.id)+'</h2>'+mods.map(m=>{const k={listening:'L',reading:'R',writing:'W',speaking:'S'}[m];const a=scored().filter(x=>x.m===k&&x.test===t.id);const last=a[a.length-1];
      return '<div class="row" style="justify-content:space-between;border-top:1px solid #eee;padding:8px 0"><span><b>'+MOD[k]+'</b> <span class="muted">'+({L:'6 parts · 38 questions · about 47 min',R:'4 parts · 38 questions · 60 min',W:'2 tasks · 53 min',S:'8 tasks · about 15 min'}[k])+'</span>'+(last?' <span class="pill '+(k==='R'||k==='L'?((last.score/last.total*38)>=(k==='R'?31:33)?'ok':'no'):((last.level||0)>=9?'ok':'no'))+'">Last: '+(last.level?'Level '+last.level:last.score+'/'+last.total)+'</span>':'')+'</span><button class="btn'+(last?'2':'')+'" data-tm="'+m+'" data-tid="'+t.id+'">'+(last?'Retake':'Start')+'</button></div>';}).join('')+'</div>';};
  main.innerHTML='<div class="wrap"><div class="hero"><h1>Tests</h1><p style="margin:0">Unseen tests under exam conditions. <b>Only these count toward your dashboard scores.</b> Each module runs in the official order and timing; the review afterwards shows the proof highlighted for every question.</p></div><div class="les">'+TESTS.map(card).join('')+'</div></div>';
  main.querySelectorAll('[data-tm]').forEach(b=>b.addEventListener('click',()=>{const t=CELPIP_DATA.get(b.dataset.tid);const m=b.dataset.tm;
    if(m==='reading')trStart(t);else if(m==='listening')lStart(toLT(t.modules.listening,t.id,t.title),'test');else if(m==='writing')wStart(toW(t,0,'test'),()=>testsHome(),t.modules.writing.tasks.length>1?toW(t,1,'test'):null);else sList(null,t.modules.speaking.tasks.map((s,i)=>toS(t,i)),t);}));}

/* ---------- Test: reading (repo format) ---------- */
function partItems(P){const items=[];const q=(arr,kind)=>(arr||[]).forEach(x=>items.push(Object.assign({kind},x)));
  if(P.part===1){q(P.questions,'q');q(P.cloze.questions,'c');}else if(P.part===2){q(P.cloze.questions,'c');q(P.questions,'q');}else if(P.part===3)q(P.questions,'s');else{q(P.questions,'q');q(P.cloze.questions,'c');}
  items.forEach((x,i)=>x.n=i+1);return items;}
function trLeft(P,review){const items=review?partItems(P).map(x=>({n:x.n,ev:x.evidence})):[];
  const mk=t=>review?markText(t,items):esc(t);
  if(P.part===2){const d=P.diagram;const cell=c=>{c=String(c);const hit=review&&items.filter(x=>cleanEv(x.ev).some(p=>nz(p)===nz(c)||(p.length>=6&&c.includes(p))||(c.length>=6&&p.includes(c)))).map(x=>x.n);return '<td'+(hit&&hit.length?' class="ev" data-q="'+hit.join(' ')+'"':'')+'>'+esc(c)+'</td>';};
    return '<div class="ins">'+I+'<span>Read the following diagram.</span></div><div class="lt"><h3 class="atitle">'+esc(d.title)+'</h3><div style="overflow-x:auto"><table class="tbl dgt"><thead><tr>'+d.columns.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+d.rows.map(r=>'<tr>'+r.map(cell).join('')+'</tr>').join('')+'</tbody></table></div>'+(d.notes||[]).map(n=>'<p class="note">'+mk(n)+'</p>').join('')+(review?'<div class="mail">'+paras(mk(P.cloze.text).replace(/\{\{(\d+)\}\}/g,'<span class="blk">$1</span>'))+'</div>':'')+'</div>';}
  if(P.part===3){return '<div class="ins">'+I+'<span>Read the following passage.</span></div><div class="lt"><h3 class="atitle">'+esc(P.passage.title)+'</h3>'+Object.entries(P.passage.paragraphs).map(([k,v])=>'<p class="para"><b class="pl">'+k+'.</b> '+mk(v)+'</p>').join('')+'</div>';}
  return '<div class="ins">'+I+'<span>'+(P.part===1?'Read the following message.':'Read the following article.')+'</span></div><div class="lt"><h3 class="atitle">'+esc(P.passage.title)+'</h3>'+paras(mk(P.passage.text))+(review&&P.cloze?'<h3 class="atitle" style="margin-top:16px">'+(P.part===1?'The response':'The visitor comment')+' (blanks numbered)</h3><div class="mail">'+paras(mk(P.cloze.text.replace(/\{\{(\d+)\}\}/g,'[$1]')).replace(/\[(\d+)\]/g,(m,k)=>'<span class="blk">'+(P.part===1?+k+6:+k+5)+'</span>'))+'</div>':'')+'</div>';}
function trRight(P){const items=partItems(P);const sel=(x,lab)=>'<select class="d" id="s'+(x.n-1)+'" aria-label="'+lab+'">'+opts(x.kind==='s'?['A','B','C','D','E']:x.options)+'</select>';
  const qBlock=list=>'<div class="well">'+list.map(x=>'<div class="q"><label for="s'+(x.n-1)+'">'+x.n+'. '+esc(x.prompt)+'</label> '+sel(x,'Question '+x.n)+'</div>').join('')+'</div>';
  const cz=(c,list)=>{let k=0;return '<div class="well reply">'+paras(esc(c.text).replace(/\{\{(\d+)\}\}/g,()=>{const x=list[k++];return '<b>'+x.n+'.</b>'+sel(x,'Blank '+x.n);}))+'</div>';};
  const qs=items.filter(x=>x.kind==='q'),cl=items.filter(x=>x.kind==='c');
  if(P.part===1)return '<div class="ins">'+I+'<span>'+INS_P1A+'</span></div>'+qBlock(qs)+'<div class="ins">'+I+'<span>'+INS_P1B+'</span></div>'+cz(P.cloze,cl);
  if(P.part===2)return '<div class="ins">'+I+'<span>'+esc(P.cloze.intro)+'</span></div>'+cz(P.cloze,cl)+'<div class="ins">'+I+'<span>Using the drop-down menu (&#9662;), choose the <em>best</em> option according to the information given in the diagram and the message.</span></div>'+qBlock(qs);
  if(P.part===3)return '<div class="ins">'+I+'<span>Decide which paragraph, A to D, has the information given in each statement below. Select E if the information is not given in any of the paragraphs.</span></div><div class="well">'+items.map(x=>'<div class="q pq">'+sel(x,'Statement '+x.n)+'<label for="s'+(x.n-1)+'">'+x.n+'. '+esc(x.prompt)+'</label></div>').join('')+'</div>';
  return '<div class="ins">'+I+'<span>Using the drop-down menu (&#9662;), choose the <em>best</em> option according to the information given in the article.</span></div>'+qBlock(qs)+'<div class="ins">'+I+'<span>'+esc(P.cloze.intro)+'</span></div>'+cz(P.cloze,cl);}
let TR=null;
function trStart(t){TR={t,R:t.modules.reading,pi:0,ans:{},st:Date.now()};trPart();}
function trPart(){setNav('tests');const P=TR.R.parts[TR.pi];let left=P.timeMin*60,warned=false;
  main.innerHTML=examBox(esc(TR.t.title)+' - Reading Part '+P.part+': '+esc(P.title),'<div class="panes"><div class="pg">'+trLeft(P)+'</div><div class="pb" id="pb">'+trRight(P)+'<p class="warn" id="warn"></p></div></div>',true);
  const tm=document.getElementById('tm');const tick=()=>{tm.textContent=left<=60?'less than 1 minute':Math.ceil(left/60)+' minutes';};tick();
  const done=()=>{clearInterval(iv);const items=partItems(P);TR.ans[P.part]=items.map(x=>{const s=document.getElementById('s'+(x.n-1));return s&&s.value!==''?+s.value:null;});
    if(TR.pi+1<TR.R.parts.length){TR.pi++;trPart();}else trFinish(0);};
  iv=setInterval(()=>{left--;tick();if(left<=0)done();},1000);
  main.querySelectorAll('select.d').forEach(s=>s.addEventListener('change',()=>{document.getElementById('warn').textContent='';warned=false;}));
  document.getElementById('nx').addEventListener('click',()=>{const empty=[...main.querySelectorAll('select.d')].filter(s=>s.value==='').length;if(empty&&!warned){warned=true;document.getElementById('warn').textContent=empty+' not answered. You cannot come back to this part. Press NEXT again to continue.';const pb=document.getElementById('pb');pb.scrollTop=pb.scrollHeight;return;}done();});}
function trFinish(){const parts=TR.R.parts.map(P=>{const items=partItems(P);const a=TR.ans[P.part]||[];let sc=0;const wrong=[];items.forEach((x,i)=>{if(a[i]===x.answer)sc++;else wrong.push(x.n);});return {part:P.part,score:sc,total:items.length,wrong};});
  const sc=parts.reduce((s,p)=>s+p.score,0),tot=parts.reduce((s,p)=>s+p.total,0);
  saveAttempt({m:'R',src:'test',full:true,test:TR.t.id,name:(TR.t.title||TR.t.id)+' · Reading',score:sc,total:tot,parts,secs:Math.round((Date.now()-TR.st)/1000)});
  TR.parts=parts;trReview(1);}
function trReview(pn){setNav('tests');const P=TR.R.parts[pn-1],items=partItems(P),a=TR.ans[pn]||[];const sc=TR.parts.reduce((s,p)=>s+p.score,0),tot=TR.parts.reduce((s,p)=>s+p.total,0);
  const tabs='<div class="tabs">'+TR.R.parts.map(x=>{const r=TR.parts[x.part-1];return '<button class="tab" aria-selected="'+(x.part===pn)+'" data-rp="'+x.part+'">Part '+x.part+' · '+r.score+'/'+r.total+'</button>';}).join('')+'</div>';
  const rows=items.map((x,i)=>{const v=a[i];const ok=v===x.answer;const o=x.kind==='s'?['A','B','C','D','E (not given)']:x.options;
    return '<div class="rv '+(ok?'ok':'no')+'"><h4>'+x.n+'. '+(ok?'Correct':(v==null?'Not answered':'Incorrect'))+'</h4><p class="qq">'+esc(x.kind==='c'?x.prompt+' (in the '+(P.part===2?'email':P.part===4?'comment':'reply')+')':x.prompt)+'</p><p>Options: '+o.map((z,k)=>k===x.answer?'<u>'+esc(z)+'</u>':esc(z)).join(' / ')+'</p>'+(ok?'':(v!=null?'<p>You chose: '+esc(o[v])+'</p>':'')+'<p><b>Answer: '+esc(o[x.answer])+'</b></p>')+'<p>Why it is right: '+esc(x.explanation)+'</p><p>Proof: <i>'+esc(x.evidence)+'</i></p><p>How to find it faster: '+esc(x.tip)+'</p><p><button class="btn2" data-show="'+x.n+'" style="min-height:28px;padding:1px 8px">Show proof in the text</button></p></div>';}).join('');
  main.innerHTML=examBox(esc(TR.t.title)+' - Reading review','<div class="panes"><div class="pg" id="rl">'+trLeft(P,true)+'</div><div class="pb"><div class="well"><p class="score">'+sc+' / '+tot+'</p><p>Estimated Reading level: <b>'+rLevel(sc)+'</b> (Level 9 needs about 31)</p><p class="row"><button class="btn2" id="tb">Back to Tests</button><button class="btn2" id="db">Dashboard</button></p></div>'+tabs+rows+'</div></div>');
  main.querySelectorAll('[data-rp]').forEach(b=>b.addEventListener('click',()=>trReview(+b.dataset.rp)));
  main.querySelectorAll('[data-show]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.show;main.querySelectorAll('#rl .ev').forEach(e=>e.classList.toggle('on',e.dataset.q.split(' ').includes(n)));const f=main.querySelector('#rl .ev.on');if(f)f.scrollIntoView({block:'center',behavior:'smooth'});else b.textContent='Proof is quoted above';}));
  document.getElementById('ex').addEventListener('click',testsHome);document.getElementById('tb').addEventListener('click',testsHome);document.getElementById('db').addEventListener('click',dash);}

/* ================= LISTENING (one engine for Learn and Tests) ================= */
function toLT(Lm,id,title){return {id,name:title||id,parts:Lm.parts.map(P=>{const vm={},fv=['airy','glassy'],mv=['rounded','buttery'];let fi=0,mi=0;const vo=l=>vm[l.speaker]||(vm[l.speaker]=l.gender==='f'?fv[fi++%2]:mv[mi++%2]);return {n:P.part,mode:P.part<=3?'one':'all',intro:P.sections[0].intro,segs:P.sections.map(S=>({intro:S.intro,lines:S.script.map(l=>({sp:l.speaker,voice:vo(l),text:l.text})),qs:S.questions.map(q=>({t:q.prompt,o:q.options,c:q.answer,why:q.explanation,trap:q.tip,ev:q.evidence}))}))};})};}
const LEARN_LT=LT.map(t=>({id:t.id,name:t.name,topic:t.topic,parts:t.parts.map(P=>({n:P.n,mode:P.mode,intro:P.intro,segs:P.segs.map(S=>({lines:S.lines.map(l=>({sp:l[0],voice:t.voices[l[0]]||'buttery',text:l[1],e:l[2]||''})),qs:S.qs}))}))}));
function lLearnHome(lb){const t=LEARN_LT[0];
  lb.innerHTML='<h2 style="font-size:17px;margin:0 0 6px">Listening practice · '+t.name+'</h2><p style="margin:0 0 10px">'+t.topic+'</p><div class="strat"><b>Exam rules:</b> the audio plays <b>once</b>. Parts 1–3: one question at a time (about 30 s each). Parts 4–6: all questions on one screen. Take notes on paper.</div><div class="tests">'+t.parts.map(P=>{const n=P.segs.reduce((s,g)=>s+g.qs.length,0);return '<div class="tb"><b>Part '+P.n+': '+LPNAMES[P.n]+'</b>'+n+' questions<p class="muted" style="display:block;margin:6px 0 0">'+LSTRAT[P.n]+'</p><p><button class="btn" data-lp="'+P.n+'">Practise Part '+P.n+'</button></p></div>';}).join('')+'</div>';
  lb.querySelectorAll('[data-lp]').forEach(b=>b.addEventListener('click',()=>lStart(t,'learn',[+b.dataset.lp])));}
let L=null;
function lStart(t,src,list){L={t,src,list:list||t.parts.map(P=>P.n),pi:0,ans:{},st:Date.now(),done:[]};lIntro();}
const lPart=()=>L.t.parts.find(P=>P.n===L.list[L.pi]);
function qBase(P){let n=0;for(const Q of L.t.parts){if(Q.n===P.n)break;n+=Q.segs.reduce((s,g)=>s+g.qs.length,0);}return n;}
function lExit(){if(tts)try{tts.stop();}catch(e){}if(L.src==='test')testsHome();else{learn('L');}}
function lBox(body){setNav(L.src==='test'?'tests':'learn');main.innerHTML=examBox(esc(L.t.name)+' - Listening Part '+lPart().n+': '+LPNAMES[lPart().n]+(L.src==='learn'?' (practice)':''),'<div class="one">'+body+'</div>');document.getElementById('ex').addEventListener('click',lExit);}
function lIntro(){const P=lPart();L.si=0;
  lBox('<div class="ins">'+I+'<span>'+esc(P.intro)+' You will hear it only once.</span></div><div class="strat"><b>Get ready:</b> '+LSTRAT[P.n]+'</div>'+(tts?'':'<p class="pill amb">Your browser can\'t play speech, so the conversation will be shown line by line instead.</p>')+'<p><button class="btn" id="play">Start the audio</button></p>');
  document.getElementById('play').addEventListener('click',lPlay);}
function lPlay(){const P=lPart(),seg=P.segs[L.si];const speakers=[...new Set(seg.lines.map(l=>l.sp))];
  lBox('<div class="player playing"><div class="ins" style="justify-content:center">'+I+'<span>Listen'+(P.segs.length>1?' to section '+(L.si+1)+' of '+P.segs.length:'')+'.</span></div>'+(speakers.length>1?'<div class="spk">'+speakers.map(s=>'<div data-sp="'+esc(s)+'"><i></i>'+esc(s)+'</div>').join('')+'</div>':'')+'<div class="wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><p id="prog" class="muted"></p><div id="fallback" style="max-width:640px;font-size:17px;color:#222"></div></div>');
  const done=()=>{if(P.mode==='one')lQ(0);else lAll();};
  const mark=i=>{const l=seg.lines[i];main.querySelectorAll('[data-sp]').forEach(d=>d.classList.toggle('on',l&&d.dataset.sp===l.sp));const pr=document.getElementById('prog');if(pr)pr.textContent='Line '+(i+1)+' of '+seg.lines.length;};
  if(tts){let off=null;try{off=tts.onLine(({id,line})=>mark(id!=null?+id:line));}catch(e){}
    tts.speak(seg.lines.map((l,i)=>({text:l.text,voice:l.voice,id:String(i)})),{language:'en'}).then(()=>{if(typeof off==='function')off();if(document.getElementById('fallback'))done();}).catch(()=>{if(typeof off==='function')off();if(document.getElementById('fallback'))lFallback(seg,done);});}
  else lFallback(seg,done);}
function lFallback(seg,done){const fb=document.getElementById('fallback');if(!fb)return done();let i=0;
  const step=()=>{if(!document.getElementById('fallback'))return;if(i>=seg.lines.length){fb.textContent='';return done();}const l=seg.lines[i];fb.innerHTML='<b>'+esc(l.sp)+':</b> '+esc(l.text);main.querySelectorAll('[data-sp]').forEach(d=>d.classList.toggle('on',d.dataset.sp===l.sp));
    i++;setTimeout(step,Math.max(2500,l.text.split(/\s+/).length*380));};step();}
function qTimer(secs,onEnd){let left=secs;const el=document.getElementById('qt');const tk=()=>{if(el)el.textContent=left+' s';};tk();clearInterval(iv);iv=setInterval(()=>{left--;tk();if(left<=0){clearInterval(iv);onEnd();}},1000);}
function lQ(qi){const P=lPart(),seg=P.segs[L.si],q=seg.qs[qi];const n=qBase(P)+P.segs.slice(0,L.si).reduce((s,g)=>s+g.qs.length,0)+qi+1;
  lBox('<div class="ins">'+I+'<span>Choose the best answer to the question.</span></div><p class="row" style="justify-content:space-between"><b style="font-size:16px;color:#222">Question '+n+'</b><span>Time: <span class="qtime" id="qt"></span></span></p><p style="font-size:16px;color:#222">'+esc(q.t)+'</p>'+q.o.map((o,k)=>'<label class="opt"><input type="radio" name="lq" value="'+k+'"><span>'+esc(o)+'</span></label>').join('')+'<p class="row" style="justify-content:flex-end"><button class="btn" id="lnx">NEXT</button></p>');
  if(tts)tts.speak(q.t,{language:'en'}).catch(()=>{});
  const next=()=>{clearInterval(iv);if(tts)try{tts.stop();}catch(e){}const r=main.querySelector('input[name=lq]:checked');L.ans[n]=r?+r.value:null;
    if(qi+1<seg.qs.length)lQ(qi+1);else if(L.si+1<P.segs.length){L.si++;lPlay();}else lNextPart();};
  document.getElementById('lnx').addEventListener('click',next);qTimer(30,next);}
function lAll(){const P=lPart(),seg=P.segs[0],base=qBase(P);
  lBox('<div class="ins">'+I+'<span>Answer all the questions. You can answer them in any order.</span></div><p class="row" style="justify-content:flex-end">Time: <span class="qtime" id="qt"></span></p>'+seg.qs.map((q,i)=>'<div class="well" style="padding-bottom:10px"><p style="margin:0 0 8px;color:#222"><b>'+(base+i+1)+'.</b> '+esc(q.t)+'</p>'+q.o.map((o,k)=>'<label class="opt"><input type="radio" name="la'+i+'" value="'+k+'"><span>'+esc(o)+'</span></label>').join('')+'</div>').join('')+'<p class="row" style="justify-content:flex-end"><button class="btn" id="lnx">NEXT</button></p>');
  const next=()=>{clearInterval(iv);seg.qs.forEach((q,i)=>{const r=main.querySelector('input[name=la'+i+']:checked');L.ans[base+i+1]=r?+r.value:null;});lNextPart();};
  document.getElementById('lnx').addEventListener('click',next);qTimer(seg.qs.length*30+30,next);}
function partScore(P){const base=qBase(P);let n=base,sc=0,tot=0;const wrong=[];P.segs.forEach(g=>g.qs.forEach(q=>{n++;tot++;if(L.ans[n]===q.c)sc++;else wrong.push(n);}));return {part:P.n,score:sc,total:tot,wrong};}
function lNextPart(){L.done.push(partScore(lPart()));if(L.pi+1<L.list.length){L.pi++;lIntro();}else{
  const sc=L.done.reduce((s,p)=>s+p.score,0),tot=L.done.reduce((s,p)=>s+p.total,0);
  saveAttempt({m:'L',src:L.src,test:L.t.id,full:L.list.length===6,name:(L.src==='learn'?'Practice ':'')+L.t.name+' · Listening'+(L.list.length<6?' P'+L.list.join(','):''),score:sc,total:tot,parts:L.done,secs:Math.round((Date.now()-L.st)/1000)});
  lResults(L.list[0]);}}
function lResults(pn){setNav(L.src==='test'?'tests':'learn');const P=L.t.parts.find(x=>x.n===pn),base=qBase(P);const sc=L.done.reduce((s,p)=>s+p.score,0),tot=L.done.reduce((s,p)=>s+p.total,0);
  const tabs=L.list.length>1?'<div class="tabs">'+L.done.map(d=>'<button class="tab" aria-selected="'+(d.part===pn)+'" data-rp="'+d.part+'">Part '+d.part+' · '+d.score+'/'+d.total+'</button>').join('')+'</div>':'';
  let num=base;const qs=[];P.segs.forEach((g,si)=>g.qs.forEach(q=>{num++;qs.push([num,q,si]);}));
  const lines=[];P.segs.forEach((g,si)=>{if(P.segs.length>1)lines.push({sp:'',text:'Section '+(si+1),sec:true});g.lines.forEach(l=>lines.push(Object.assign({si},l)));});
  const tagFor=l=>{if(l.sec)return '';const ns=[];if(l.e)l.e.split(' ').forEach(x=>{if(x)ns.push(x);});qs.forEach(([n,q,si])=>{if(q.ev&&si===l.si&&cleanEv(q.ev).filter(p=>p.length>=8).some(p=>nz(l.text).includes(nz(p))||(p.length>40&&nz(l.text).includes(nz(p).slice(0,40)))))ns.push(String(n));});return [...new Set(ns)].join(' ');};
  const tx='<div class="tx">'+lines.map((l,i)=>l.sec?'<p><i>— '+esc(l.text)+' —</i></p>':'<p data-e="'+tagFor(l)+'"><b>'+esc(l.sp)+':</b> '+esc(l.text)+(tts?'<button class="say" data-say="'+i+'" aria-label="Play this line">▶</button>':'')+'</p>').join('')+'</div>';
  const rows=qs.map(([n,q])=>{const v=L.ans[n];const ok=v===q.c;return '<div class="rv '+(ok?'ok':'no')+'"><h4>'+n+'. '+(ok?'Correct':(v==null?'Not answered':'Incorrect'))+'</h4><p class="qq">'+esc(q.t)+'</p>'+(ok?'':(v!=null?'<p>You chose: '+esc(q.o[v])+'</p>':''))+'<p><b>Answer: '+esc(q.o[q.c])+'</b></p><p>Why it is right: '+q.why+'</p>'+(q.ev?'<p>Proof: <i>'+esc(q.ev)+'</i></p>':'')+(ok&&!q.ev?'':'<p>'+(q.ev?'How to catch it: ':'Trap: ')+q.trap+'</p>')+'<p><button class="btn2" data-show="'+n+'" style="min-height:28px;padding:1px 8px">Show proof in transcript</button></p></div>';}).join('');
  const full=L.list.length===6;
  main.innerHTML=examBox(esc(L.t.name)+' - Listening review','<div class="panes"><div class="pg"><div class="ins">'+I+'<span>Transcript of Part '+pn+'. Highlighted lines = proof.</span></div>'+tx+'</div><div class="pb"><div class="well"><p class="score">'+sc+' / '+tot+'</p><p>'+(full?'Estimated Listening level: <b>'+lLevel(sc)+'</b> (Level 9 needs about 33)':'Practice of part '+L.list.join(', '))+(L.src==='learn'?' · practice only, not counted':'')+'</p><p class="row"><button class="btn2" id="lb">Back</button><button class="btn2" id="db">Dashboard</button></p></div>'+tabs+rows+'</div></div>');
  main.querySelectorAll('.tx [data-e]').forEach(p=>{if(p.dataset.e)p.classList.add('hl');});
  main.querySelectorAll('[data-rp]').forEach(b=>b.addEventListener('click',()=>lResults(+b.dataset.rp)));
  main.querySelectorAll('[data-show]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.show;main.querySelectorAll('.tx p').forEach(p=>p.classList.toggle('on',(p.dataset.e||'').split(' ').includes(n)));const f=main.querySelector('.tx p.on');if(f)f.scrollIntoView({block:'center',behavior:'smooth'});}));
  main.querySelectorAll('[data-say]').forEach(b=>b.addEventListener('click',()=>{const l=lines[+b.dataset.say];tts.speak(l.text,{voice:l.voice,language:'en'}).catch(()=>{});}));
  document.getElementById('ex').addEventListener('click',lExit);document.getElementById('lb').addEventListener('click',lExit);document.getElementById('db').addEventListener('click',dash);}

/* ================= AI rating and offline fallback ================= */
const STD={W:`Content/Coherence (number and quality of ideas, organization, examples and supporting details); Vocabulary (range, precision, natural word choice, not copying phrases from the prompt); Readability (paragraphing, connectors and transitions, grammar and sentence structure, spelling and punctuation); Task Fulfillment (relevance, completeness of every required point, tone suited to the reader, word count of 150–200 words)`,
S:`Content/Coherence (number and quality of ideas, organization, examples and supporting details); Vocabulary (range and precision, idioms used naturally); Listenability (judge only from the transcript: grammar control, sentence variety, fluency signs such as false starts and fillers; you cannot hear pronunciation, so do not guess it); Task Fulfillment (relevance, completeness, tone suited to the listener, enough speech for the time)`};
function ratePrompt(m,taskText,resp,extra){const dims=m==='W'?['Content/Coherence','Vocabulary','Readability','Task Fulfillment']:['Content/Coherence','Vocabulary','Listenability','Task Fulfillment'];
  return `You are an experienced, strict CELPIP-General ${m==='W'?'Writing':'Speaking'} rater. Rate the response using the official CELPIP performance standards: ${STD[m]}.
CELPIP levels run from 1 to 12, and Level 9 equals CLB 9. Rate like a real rater. Do not inflate.
${m==='S'?'The response is a speech-recognition transcript: ignore obvious recognition errors, but do count grammar and word-choice problems.\n':''}
TASK:
${taskText}

RESPONSE${extra?' ('+extra+')':''}:
"""${resp}"""

Return ONLY a JSON object with this shape:
{"level": number, "dims": [${dims.map(d=>`{"name":"${d}","level":number,"comment":"one or two sentences"}`).join(',')}],
"strengths": ["2 or 3 short points"],
"fixes": [{"original":"text copied EXACTLY from the response","better":"the corrected or stronger version","why":"short reason"}],
"missing": ["each required point that was not addressed; empty if none"],
"tips": ["3 specific actions to reach Level 9 or higher on this task type"],
"model": "a Level 11 model ${m==='W'?'response to the same task, 170–190 words, paragraphs separated by a blank line':'spoken answer to the same task, natural spoken style'}"}
Give up to 8 fixes, most important first. Each "original" must appear exactly in the response.`;}
function marked(text,fixes){const r=[];(fixes||[]).forEach((f,i)=>{if(!f||!f.original)return;const at=text.indexOf(f.original);if(at<0)return;if(r.some(x=>at<x.e&&at+f.original.length>x.s))return;r.push({s:at,e:at+f.original.length,i:i+1});});
  r.sort((a,b)=>a.s-b.s);let h='',p=0;r.forEach(x=>{h+=esc(text.slice(p,x.s))+'<mark class="fx">'+esc(text.slice(x.s,x.e))+'<sup>'+x.i+'</sup></mark>';p=x.e;});return h+esc(text.slice(p));}
function feedbackHTML(m,res,text,task){const lv=Number(res.level)||0,tg=settings.target[m];
  return '<div class="card" style="margin:0 0 12px"><div class="row" style="gap:20px"><div><div class="big">'+esc(lv)+'</div><div class="muted">estimated level</div></div><div style="flex:1;min-width:220px">'+(lv>=tg?'<span class="pill ok">At or above your target ('+tg+')</span>':'<span class="pill no">Below your target ('+tg+')</span>')+'<p class="muted" style="margin:6px 0 0">AI estimate based on the official CELPIP rating areas. Real raters may differ by about one level.</p></div></div>'
   +'<div class="dims">'+(res.dims||[]).map(d=>'<div class="dim"><span class="muted">'+esc(d.name)+'</span><b>'+esc(d.level)+'</b><span style="font-size:13px">'+esc(d.comment)+'</span></div>').join('')+'</div></div>'
   +(res.missing&&res.missing.length?'<div class="card" style="margin:0 0 12px;border-color:var(--no)"><h2 style="color:var(--no)">Missing from your answer</h2><ul style="margin:0">'+res.missing.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'')
   +'<div class="card" style="margin:0 0 12px"><h2>Your answer, with corrections marked</h2><div class="marked">'+marked(text,res.fixes)+'</div><h2 style="margin-top:14px">Corrections</h2>'+((res.fixes||[]).map((f,i)=>'<div class="fix"><b>'+(i+1)+'.</b> <s>'+esc(f.original)+'</s> → <span class="b">'+esc(f.better)+'</span><br><span class="muted">'+esc(f.why)+'</span></div>').join('')||'<p class="muted">No corrections.</p>')+'</div>'
   +'<div class="card" style="margin:0 0 12px"><h2>What you did well</h2><ul style="margin:0">'+(res.strengths||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h2 style="margin-top:12px">To reach Level '+tg+'</h2><ul style="margin:0">'+(res.tips||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(task&&task.keyPoints?'<h2 style="margin-top:12px">What high scorers do on this task</h2><ul class="kp">'+task.keyPoints.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</div>'
   +'<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Model answer</h2>'+(tts?'<button class="btn2" id="hear">▶ Listen to the model answer</button>':'')+'</div><div class="model" style="margin-top:8px">'+esc(res.model||(task&&task.sample)||'')+'</div></div>';}
function offlineHTML(m,text,task,prompt,stats){
  return '<div class="card" style="margin:0 0 12px"><h2>Your answer</h2>'+(stats?'<p class="muted">'+stats+'</p>':'')+'<div class="marked">'+esc(text)+'</div></div>'
   +'<div class="card" style="margin:0 0 12px"><h2>Get detailed feedback</h2><p style="margin:0 0 8px">Automatic rating works when this page is opened inside Claude. Here, copy the rating prompt and paste it into a chat with Claude: it rates your answer on the four CELPIP areas and marks every correction.</p><p class="row"><button class="btn" id="cp">Copy rating prompt</button><span class="muted" id="cpm"></span></p><p class="muted" style="margin:10px 0 4px">Then record your level here so the dashboard can track it:</p><p class="row"><label>Level <select id="selflv"><option value="">–</option>'+[4,5,6,7,8,9,10,11,12].map(x=>'<option>'+x+'</option>').join('')+'</select></label><button class="btn2" id="savelv">Save level</button><span class="muted" id="savm"></span></p></div>'
   +'<div class="card" style="margin:0 0 12px"><h2>Check yourself</h2><ul class="kp">'+((task&&task.keyPoints)||(m==='W'?['Every bullet point answered, in order, with specific details.','150–200 words.','Greeting and sign-off suit the reader.','One paragraph per idea, with transitions.','No phrases copied from the prompt.']:['Clear opening sentence.','2–3 points, each with an example.','Transitions and a closing sentence.','Spoke until the end of the time.'])).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'
   +((task&&task.sample)?'<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Model answer</h2>'+(tts?'<button class="btn2" id="hear">▶ Listen to the model answer</button>':'')+'</div><div class="model" style="margin-top:8px">'+esc(task.sample)+'</div></div>':'');}
function wireOffline(m,prompt,task,extra){const cp=document.getElementById('cp');if(cp)cp.addEventListener('click',()=>{const done=()=>{document.getElementById('cpm').textContent='Copied. Paste it into Claude.';};
    if(navigator.clipboard)navigator.clipboard.writeText(prompt).then(done).catch(()=>{const ta=document.createElement('textarea');ta.value=prompt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}ta.remove();});});
  const sv=document.getElementById('savelv');if(sv)sv.addEventListener('click',()=>{const v=+document.getElementById('selflv').value;if(!v)return;saveAttempt(Object.assign({level:v,self:true},extra));document.getElementById('savm').textContent='Saved.';sv.disabled=true;});
  const h=document.getElementById('hear');if(h&&task&&task.sample)h.addEventListener('click',()=>tts.speak(task.sample,{language:'en'}).catch(()=>{}));}

/* ================= WRITING ================= */
function toW(t,i,src){const x=t.modules.writing.tasks[i];return {id:t.id+'w'+x.task,src,testTitle:t.title,task:x.task,time:x.timeMin,title:x.task===1?'Writing an Email':'Responding to Survey Questions',prompt:x.prompt,points:x.bullets,options:x.optionA?['Option A: '+x.optionA,'Option B: '+x.optionB]:null,keyPoints:x.keyPoints,sample:x.sample};}
function wList(lb,list){lb.innerHTML='<div class="strat"><b>Task 1, email (27 min):</b> '+LESSONS.find(l=>l.id==='w1').b+'<br><b>Task 2, survey (26 min):</b> '+LESSONS.find(l=>l.id==='w2').b+'</div>'+[1,2].map(k=>'<h2 style="font-size:16px;margin:14px 0 8px">Task '+k+'</h2><div class="tests">'+list.filter(w=>w.task===k).map(w=>{const a=attempts.filter(x=>x.m==='W'&&x.test===w.id);return '<div class="tb"><b>'+esc(w.title)+'</b>'+w.time+' min'+(w.to?' · '+w.to:'')+'<br>'+(a.length&&a[a.length-1].level?'<span class="pill">Last: Level '+a[a.length-1].level+'</span>':'<span class="pill">Not tried yet</span>')+'<p><button class="btn" data-w="'+w.id+'">Practise</button></p></div>';}).join('')+'</div>').join('');
  lb.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>wStart(list.find(w=>w.id===b.dataset.w),()=>learn('W'))));}
function wTaskText(w){return w.task===1?'Task 1, writing an email. '+w.prompt+' Write an email of about 150–200 words in which you: '+(w.points||[]).join(' '):'Task 2, responding to survey questions. '+w.prompt+' Choose ONE option and explain the reasons for your choice in about 150–200 words. '+(w.options||[]).join(' ');}
function wStart(w,back,nextTask){setNav(w.src==='test'?'tests':'learn');let left=w.time*60;
  const promptHTML='<div class="ins">'+I+'<span>Read the following information.</span></div><p style="color:#222;font-size:15px">'+esc(w.prompt)+'</p>'+(w.task===1?'<p style="color:#222">Write an email of about 150–200 words in which you do the following:</p><ul style="color:#222">'+(w.points||[]).map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':'<p style="color:#222">Choose the option that you prefer. Explain the reasons for your choice. Write about 150–200 words.</p>'+(w.options||[]).map((o,i)=>'<label class="opt"><input type="radio" name="wo" value="'+i+'"><span>'+esc(o)+'</span></label>').join(''));
  main.innerHTML=examBox((w.src==='test'?esc(w.testTitle)+' - ':'')+'Writing Task '+w.task+': '+(w.task===1?'Writing an Email':'Responding to Survey Questions')+(w.src==='learn'?' (practice)':''),'<div class="wbox"><div class="pg">'+promptHTML+'</div><div class="pb"><textarea class="ta" id="ta" spellcheck="false" aria-label="Your response" placeholder="Type your response here."></textarea><p class="row" style="justify-content:space-between">Word count: <span class="wc" id="wc">0</span><span class="muted">Spell check is off, as on the real test.</span></p><p class="warn" id="warn"></p></div></div>',true);
  const ta=document.getElementById('ta'),wc=document.getElementById('wc'),tm=document.getElementById('tm');
  const count=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n;wc.className='wc '+(n>=150&&n<=200?'ok':n>200?'no':'');return n;};ta.addEventListener('input',count);
  const tick=()=>{tm.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};tick();
  const submit=()=>{clearInterval(iv);const ch=main.querySelector('input[name=wo]:checked');wFinish(w,ta.value,count(),ch?w.options[+ch.value]:null,w.time*60-left,back,nextTask);};
  iv=setInterval(()=>{left--;tick();if(left<=0)submit();},1000);
  const nx=document.getElementById('nx');nx.textContent=nextTask?'NEXT':'SUBMIT';
  let warned=false;nx.addEventListener('click',()=>{const n=count();if(n<20){document.getElementById('warn').textContent='Write your response first.';return;}if(!warned&&(n<150||n>200)){warned=true;document.getElementById('warn').textContent='You have '+n+' words; the target is 150–200. Press again to submit anyway.';return;}submit();});ta.focus();}
let wQueue=[];
async function wFinish(w,text,words,choice,secs,back,nextTask){
  if(nextTask){wQueue.push([w,text,words,choice,secs]);wStart(nextTask,back,null);return;}
  const items=wQueue.concat([[w,text,words,choice,secs]]);wQueue=[];
  const shell=html=>{setNav(w.src==='test'?'tests':'learn');main.innerHTML='<div class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h1 style="font-size:18px;margin:0">Writing feedback</h1><span class="row"><button class="btn2" id="wb">Back</button></span></div><div id="wfb">'+html+'</div></div>';document.getElementById('wb').addEventListener('click',back);};
  shell(items.length>1?'<div class="tabs">'+items.map((x,i)=>'<button class="tab" aria-selected="'+(i===0)+'" data-wi="'+i+'">Task '+x[0].task+'</button>').join('')+'</div><div id="wone"></div>':'<div id="wone"></div>');
  const results=[];
  const show=async i=>{main.querySelectorAll('[data-wi]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.wi===i));const [W,tx,wd,ch,sc]=items[i];const box=document.getElementById('wone');
    if(!tx.trim()){box.innerHTML='<div class="card">No answer was written for this task.</div>';return;}
    const prompt=ratePrompt('W',wTaskText(W)+(ch?' The test taker chose: '+ch:''),tx,wd+' words');const extra={m:'W',src:W.src,test:W.id,name:(W.src==='test'?W.testTitle+' · ':'Practice · ')+'Writing T'+W.task,words:wd,secs:sc};
    if(!samp){box.innerHTML=offlineHTML('W',tx,W,prompt,wd+' words · '+Math.round(sc/60)+' min');wireOffline('W',prompt,W,extra);return;}
    if(results[i]){box.innerHTML=results[i];const h=document.getElementById('hear');if(h)h.addEventListener('click',()=>tts.speak(box.querySelector('.model').textContent,{language:'en'}).catch(()=>{}));return;}
    box.innerHTML='<div class="card"><h2>Rating your answer…</h2><p class="muted">About 20–40 seconds.</p></div>';
    try{const res=await samp.json(prompt,{modelTier:'default'});saveAttempt(Object.assign(extra,{level:Number(res.level)||0,dims:(res.dims||[]).map(d=>({name:d.name,level:Number(d.level)||0}))}));results[i]=feedbackHTML('W',res,tx,W);show(i);}
    catch(e){box.innerHTML=offlineHTML('W',tx,W,prompt,'Automatic rating failed'+(e&&e.code==='rate_limited'?' (too many requests; wait a minute)':'')+'.');wireOffline('W',prompt,W,extra);}};
  main.querySelectorAll('[data-wi]').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.wi)));
  if(samp&&items.length>1){for(let i=items.length-1;i>=0;i--)await show(i);}else show(0);}

/* ================= SPEAKING ================= */
function toS(t,i){const x=t.modules.speaking.tasks[i];return {id:t.id+'s'+x.task,src:'test',testTitle:t.title,task:x.task,name:x.title,prep:x.prepSec,speak:x.speakSec,choose:x.options?x.options.map(o=>o.title+': '+o.details.join('; ')):null,chooseSec:x.chooseSec,persuade:x.persuadePrompt,prompt:x.prompt,image:x.image,choices:x.choices,keyPoints:x.keyPoints,sample:x.sample};}
SP.forEach(s=>{if(s.scene)s.image=SCENE;if(s.unusual)s.image=UNUSUAL;if(s.choose&&s.other)s.persuade='Your family member prefers this option: '+s.other+' Persuade them that your choice is better.';if(s.task===6)s.choices=['Talk to your brother and explain why you can\'t help him move.','Talk to your manager and explain why you can\'t work on Saturday.'];});
function sList(lb,list,test){
  const html='<div class="strat"><b>How it works:</b> read the task, plan during the preparation time, then press <b>Start recording</b> and speak until the timer ends. '+(dict?'Your speech is turned into text for feedback.':'If your browser can\'t turn speech into text, type what you said.')+' Feedback is based on the transcript, so it can\'t judge pronunciation.</div><div class="tests">'+list.map(s=>{const a=attempts.filter(x=>x.m==='S'&&x.test===s.id&&(s.src!=='test'||(x.src==='test'&&x.ts>=(settings.resetAt||0))));return '<div class="tb"><b>Task '+s.task+': '+esc(s.name)+'</b>Prepare '+s.prep+' s · speak '+s.speak+' s<br>'+(a.length&&a[a.length-1].level?'<span class="pill">Last: Level '+a[a.length-1].level+'</span>':'<span class="pill">Not tried yet</span>')+'<p><button class="btn" data-s="'+s.id+'">'+(s.src==='test'?'Start':'Practise')+'</button></p></div>';}).join('')+'</div>';
  const back=test?()=>sList(null,list,test):()=>learn('S');
  if(lb)lb.innerHTML=html;else{setNav('tests');main.innerHTML='<div class="wrap"><div class="row" style="justify-content:space-between;margin:0 0 10px"><h1 style="font-size:18px;margin:0">'+esc(test.title)+' · Speaking</h1><button class="btn2" id="bk">Back to Tests</button></div>'+html+'</div>';document.getElementById('bk').addEventListener('click',testsHome);}
  (lb||main).querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>sStart(list.find(s=>s.id===b.dataset.s),back)));}
function sTaskHTML(s,stage){let h='<div class="ins">'+I+'<span>'+esc(s.prompt)+'</span></div>';
  if(s.image)h+='<div class="scene">'+s.image+'</div>';
  if(s.choose&&stage==='choose')h+=s.choose.map((o,i)=>'<label class="opt"><input type="radio" name="so" value="'+i+'"><span>'+esc(o)+'</span></label>').join('');
  if(s.choose&&stage!=='choose'){const other=s.choose.find(o=>o!==s._pick);h+='<p style="color:#222"><b>Your choice:</b> '+esc(s._pick||'')+'</p><p style="color:#222">'+esc(s.persuade||'')+'</p>'+(s.other?'':'<p style="color:#222"><b>The other option:</b> '+esc(other||'')+'</p>');}
  if(s.choices)h+=s.choices.map((c,i)=>'<label class="opt"><input type="radio" name="s6" value="'+i+'"><span>'+esc(c)+'</span></label>').join('');
  return h;}
function sStart(s,back){setNav(s.src==='test'?'tests':'learn');s._pick=null;s._back=back;
  if(s.choose){main.innerHTML=examBox('Speaking Task 5: Comparing and Persuading · choose','<div class="one">'+sTaskHTML(s,'choose')+'<p class="row" style="justify-content:space-between">Choose in: <span class="clock" id="ck"></span><button class="btn" id="go">Continue</button></p></div>');
    document.getElementById('ex').addEventListener('click',back);let left=s.chooseSec||60;const ck=document.getElementById('ck');const tk=()=>{ck.textContent=left+' s';};tk();
    const cont=()=>{clearInterval(iv);const r=main.querySelector('input[name=so]:checked');s._pick=s.choose[r?+r.value:0];sPrep(s);};
    iv=setInterval(()=>{left--;tk();if(left<=0)cont();},1000);document.getElementById('go').addEventListener('click',cont);return;}
  sPrep(s);}
function sPrep(s){main.innerHTML=examBox((s.src==='test'?esc(s.testTitle)+' - ':'')+'Speaking Task '+s.task+': '+esc(s.name),'<div class="wbox"><div class="pg">'+sTaskHTML(s,'speak')+'</div><div class="pb"><p>Preparation time</p><p class="clock" id="ck"></p><p class="muted">Plan: opening sentence → 2–3 points with examples → closing sentence.</p><textarea class="ta" id="notes" style="min-height:140px" placeholder="Your notes (optional, not rated)"></textarea><p class="row"><button class="btn" id="rec">Start recording now</button></p></div></div>');
  document.getElementById('ex').addEventListener('click',()=>{if(dict)try{dict.stop();}catch(e){}s._back();});
  let left=s.prep;const ck=document.getElementById('ck');const tk=()=>{ck.textContent=left+' s';};tk();
  iv=setInterval(()=>{left--;tk();if(left<=0){clearInterval(iv);ck.textContent='Time to speak: press Start recording';ck.style.fontSize='18px';ck.style.color='var(--no)';}},1000);
  document.getElementById('rec').addEventListener('click',()=>{clearInterval(iv);sSpeak(s);});}
function sSpeak(s){let finalText='';const r6=main.querySelector('input[name=s6]:checked');if(s.choices)s._pick=r6?s.choices[+r6.value]:s.choices[0];
  const pb=main.querySelector('.pb');pb.innerHTML='<p class="row" style="justify-content:space-between"><span class="rec"><i></i>'+(dict?'Recording':'Speak, then type')+'</span><span class="clock" id="ck"></span></p><p class="muted">'+(dict?'Your words appear below as you speak. Fix recognition mistakes afterwards if needed.':'Speech-to-text isn\'t available in this browser. Speak aloud, then type what you said.')+'</p><textarea class="ta" id="tr" style="min-height:220px" placeholder="Transcript"></textarea><p class="row"><button class="btn" id="stop">Stop and get feedback</button></p>';
  const tr=document.getElementById('tr');
  if(dict){try{dict.onPartial(({text})=>{tr.value=(finalText+' '+text).trim();});dict.onFinal(({text})=>{finalText=(finalText+' '+text).trim();tr.value=finalText;});dict.start().catch(()=>{});}catch(e){}}
  let left=s.speak;const ck=document.getElementById('ck');const tk=()=>{ck.textContent=left+' s';};tk();
  const end=async()=>{clearInterval(iv);if(dict){try{await dict.stop();}catch(e){}}sFinish(s,tr.value.trim(),s.speak-left);};
  iv=setInterval(()=>{left--;tk();if(left<=0)end();},1000);document.getElementById('stop').addEventListener('click',end);}
async function sFinish(s,text,secs){
  const wrapUp=html=>{main.innerHTML='<div class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h1 style="font-size:18px;margin:0">Task '+s.task+': '+esc(s.name)+' · feedback</h1><span class="row"><button class="btn2" id="sb">Back</button><button class="btn" id="sa">Try again</button></span></div>'+html+'</div>';document.getElementById('sb').addEventListener('click',s._back);document.getElementById('sa').addEventListener('click',()=>sStart(s,s._back));};
  if(!text){wrapUp('<div class="card"><p>No speech was captured. Try again and speak for the full time.</p></div>');return;}
  const words=(text.match(/\S+/g)||[]).length,wpm=Math.round(words/Math.max(secs,1)*60);
  const scap=s.image?strip(s.image.split('<p class="scap">')[1]||(s.image.match(/aria-label="([^"]+)"/)||[])[1]||''):'';
  const task='Speaking Task '+s.task+' ('+s.name+'), '+s.prep+' s preparation, '+s.speak+' s speaking. '+s.prompt+(scap?' Picture: '+scap:'')+(s.choose?' Options: '+s.choose.join(' / ')+'. The test taker chose: '+s._pick+'. '+(s.persuade||''):'')+(s.choices?' Chosen: '+s._pick:'');
  const prompt=ratePrompt('S',task,text,words+' words spoken in '+secs+' of '+s.speak+' seconds, about '+wpm+' words per minute');
  const extra={m:'S',src:s.src,test:s.id,name:(s.src==='test'?s.testTitle+' · ':'Practice · ')+'Speaking T'+s.task,words,secs};
  const stats=words+' words in '+secs+' s · about '+wpm+' words per minute (110–150 is a comfortable pace).';
  if(!samp){wrapUp(offlineHTML('S',text,s,prompt,stats));wireOffline('S',prompt,s,extra);return;}
  main.innerHTML='<div class="wrap"><div class="card"><h2>Rating your answer…</h2><p class="muted">About 20–40 seconds.</p></div></div>';
  try{const res=await samp.json(prompt,{modelTier:'default'});saveAttempt(Object.assign(extra,{level:Number(res.level)||0,dims:(res.dims||[]).map(d=>({name:d.name,level:Number(d.level)||0}))}));
    wrapUp('<p class="muted" style="margin:0 0 10px">'+stats+'</p>'+feedbackHTML('S',res,text,s));const h=document.getElementById('hear');if(h)h.addEventListener('click',()=>tts.speak(res.model||s.sample,{language:'en'}).catch(()=>{}));}
  catch(e){wrapUp(offlineHTML('S',text,s,prompt,'Automatic rating failed. '+stats));wireOffline('S',prompt,s,extra);}}

dash();
}
