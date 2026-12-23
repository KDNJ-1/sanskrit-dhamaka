
let rnd=Math.random;
const {S,D,E,K}=DATA,$=s=>document.querySelector(s),R=n=>rnd()*n|0,sh=a=>a.map(x=>[rnd(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pk=a=>a[R(a.length)];
const VN=['प्रथमा','द्वितीया','तृतीया','चतुर्थी','पञ्चमी','षष्ठी','सप्तमी','सम्बोधनम्'],NN=['एकवचनम्','द्विवचनम्','बहुवचनम्'],PN=['प्रथमपुरुषः','मध्यमपुरुषः','उत्तमपुरुषः'];
const LK=['लट्','लृट्','लङ्','लोट्','विधिलिङ्','कर्मवाच्य लट्','लिट्'],COL=['var(--c0)','var(--c3)','var(--c1)','var(--c2)','var(--c4)'];
const C7=['मरुत्','राजन्','मति','धेनु','वधू','मातृ','स्वसृ','वारि','जगत्','मधु','यत्','इदम्'],C8=C7.concat(['आत्मन्','शशिन्','धातृ','पयस्']);
const gs=g=>g.startsWith('सर्व')?'सर्व.':g.startsWith('पु')?'पुं.':g.startsWith('स्त')?'स्त्री.':'नपुं.';
const bad=()=>0,fixed=(t,c)=>E.some(e=>e.n==c&&e.w.startsWith(t.word));
const mean=t=>{const m=/\(\s*([^()]*?)\s*\)\s*$/.exec(t.title||'');return m&&t.word!='क्षुध्'?m[1]:''};
let cls='6',kind='श',tab='h',me,st=load(),g=null,sound=true;cls=st.c||'6';
function load(){try{return Object.assign({n:'',a:'🦚',c:'',xp:0,b:[],best:{},m:[],s:0,d:'',dl:''},JSON.parse(localStorage.getItem('sk')))}catch(e){return{n:'',a:'🦚',c:'',xp:0,b:[],best:{},m:[],s:0,d:'',dl:''}}}
function save(){try{localStorage.setItem('sk',JSON.stringify(st))}catch(e){}}
const inCls=t=>cls=='all'||cls=='9'||t.src=='प्रारम्भिक'||(cls=='7'&&C7.includes(t.word))||(cls=='8'&&C8.includes(t.word)),pool=()=>S.filter(inCls),dpool=()=>D.filter(d=>cls=='all'||cls=='9'||d.set=='प्रा'),clsName=()=>cls=='all'?'सभी कक्षा':'कक्षा '+(cls=='9'?'९-१०':cls);
const today=()=>new Date().toISOString().slice(0,10);
window.NET={live:false,uid:'',free:false,submit(){},watchLB(c,gm,cb){const v=gm=='total'?Object.values(st.best).reduce((a,b)=>a+b,0):st.best[gm]||0;cb(v?[{n:st.n,a:st.a,s:v,u:'me'}]:[]);return()=>{}},watchChat(c,cb){return()=>{}},send(){},watchFree(cb){return()=>{}}};
function say(t){$('#say').textContent=t}
function hud(){document.body.classList.toggle('playing',!!g);document.body.classList.toggle('tbk',tab=='b'&&!g);$('#hud').innerHTML=g?`<span>⭐${g.score}</span><span>${g.t!=null?'⏱'+g.t:'❤️'.repeat(Math.max(g.lives,0))}</span>${g.combo>1?'<span>🔥x'+g.combo+'</span>':''}`:`<span>✨${st.xp} XP</span>`}
function snd(ok){if(!sound)return;try{const a=new(window.AudioContext||webkitAudioContext)(),o=a.createOscillator(),v=a.createGain();o.connect(v);v.connect(a.destination);o.frequency.value=ok?660:160;o.type=ok?'triangle':'sawtooth';v.gain.value=.12;o.start();o.stop(a.currentTime+.14);if(navigator.vibrate)navigator.vibrate(ok?15:60)}catch(e){}}
function fx(el,ok){const r=el.getBoundingClientRect();for(let i=0;i<6;i++){const s=document.createElement('span');s.className='fx';s.textContent=ok?pk(['🎉','⭐','✨','🌟','💥']):pk(['💔','😵','🙈']);s.style.left=r.left+r.width/2+'px';s.style.top=r.top+'px';s.style.setProperty('--dx',R(120)-60+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),900)}snd(ok);say(ok?pk(['शाबाश! 🎉','वाह वाह! 🌟','सही जवाब! 💪','कमाल! 🔥']):pk(['ओह! ध्यान से 🙈','फिर कोशिश करो 💪','लगभग! 😅']))}
// ---------- question generators
function cells(t){const o=[];t.rows.forEach((r,v)=>r&&r.forEach((c,n)=>{if(c&&!bad(t,c))o.push({c,v,n})}));return o}
function qSh(){const t=pk(pool()),cs=cells(t),a=pk(cs),rev=FR?true:rnd()<.35;
 if(!rev){const ops=[...new Set(cs.map(x=>x.c))].filter(c=>c!=a.c);let o=sh(ops).slice(0,3);while(o.length<3){const c=pk(pk(S).rows.filter(Boolean).flat().filter(Boolean));if(c!=a.c&&!o.includes(c))o.push(c)}
  return{q:`${t.word} (${gs(t.g)})`,sub:`${VN[a.v]} • ${NN[a.n]}`,ans:a.c,ok:[a.c],opts:sh([a.c,...o]),ref:{t:S.indexOf(t),v:a.v,n:a.n}}}
 const ok=cs.filter(x=>x.c==a.c).map(x=>VN[x.v]+' • '+NN[x.n].slice(0,-2)),lab=x=>VN[x.v]+' • '+NN[x.n].slice(0,-2),oth=sh(cs.filter(x=>x.c!=a.c).map(lab).filter(l=>!ok.includes(l)));
 return{q:a.c,sub:`${t.word} (${gs(t.g)}): कौन सी विभक्ति-वचन?`,ans:ok[0],ok,opts:sh([ok[0],...[...new Set(oth)].slice(0,3)]),ref:{t:S.indexOf(t),v:a.v,n:a.n}}}
function qDh(){const d=pk(dpool()),k=pk(Object.keys(d.lk)),i=R(9),a=d.lk[k][i];let ops=[...new Set(d.lk[k].filter(c=>c!=a))];sh(dpool()).forEach(e=>{const c=e.lk[k]&&e.lk[k][i];if(c&&c!=a&&!ops.includes(c)&&ops.length<8)ops.push(c)});
 return{q:`${d.root} (${d.mean})`,sub:`${k} • ${PN[i/3|0]} • ${NN[i%3]}`,ans:a,ok:[a],opts:sh([a,...sh(ops).slice(0,3)]),ref:{d:D.indexOf(d),k,i}}}
let QSRC=null;const Q=()=>QSRC?QSRC():kind=='श'?qSh():qDh();
function seq(){if(kind=='श'){const t=pk(pool()),n=pk([0,1,2].filter(j=>t.rows.some(r=>r&&r[j]))),L=[],F=[],RF=[];t.rows.forEach((r,v)=>{if(r&&r[n]&&!bad(t,r[n])){L.push(VN[v]);F.push(r[n]);RF.push({t:S.indexOf(t),v,n})}});return{title:`${t.word} (${gs(t.g)}) • ${NN[n]}`,L,F,refs:RF}}
 const d=pk(dpool()),k=pk(Object.keys(d.lk));return{title:`${d.root} (${d.mean}) • ${k}`,L:d.lk[k].map((_,i)=>PN[i/3|0].slice(0,-1)+' '+NN[i%3].slice(0,-2)),F:d.lk[k],refs:d.lk[k].map((_,i)=>({d:D.indexOf(d),k,i}))}}
// ---------- screens
function home(){g=null;hud();if(!st.n)return setup();say('नमस्ते '+st.n+'! कौन सा खेल खेलें?');
 const gm=[['🎹','सुर-टाइल्स','गिरते बबल सही क्रम में दबाओ','tiles',COL[0]],['🫧','बबल-पॉप','सही रूप वाला बबल फोड़ो','pop',COL[3]],['⚡','फटाफट','60 सेकण्ड, 4 विकल्प, कॉम्बो!','rush','#ff8a00'],['🧩','जोड़ी-मिलाओ','नाम और रूप की जोड़ी बनाओ','match',COL[2]],['🚻','लिङ्ग-छाँटो','पुं./स्त्री./नपुं. चुनो','gender','#e040a0'],['💥','विभक्ति-ब्लास्ट','रूप देखकर विभक्ति पहचानो','blast','#5b6cff'],['📅','आज की चुनौती','पूरी कक्षा के लिए वही 10 सवाल','daily','#ff3d71'],['📒','गलतियों की कॉपी','अपने गलत जवाबों का अभ्यास ('+st.m.length+')','revise','#00a6a6'],['🎯','शब्द-तोप','सही बाल्टी में रूप दागो','shoot','#ff7a00']];
 const tot=Object.values(st.best).reduce((a,b)=>a+b,0),bd=[[100,'🥉'],[500,'🥈'],[1500,'🥇'],[4000,'💎']].filter(x=>tot>=x[0]).map(x=>x[1]).join('')+(st.s>=3?'🔥':'')+(st.s>=7?'🌟':'');
 $('#m').innerHTML=`<div class="card prof"><span class="av">${st.a}</span><div><b>${st.n}</b> ${bd}<br><small>${clsName()} • 🔥${st.s||0} दिन • ✨${st.xp} XP</small></div><button class="chip" data-edit="1">✏️</button></div>
 ${ipr?'<button class="btn" data-install="1">📲 ऐप इंस्टॉल करो</button>':''}<div class="seg"><button class="chip ${kind=='श'?'on':''}" data-k="श">📚 <span>शब्दरूप</span></button><button class="chip ${kind=='ध'?'on':''}" data-k="ध">🏃 <span>धातुरूप</span></button></div>
 <div class="seg">${['6','7','8','9','all'].map(c=>`<button class="chip ${cls==c?'on':''}" data-c="${c}">${c=='all'?'सभी':c=='9'?'९-१०':c}</button>`).join('')}</div>
 <div class="seg" role="group" aria-label="गति">⏩ गति: ${[['s','🐢 धीमा'],['n','🚶 सामान्य'],['f','🏃 तेज़'],['t','🚀 टर्बो']].map(x=>`<button class="chip ${spd==x[0]?'on':''}" data-sp="${x[0]}" aria-pressed="${spd==x[0]}">${x[1]}</button>`).join('')}</div>
 <div class="grid">${gm.map(x=>`<button class="gc" data-g="${x[3]}" style="background:${x[4]}"><span>${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
 <p style="text-align:center;font-size:13px;opacity:.85">सारा डेटा आपकी PDF तालिकाओं से ही लिया गया है।</p>`}
const AV=['🦚','🐯','🦁','🐼','🦊','🐬','🦉','🚀','🧙','🐲'];let sa,sc;
function setup(){sa=st.a;sc=st.c||'6';say('पहले अपना उपनाम चुनो! 🦚');$('#m').innerHTML=`<div class="card"><h2>अवतार चुनो</h2><div class="seg">${AV.map(a=>`<button class="chip ${a==sa?'on':''}" data-av="${a}" style="font-size:24px">${a}</button>`).join('')}</div><h2>अपना उपनाम लिखो</h2><input id="pn" maxlength="14" value="${st.n}" placeholder="जैसे: संस्कृत-शेर"><small>असली पूरा नाम, फोन नंबर या पता न लिखें।</small><h2>कक्षा चुनो</h2><div class="seg">${['6','7','8','9','all'].map(c=>`<button class="chip ${sc==c?'on':''}" data-cl="${c}">${c=='all'?'सभी':c=='9'?'९-१०':'कक्षा '+c}</button>`).join('')}</div><button class="btn" data-go="1">🚀 शुरू करो</button></div>`}
function clean(s){return s.replace(/https?:\S+|\S+@\S+|\d{5,}/g,'').replace(/[<>&"'`]/g,'').trim().slice(0,14)}
$('#m').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.k){kind=b.dataset.k;home()}else if(b.dataset.c){cls=st.c=b.dataset.c;save();home()}else if(b.dataset.g){launch(b.dataset.g)}
 else if(b.dataset.home)home();else if(b.dataset.again)launch(b.dataset.again);else if(b.dataset.bk){bk=b.dataset.bk;book()}else if(b.dataset.bw!=null){bw=+b.dataset.bw;book()}else if(b.dataset.bc){bcl=b.dataset.bc;bw=0;book()}});
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{stop();tab=b.dataset.t;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x==b));({h:home,b:book,l:board})[tab]()});
// ---------- falling engine
let raf=0,fl=null;function stop(){clearTimeout(sht);QSRC=null;if(unsub){unsub();unsub=null}cancelAnimationFrame(raf);fl=null;g=null;clearInterval(tm)}
function fallGame(mode,name){stop();g={score:0,lives:3,combo:0,lvl:1,name,mode};$('#m').innerHTML='<div id="area"><div id="ask"></div></div>';fl={items:[],need:0};nextRound();let last=performance.now();
 const lp=t=>{const dt=Math.min(t-last,50)/1000;last=t;const A=$('#area');if(!A||!fl)return;const H=A.clientHeight,sp=H/SPD[spd]*(1+.1*(g.lvl-1));
  for(const it of fl.items.slice()){it.y+=sp*dt;it.el.style.transform=`translateY(${it.y}px)`;if(it.y>H){it.el.remove();fl.items=fl.items.filter(x=>x!=it);
    if(mode=='tiles'&&it.i==fl.need){miss()}else if(mode=='pop'&&it.ok){miss()}}}
  raf=requestAnimationFrame(lp)};raf=requestAnimationFrame(lp)}
function miss(){g.lives--;g.combo=0;snd(false);say('एक बबल छूट गया! 🫣');hud();if(g.lives<=0)return over();if(g.mode=='tiles'){mist(tq());fl.need++;if(fl.need>=fl.r.F.length)nextRound()}else{mist(fl.r);nextRound()}}
function nextRound(){const A=$('#area');if(!A)return;fl.items.forEach(i=>i.el.remove());fl.items=[];const m=g.mode;let list;
 if(m=='tiles'){fl.r=seq();fl.need=0;list=fl.r.F.map((f,i)=>({t:f,i}));$('#ask').innerHTML=`${fl.r.title}<big id="nx"></big>`;hint()}
 else{fl.r=Q();list=fl.r.opts.map(o=>({t:o,ok:fl.r.ok.includes(o)}));$('#ask').innerHTML=`${fl.r.sub}<big>${fl.r.q}</big>`}
 const lanes=sh([0,1,2,3]);list=sh(list);list.forEach((it,k)=>{const el=document.createElement('div');el.className='bub k'+(k%5==2?1:k%5==3?2:0);el.style.background=COL[k%5];el.style.left=(m=='pop'?lanes[k%4]:R(4))*25+1+'%';it.y=m=='tiles'?-20-k*78:-30-k*30;el.style.top='0';el.textContent=it.t;
  const on=e=>{e.preventDefault();tap(it)};el.addEventListener('pointerdown',on);it.el=el;A.appendChild(el);fl.items.push(it)});hud()}
function hint(){const n=$('#nx');if(n)n.textContent=fl.need<fl.r.L.length?'👉 अब: '+fl.r.L[fl.need]:''}
function tap(it){if(!fl||!g)return;const good=g.mode=='tiles'?it.i==fl.need:it.ok;
 if(good){fx(it.el,1);it.el.classList.add('pop');g.combo++;g.score+=10*Math.min(g.combo,5)*g.lvl;
  if(g.mode=='tiles'){fl.items=fl.items.filter(x=>x!=it);fl.need++;if(fl.need>=fl.r.F.length){g.lvl++;g.score+=50;say('पूरा क्रम सही! 🏆 अगला स्तर');setTimeout(nextRound,120)}else hint()}
  else{g.lvl+=.34;setTimeout(nextRound,90)}hud()}
 else{fx(it.el,0);it.el.classList.add('shake');mist(g.mode=='pop'?fl.r:tq());g.lives--;g.combo=0;hud();if(g.lives<=0)over()}}
function over(){const s=g.score,n=g.name;fin(s,n)}
function fin(s,n){stop();st.xp+=s;record(n,s);st.b.push({n:st.n,s,g:n,k:kind});st.b.sort((a,b)=>b.s-a.s);st.b=st.b.slice(0,50);save();hud();say(s>150?'शानदार! तुम तो गुरु हो! 🏆':'अच्छा प्रयास! फिर खेलो 💪');
 const key=n.split(' ')[0];$('#m').innerHTML=`<div class="card" style="text-align:center"><div style="font-size:60px">${s>150?'🏆':'🌈'}</div><h2>${n} समाप्त!</h2><div class="big">⭐ ${s} अंक</div><p>${'⭐'.repeat(Math.min(5,Math.ceil(s/60)))}</p></div>${sess.length?`<button class="btn" style="background:#ff4f8b;color:#fff" data-rv="1">📖 गलतियाँ देखो (${sess.length})</button>`:""}<button class="btn" data-again="${GK[n]}">🔁 फिर खेलो</button><button class="btn" style="background:#fff" data-home="1">🏠 होम</button>`}
const GK={'शब्द-तोप':'shoot','आज की चुनौती':'daily','गलतियों की कॉपी':'revise','सुर-टाइल्स':'tiles','बबल-पॉप':'pop','फटाफट':'rush','जोड़ी-मिलाओ':'match','लिङ्ग-छाँटो':'gender','विभक्ति-ब्लास्ट':'blast'};let FR=null;
function launch(k){sess=[];FR=null;if(k=='gender'||k=='blast')kind='श';if(k=='blast')FR=1;({tiles,pop,rush,match,gender,blast,daily,revise,shoot})[k]()}
const blast=()=>fallGame('pop','विभक्ति-ब्लास्ट');
const tiles=()=>fallGame('tiles','सुर-टाइल्स'),pop=()=>fallGame('pop','बबल-पॉप');
// ---------- rush
let tm;function rush(){stop();g={score:0,combo:0,t:60,lives:9,name:'फटाफट'};q();tm=setInterval(()=>{g.t--;if(g.t<=0)return fin(g.score,'फटाफट');hud()},1000)}
function q(){const r=Q();if(!r)return fin(g.score,g.name);g.r=r;g.q0=Date.now();$('#m').innerHTML=`<div class="card" style="text-align:center">${r.sub}<div class="big">${r.q}</div></div><div class="opts">${r.opts.map((o,i)=>`<button class="opt" style="background:${COL[i]};${i==2?'color:#432':''}">${o}</button>`).join('')}</div>`;hud();
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=g.r.ok.includes(b.textContent);fx(b,ok);if(ok){if(g.name=='गलतियों की कॉपी')st.m=st.m.filter(x=>x.q!=g.r.q||x.sub!=g.r.sub);g.combo++;g.score+=10*Math.min(g.combo,6)+(g.name=='आज की चुनौती'?Math.max(0,5-((Date.now()-g.q0)/1000|0)):0)}else{g.combo=0;mist(g.r);if(g.t!=null)g.t=Math.max(1,g.t-3)}q()})}
// ---------- gender
function gender(){stop();const gm={};pool().forEach(t=>{if(t.g.startsWith('सर्व'))return;(gm[t.word]=gm[t.word]||new Set()).add(gs(t.g))});const ws=Object.keys(gm).filter(w=>gm[w].size==1);
 g={score:0,combo:0,t:60,lives:9,name:'लिङ्ग-छाँटो'};const nq=()=>{const w=pk(ws),a=[...gm[w]][0],t=S.find(x=>x.word==w);g.r={ok:[a]};$('#m').innerHTML=`<div class="card" style="text-align:center">लिङ्ग चुनो<div class="big">${w}</div><small>${mean(t)}</small></div><div class="opts" style="grid-template-columns:1fr">${['पुं.','स्त्री.','नपुं.'].map((o,i)=>`<button class="opt" style="background:${COL[i]};${i==2?'color:#432':''}">${o}</button>`).join('')}</div>`;hud();
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.textContent==a;fx(b,ok);if(ok){g.combo++;g.score+=10*Math.min(g.combo,6)}else{g.combo=0;mist({q:w,sub:'लिङ्ग?',ans:a,ok:[a],opts:['पुं.','स्त्री.','नपुं.'],ref:{t:S.indexOf(t)}});if(g.t!=null)g.t=Math.max(1,g.t-3)}nq()})};nq();tm=setInterval(()=>{g.t--;if(g.t<=0)return fin(g.score,'लिङ्ग-छाँटो');hud()},1000)}
// ---------- match
function match(){stop();g={score:0,lives:3,combo:0,name:'जोड़ी-मिलाओ'};mround()}
function mround(){let pr;if(kind=='श'){const t=pk(pool()),cs=cells(t),seen={};pr=sh(cs).filter(x=>!seen[x.c]&&(seen[x.c]=1)).slice(0,5).map(x=>[VN[x.v].slice(0,4)+' '+NN[x.n].slice(0,-2),x.c,{t:S.indexOf(t),v:x.v,n:x.n}])}
 else{pr=sh(dpool()).slice(0,5).map(d=>[d.mean+' ('+d.pada+')',d.root,{d:D.indexOf(d)}])}
 let a=null,left=pr.length;const L=sh(pr.map(p=>p[0])),Rr=sh(pr.map(p=>p[1]));const map=Object.fromEntries(pr),RFm=Object.fromEntries(pr.map(p=>[p[0],p[2]]));
 $('#m').innerHTML=`<div class="card" style="text-align:center">${kind=='श'?'विभक्ति-वचन ↔ रूप':'अर्थ ↔ धातु'}</div><div class="row2"><div class="col">${L.map(x=>`<button class="m" style="background:var(--c0)">${x}</button>`).join('')}</div><div class="col">${Rr.map(x=>`<button class="m">${x}</button>`).join('')}</div></div>`;hud();
 const bs=[...document.querySelectorAll('.m')];bs.forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('d'))return;if(i<L.length){bs.slice(0,L.length).forEach(x=>x.classList.remove('s'));a=b;b.classList.add('s')}else if(a){if(map[a.textContent]==b.textContent){fx(b,1);a.classList.add('d');b.classList.add('d');a.classList.remove('s');a=null;g.combo++;g.score+=10*g.combo;hud();if(--left==0)setTimeout(mround,500)}else{fx(b,0);const aa=a.textContent;mist({q:aa,sub:kind=='श'?'विभक्ति-वचन ↔ रूप':'अर्थ ↔ धातु',ans:map[aa],ok:[map[aa]],opts:[],ref:RFm[aa]});a.classList.remove('s');a=null;g.lives--;g.combo=0;hud();if(g.lives<=0)fin(g.score,'जोड़ी-मिलाओ')}}})}
// ---------- textbook
let bk='श',bw=0,bcl='';
let tb={f:false,k:'श',q:'',cl:'my',src:'',g:'',i:0,di:0,lk:'लट्',hl:null,rv:null};
const tl=()=>S.map((t,i)=>({t,i})).filter(({t})=>(tb.cl=='all'||inCls(t))&&(!tb.src||t.src==tb.src)&&(!tb.g||gs(t.g)==tb.g)&&(!tb.q||(t.word+' '+mean(t)+' '+t.title).includes(tb.q))),dl=()=>D.map((d,i)=>({d,i})).filter(({d})=>(tb.cl=='all'||dpool().includes(d))&&(!tb.q||(d.root+' '+d.mean).includes(tb.q)));
const lkO=d=>Object.keys(d.lk).sort((a,b)=>LK.indexOf(a)-LK.indexOf(b));
const pr_=(a,l,v)=>`<button class="chip" data-${a}="${l[0]}" aria-pressed="${v}">${l[1]}</button>`;
function tHtml(t,hl){return`<div class="wide tbl"><table><caption>${esc(t.word)} • ${esc(t.g)} ${esc(mean(t))}</caption><thead><tr><th scope="col">विभक्तिः</th><th scope="col">एकवचनम्</th><th scope="col">द्विवचनम्</th><th scope="col">बहुवचनम्</th></tr></thead><tbody>${t.rows.map((r,v)=>r?`<tr class="${hl&&hl.v==v?'hr':''}"><th scope="row">${VN[v]}</th>${r.map((c,n)=>`<td tabindex="0" class="${fixed(t,c)?'fx2':''}${hl&&hl.v==v&&hl.n==n?' hl':''}">${c||'—'}${fixed(t,c)?' ✅':''}</td>`).join('')}</tr>`:'').join('')}</tbody></table></div>`}
function dHtml(d,k,hl){const f=d.lk[k];return`<div class="wide tbl"><table><caption>${esc(d.root)} (${esc(d.mean)}) • ${k}</caption><thead><tr><th scope="col">पुरुषः</th><th scope="col">एकवचनम्</th><th scope="col">द्विवचनम्</th><th scope="col">बहुवचनम्</th></tr></thead><tbody>${[0,1,2].map(p=>`<tr class="${hl&&hl.k==k&&(hl.i/3|0)==p?'hr':''}"><th scope="row">${PN[p]}</th>${[0,1,2].map(n=>`<td tabindex="0" class="${hl&&hl.k==k&&hl.i==p*3+n?'hl':''}">${f[p*3+n]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function book(){g=null;hud();say('पाठ्य-पुस्तक 📖 खोजो, चुनो, पढ़ो');
 const rs=tb.rv!=null&&sess[tb.rv],rvb=rs?`<div class="card rvb" role="status">📌 <b>${esc(rs.q)}</b> • ${esc(rs.sub)}<br>पीले खाने में सही उत्तर है: <b>${esc(rs.ans)}</b><div class="row2"><button class="btn" data-rr="${tb.rv}">🎯 अब खुद बताओ</button><button class="btn" style="background:#fff" data-rl="1">⬅️ गलतियों की सूची</button></div></div>`:'';
 const srcs=[...new Set(S.map(t=>t.src))];
 let h=`${rvb}<div class="tbar"><div class="seg" role="group" aria-label="तालिका का प्रकार">${[['श','📚 <span>शब्दरूप</span>'],['ध','🏃 <span>धातुरूप</span>'],['क','📌 कारक']].map(x=>pr_('tk',x,tb.k==x[0])).join('')}</div>
 <div class="srow"><label class="sr" for="tq">खोजो</label><input id="tq" type="search" placeholder="🔍 शब्द / धातु / अर्थ खोजो" value="${esc(tb.q)}" autocomplete="off"><button class="chip" data-tf="1" aria-expanded="${tb.f}">🔧 ${tb.f?'छुपाओ':'फ़िल्टर'}</button></div>${tb.f?`<div class="seg" role="group" aria-label="फ़िल्टर">${pr_('tc',['my','🎓 मेरी कक्षा'],tb.cl=='my')}${pr_('tc',['all','📚 सभी'],tb.cl=='all')}${tb.k=='श'?srcs.map(s=>pr_('tsrc',[s,s],tb.src==s)).join('')+['पुं.','स्त्री.','नपुं.','सर्व.'].map(x=>pr_('tg',[x,x],tb.g==x)).join(''):''}${tb.src||tb.g?'<button class="chip" data-tx="1">✖ फ़िल्टर हटाओ</button>':''}</div>
 <div class="seg"><button class="chip" data-fs="-1" aria-label="अक्षर छोटे">A−</button><button class="chip" data-fs="1" aria-label="अक्षर बड़े">A+</button><button class="chip" data-hc="1" aria-pressed="${!!document.body.classList.contains('hc')}">◐ कंट्रास्ट</button></div>`:''}</div>`;
 const nav=(L,k,opt)=>L.length?`<div class="pick"><button class="chip" data-tn="-1" aria-label="पिछली">⬅️</button><select id="tsel" aria-label="चुनो">${opt}</select><button class="chip" data-tn="1" aria-label="अगली">➡️</button></div><small aria-live="polite">${k+1} / ${L.length}</small>`:'<div class="card">कोई परिणाम नहीं मिला। फ़िल्टर या खोज बदलो।</div>';
 if(tb.k=='श'){const L=tl();tb.i=Math.max(0,Math.min(tb.i,L.length-1));const c=L[tb.i];let opt='';srcs.forEach(s=>{const o=L.map((x,j)=>x.t.src==s?`<option value="${j}" ${j==tb.i?'selected':''}>${x.t.word} (${gs(x.t.g)})</option>`:'').join('');if(o)opt+=`<optgroup label="${s}">${o}</optgroup>`});
  h+=nav(L,tb.i,opt);if(c){const sib=S.map((t,i)=>({t,i})).filter(x=>x.t.word==c.t.word&&x.i!=c.i);h+=(sib.length?`<div class="seg" aria-label="इसी शब्द के अन्य लिङ्ग">${sib.map(x=>`<button class="chip" data-ts="${x.i}">${x.t.word} ${gs(x.t.g)}</button>`).join('')}</div>`:'')+`<div class="card">${tHtml(c.t,tb.hl)}</div><small>✅ = सुधारा हुआ रूप • किसी रूप पर टैप करें तो उच्चारण सुनें</small>`}}
 else if(tb.k=='ध'){const L=dl();let k=L.findIndex(x=>x.i==tb.di);if(k<0)k=0;const c=L[k];if(c)tb.di=c.i;const opt=L.map((x,j)=>`<option value="${j}" ${j==k?'selected':''}>${x.d.root} — ${x.d.mean} (${x.d.pada})</option>`).join('');h+=nav(L,k,opt);
  if(c){const ks=lkO(c.d),cur=ks.includes(tb.lk)||tb.lk=='सभी'?tb.lk:ks[0];h+=`<div class="seg" role="group" aria-label="लकार">${[...ks,'सभी'].map(x=>pr_('tl',[x,x],cur==x)).join('')}</div><h2>${c.d.root} (${c.d.mean}) • ${c.d.pada=='प.'?'परस्मैपदी':'आत्मनेपदी'}</h2>${(cur=='सभी'?ks:[cur]).map(x=>`<div class="card">${dHtml(c.d,x,tb.hl)}</div>`).join('')}`}}
 else h+=karaka().replace('<details class="card">','<details class="card" open>');
 if(tb.k!='क')h+=`<details class="card"><summary><b>✅ सुधार-सूची</b> (Corrections)</summary><div class="wide"><table><tr><th>शब्द/धातु<th>स्थान<th>PDF में<th>अब<th>कारण / Reason</tr>${E.map(e=>`<tr><td>${e.w}<td>${e.c}<td>${e.o}<td>${e.n}<td style="font-size:12px">${e.why}<br><i>${e.en}</i></tr>`).join('')}</table></div></details>`;
 $('#m').innerHTML=h;if(tb.hl){const x=document.querySelector('td.hl');if(x&&x.scrollIntoView)x.scrollIntoView({block:'center'})}}
function openRef(ref,j){tab='b';document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x.dataset.t=='b'));Object.assign(tb,{rv:j,q:'',cl:'all',src:'',g:''});
 if(ref&&ref.t!=null){tb.k='श';tb.i=Math.max(0,tl().findIndex(x=>x.i==ref.t));tb.hl=ref.v!=null?{v:ref.v,n:ref.n}:null}else if(ref&&ref.d!=null){tb.k='ध';tb.di=ref.d;tb.lk=ref.k||'लट्';tb.hl=ref.i!=null?{k:ref.k,i:ref.i}:null}book();$('#m').scrollTop=0}
function qFromRef(ref){if(!ref)return null;if(ref.t!=null&&ref.v!=null){const t=S[ref.t],a=t.rows[ref.v][ref.n],ops=[...new Set(cells(t).map(x=>x.c))].filter(c=>c!=a);if(ops.length<3)return null;return{q:`${t.word} (${gs(t.g)})`,sub:`${VN[ref.v]} • ${NN[ref.n]}`,ans:a,ok:[a],opts:sh([a,...sh(ops).slice(0,3)])}}
 if(ref.d!=null&&ref.k){const d=D[ref.d],f=d.lk[ref.k],a=f[ref.i],ops=[...new Set(f.filter(c=>c!=a))];if(ops.length<3)return null;return{q:`${d.root} (${d.mean})`,sub:`${ref.k} • ${PN[ref.i/3|0]} • ${NN[ref.i%3]}`,ans:a,ok:[a],opts:sh([a,...sh(ops).slice(0,3)])}}return null}
function review(){tab='h';tb.rv=null;hud();say('गलती से ही सीख मिलती है! 💪');$('#m').innerHTML=`<h2>📖 गलतियाँ देखो (${sess.length})</h2>`+sess.map((m,j)=>`<div class="card ${m.done?'okc':''}"><small>${esc(m.sub)}</small><div style="font-size:20px;font-weight:800">${esc(m.q)}</div>✅ <b>${esc(m.ans)}</b>${m.done?' 🎉 सीख लिया':''}${m.ref?`<button class="btn" data-rt="${j}">📋 पूरी तालिका देखो</button>`:''}</div>`).join('')+`<button class="btn" data-home="1">🏠 होम</button>`}
function retry(j){const m=sess[j],r=qFromRef(m.ref)||(m.opts&&m.opts.length>1?Object.assign({},m,{opts:sh(m.opts.slice())}):null);if(!r)return openRef(m.ref,j);
 $('#m').innerHTML=`<div class="card" style="text-align:center">🎯 फिर से बताओ<br>${esc(r.sub)}<div class="big">${esc(r.q)}</div></div><div class="opts">${r.opts.map((o,i)=>`<button class="opt" style="background:${COL[i%5]}">${esc(o)}</button>`).join('')}</div><button class="btn" style="background:#fff" data-rt="${j}">📋 तालिका फिर देखो</button>`;
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=r.ok.includes(b.textContent);fx(b,ok);if(ok){m.done=true;st.m=st.m.filter(x=>x.q!=m.q||x.sub!=m.sub);st.xp+=5;save();hud();setTimeout(review,600)}else setTimeout(()=>openRef(m.ref,j),500)})}
try{const f=+localStorage.getItem('fs')||1;document.documentElement.style.setProperty('--fs',f);if(localStorage.getItem('hc')=='1')document.body.classList.add('hc')}catch(e){}
$('#m').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;let r=1;
 if(d.tf){tb.f=!tb.f}else if(d.tk){tb.k=d.tk;tb.q=''}else if(d.tc)tb.cl=d.tc;else if(d.tsrc)tb.src=tb.src==d.tsrc?'':d.tsrc;else if(d.tg)tb.g=tb.g==d.tg?'':d.tg;else if(d.tx){tb.src='';tb.g=''}
 else if(d.tn){if(tb.k=='श'){const L=tl();tb.i=(tb.i+ +d.tn+L.length)%L.length}else{const L=dl();let k=L.findIndex(x=>x.i==tb.di);k=(k+ +d.tn+L.length)%L.length;tb.di=L[k].i}tb.hl=null;tb.rv=null}
 else if(d.ts){tb.cl='all';tb.src='';tb.g='';tb.q='';tb.i=tl().findIndex(x=>x.i==+d.ts);tb.hl=null;tb.rv=null}else if(d.tl){tb.lk=d.tl}
 else if(d.fs){const f=Math.max(.8,Math.min(1.8,(+localStorage.getItem('fs')||1)+.15* +d.fs));try{localStorage.setItem('fs',f)}catch(x){}document.documentElement.style.setProperty('--fs',f);r=0;book()}
 else if(d.hc){document.body.classList.toggle('hc');try{localStorage.setItem('hc',document.body.classList.contains('hc')?'1':'0')}catch(x){}r=0;book()}
 else if(d.rv){review();r=0}else if(d.rt!=null){openRef(sess[+d.rt].ref,+d.rt);r=0}else if(d.rr!=null){retry(+d.rr);r=0}else if(d.rl){review();r=0}else r=0;
 if(r){book()}});
$('#m').addEventListener('change',e=>{if(e.target.id=='tsel'){const v=+e.target.value;if(tb.k=='श')tb.i=v;else tb.di=dl()[v].i;tb.hl=null;tb.rv=null;book();$('#tsel')&&$('#tsel').focus()}});
$('#m').addEventListener('input',e=>{if(e.target.id=='tq'){tb.q=e.target.value.trim();tb.i=0;book();const i=$('#tq');i.focus();i.setSelectionRange(i.value.length,i.value.length)}});
$('#m').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.tagName=='TD')e.target.click()});

let lbg='total',unsub=null;
function board(){g=null;hud();say('सबसे तेज़ खिलाड़ी कौन? 🏆');const gm=[['total','कुल'],['tiles','🎹'],['pop','🫧'],['rush','⚡'],['match','🧩'],['gender','🚻'],['blast','💥'],['shoot','🎯'],['daily-'+today(),'📅 आज']];
 $('#m').innerHTML=`<h2>🏆 ${clsName()}</h2>${NET.live?'<span class="live">● LIVE</span>':'<div class="card">⚠️ ऑफ़लाइन मोड: केवल इस डिवाइस के स्कोर।</div>'}<div class="seg">${gm.map(x=>`<button class="chip ${lbg==x[0]?'on':''}" data-lb="${x[0]}">${x[1]}</button>`).join('')}</div><div id="lb"></div><button class="btn" id="snd">🔊 आवाज़: ${sound?'चालू':'बंद'}</button>`;$('#snd').onclick=()=>{sound=!sound;board()};
 if(unsub)unsub();unsub=NET.watchLB(cls,lbg,rows=>{const el=$('#lb');if(!el)return;el.innerHTML=rows.length?rows.map((x,i)=>`<div class="card ${x.u==NET.uid||x.u=='me'?'mine':''}">${['🥇','🥈','🥉'][i]||i+1+'.'} <span class="av2">${esc(x.a)}</span> <b>${esc(x.n)}</b> <span style="float:right">⭐${x.s}</span></div>`).join(''):'<div class="card">अभी कोई स्कोर नहीं। पहला खेल खेलो!</div>'})}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function karaka(){return`<details class="card"><summary>📌 कारक के चिह्न / Case markers</summary><div class="wide"><table><tr><th>विभक्तिः<th>चिह्न<th>कारक<th>Case</tr>${K.map(r=>`<tr><td>${r[0]}<td>${r[1]}<td>${r[2]}<td>${r[3]}</tr>`).join('')}</table></div></details>`}
// ---------- record, mistakes, daily, revise
function record(n,s){const k=GK[n],day=today();st.best[k]=Math.max(st.best[k]||0,s);if(st.d!=day){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);st.s=st.d==y?(st.s||0)+1:1;st.d=day}
 const tot=Object.values(st.best).reduce((a,b)=>a+b,0);let key=k;if(k=='daily'){if(st.dl==day){save();return}st.dl=day;key='daily-'+day}
 save();NET.submit({cls,game:key,score:s,total:tot,n:st.n,a:st.a})}
function mist(r){if(!r||!r.ans)return;const m={q:r.q,sub:r.sub,ans:r.ans,ok:r.ok,opts:r.opts,ref:r.ref};if(!sess.some(x=>x.q==m.q&&x.sub==m.sub))sess.push(m);if(g&&g.name=='गलतियों की कॉपी')return;if(!st.m.some(x=>x.q==m.q&&x.sub==m.sub))st.m.push(m);st.m=st.m.slice(-40);save()}
let sess=[];function tq(){const r=fl.r,n=fl.need;return{q:r.title,sub:r.L[n],ans:r.F[n],ok:[r.F[n]],opts:[],ref:r.refs&&r.refs[n]}}
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mulb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function daily(){stop();const k0=kind;rnd=mulb(hash(today()+cls));const L=[];for(let i=0;i<10;i++){kind=i%2?'ध':'श';L.push(Q())}rnd=Math.random;kind=k0;
 const day=today();if(st.dl==day)say('आज का स्कोर दर्ज हो चुका; यह अभ्यास है 💪');let i=0;QSRC=()=>i<L.length?L[i++]:null;g={score:0,combo:0,lives:0,name:'आज की चुनौती'};q()}
function revise(){stop();if(!st.m.length){say('कोई गलती नहीं! 🎉');return home()}const L=sh(st.m.slice()).map(r=>Object.assign({},r,{opts:sh(r.opts)}));let i=0;QSRC=()=>i<L.length?L[i++]:null;g={score:0,combo:0,lives:0,name:'गलतियों की कॉपी'};q()}
// ---------- profile / chat / tts events
$('#m').addEventListener('click',e=>{const b=e.target.closest('button'),td=e.target.closest('td');
 if(td&&td.previousElementSibling&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(td.textContent.replace(/[✅—!]/g,''));u.lang='hi-IN';speechSynthesis.cancel();speechSynthesis.speak(u)}
 if(!b)return;const d=b.dataset;
 if(d.av){sa=d.av;document.querySelectorAll('[data-av]').forEach(x=>x.classList.toggle('on',x==b))}
 else if(d.cl){sc=d.cl;document.querySelectorAll('[data-cl]').forEach(x=>x.classList.toggle('on',x==b))}
 else if(d.go){const n=clean($('#pn').value);if(n.length<2){say('उपनाम कम से कम 2 अक्षर का हो ✏️');return}st.n=n;st.a=sa;st.c=cls=sc;save();home()}
 else if(d.sp){spd=d.sp;try{localStorage.setItem('sp',spd)}catch(e){}home()}else if(d.install){ipr.prompt();ipr=null;home()}else if(d.edit)setup();else if(d.lb){lbg=d.lb;board()}});
const QP=['👍 शाबाश!','😂 हा हा','🔥 कमाल!','🤝 साथ खेलें?','💪 फिर से!','🙏 धन्यवाद','🎯 ये मुश्किल था','🦚 मोरू!'];let msgs=[],cu=null,fu=null,seen=0;
function chatOpen(){const c=$('#chat');c.hidden=!c.hidden;if(c.hidden){if(cu)cu();if(fu)fu();cu=fu=null;return}$('#cd').hidden=true;
 NET.watchFree?fu=NET.watchFree(()=>chatUI()):0;cu=NET.watchChat(cls,m=>{msgs=m;seen=m.length;chatUI()});chatUI()}
function chatUI(){const c=$('#chat');if(c.hidden)return;const old=$('#cin')?$('#cin').value:'';
 c.innerHTML=`<div class="chh"><b>💬 ${clsName()} चैट</b><button class="chip" id="cx">✕</button></div>${NET.live?'':'<div class="card">ऑफ़लाइन मोड: चैट के लिए Firebase सेटअप चाहिए (README)।</div>'}<div id="cm">${msgs.map(m=>`<div class="msg ${m.u==NET.uid?'me':''}"><b>${esc(m.a)} ${esc(m.n)}</b> ${m.p!=null?esc(QP[m.p]||''):esc(m.t)}</div>`).join('')}</div><div class="qp">${QP.map((q,i)=>`<button class="chip" data-qp="${i}">${q}</button>`).join('')}</div>${NET.free?'<div class="ci"><input id="cin" maxlength="100" placeholder="संदेश…"><button class="chip" id="cs">➤</button></div>':'<small>खुला टाइपिंग शिक्षक ने बंद रखा है।</small>'}`;
 const cm=$('#cm');cm.scrollTop=cm.scrollHeight;if($('#cin'))$('#cin').value=old;$('#cx').onclick=chatOpen;let last=0;
 const snd=o=>{if(Date.now()-last<3000)return;last=Date.now();NET.send(cls,o)};
 c.querySelectorAll('[data-qp]').forEach(b=>b.onclick=()=>snd({p:+b.dataset.qp}));
 if($('#cs'))$('#cs').onclick=()=>{const t=clean($('#cin').value+'    ').slice(0,100)||'';const v=$('#cin').value.replace(/https?:\S+|\S+@\S+|\d{5,}|[<>]/g,'').trim().slice(0,100);if(v){snd({t:v});$('#cin').value=''}}}
$('#cb').onclick=chatOpen;



// ---------- word cannon (sort forms into buckets)
let sht=0,ipr=null,busy=false,SH=null;
function shoot(){stop();g={score:0,combo:0,lives:3,lvl:1,name:'शब्द-तोप'};newSet()}
function newSet(){let B=[],shots=[];
 if(kind=='श'){const seen=new Set(),ts=sh(pool()).filter(t=>!seen.has(t.word)&&seen.add(t.word)).slice(0,3);B=ts.map(t=>({label:`${t.word} (${gs(t.g)})`,set:new Set(cells(t).map(x=>x.c)),t}));
  B.forEach((b,i)=>cells(b.t).forEach(x=>{if(!B.some((o,j)=>j!=i&&o.set.has(x.c)))shots.push({f:x.c,i,ref:{t:S.indexOf(b.t),v:x.v,n:x.n}})}))}
 else{const ds=sh(dpool()).slice(0,3);B=ds.map(d=>({label:`${d.root} (${d.mean})`,set:new Set(Object.values(d.lk).flat()),d}));
  B.forEach((b,i)=>Object.keys(b.d.lk).forEach(k=>b.d.lk[k].forEach((f,x)=>{if(!B.some((o,j)=>j!=i&&o.set.has(f)))shots.push({f,i,ref:{d:D.indexOf(b.d),k,i:x}})})))}
 const per=[0,0,0];shots=sh(shots).filter(s=>per[s.i]++<3);shots=sh(shots);if(shots.length<4)return newSet();SH={B,shots,k:0,n:[0,0,0]};
 $('#m').innerHTML=`<div id="sh"><div class="bk3">${B.map((b,i)=>`<button class="bkt" data-bt="${i}" style="background:${COL[i]};${i==2?'color:#432':''}"><span>🪣</span><b>${esc(b.label)}</b><i id="bc${i}">0</i></button>`).join('')}</div><div id="tbw"><i id="tbar"></i></div><div class="cn"><div id="can"></div><small>👆 सही बाल्टी पर टैप करो</small></div></div>`;hud();load_()}
function load_(){if(!SH)return;if(SH.k>=SH.shots.length){g.lvl++;g.score+=30;say('अगला सेट! 🎯');return newSet()}busy=false;const s=SH.shots[SH.k];$('#can').textContent=s.f;const T=Math.max(2500,7500-700*g.lvl),b=$('#tbar');b.style.transition='none';b.style.width='100%';void b.offsetWidth;b.style.transition=`width ${T}ms linear`;b.style.width='0';clearTimeout(sht);sht=setTimeout(()=>res(-1),T)}
function fire(i){if(busy||!SH)return;busy=true;clearTimeout(sht);const sc=$('#sh'),c=$('#can').getBoundingClientRect(),bk=document.querySelectorAll('.bkt')[i].getBoundingClientRect(),r=sc.getBoundingClientRect(),el=document.createElement('div');el.className='fly';el.textContent=SH.shots[SH.k].f;el.style.left=c.left-r.left+'px';el.style.top=c.top-r.top+'px';sc.appendChild(el);void el.offsetWidth;
 el.style.transform=`translate(${bk.left+bk.width/2-c.left-c.width/2}px,${bk.top+bk.height/2-c.top-c.height/2}px) scale(.4)`;$('#can').textContent='';setTimeout(()=>{el.remove();res(i)},300)}
function res(i){if(!SH||!g)return;const s=SH.shots[SH.k],ok=i==s.i,bks=document.querySelectorAll('.bkt');
 if(ok){fx(bks[i],1);g.combo++;g.score+=10*Math.min(g.combo,6);SH.n[i]++;$('#bc'+i).textContent=SH.n[i];bks[i].classList.add('hit');setTimeout(()=>bks[i]&&bks[i].classList.remove('hit'),250)}
 else{fx(bks[i<0?s.i:i],0);bks[s.i].classList.add('hit');setTimeout(()=>bks[s.i]&&bks[s.i].classList.remove('hit'),600);g.combo=0;g.lives--;mist({q:s.f,sub:'किस तालिका का रूप?',ans:SH.B[s.i].label,ok:[SH.B[s.i].label],opts:SH.B.map(b=>b.label),ref:s.ref});if(i<0)say('समय खत्म! ⏰')}
 hud();if(g.lives<=0)return fin(g.score,'शब्द-तोप');SH.k++;busy=true;setTimeout(load_,ok?120:650)}
$('#m').addEventListener('click',e=>{const b=e.target.closest('.bkt');if(b&&g&&g.name=='शब्द-तोप')fire(+b.dataset.bt)});
// ---------- install + update notice
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ipr=e;if(tab=='h'&&!g&&st.n)home()});
window.addEventListener('appinstalled',()=>{ipr=null});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('message',e=>{if(e.data=='upd'&&!document.getElementById('upd')){const t=document.createElement('div');t.id='upd';t.innerHTML='🔄 नया संस्करण तैयार <button class="chip">रीफ़्रेश</button>';t.querySelector('button').onclick=()=>location.reload();document.body.appendChild(t)}})}
// ---------- speed, music, exit
const SPD={s:8,n:5.5,f:4,t:2.8};let spd=(()=>{try{return localStorage.getItem('sp')||'f'}catch(e){return'f'}})();
const mu={on:(()=>{try{return localStorage.getItem('mu')!='0'}catch(e){return true}})(),ctx:null,t:0,i:0,timer:null,gain:null,walk:3};
const PEN=[0,2,4,7,9],fq=s=>261.63*Math.pow(2,s/12);
function mnote(f,t,d,type,v){const c=mu.ctx,o=c.createOscillator(),k=c.createGain();o.type=type;o.frequency.value=f;k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(k);k.connect(mu.gain);o.start(t);o.stop(t+d+.02)}
function msched(){const c=mu.ctx;if(!c)return;const sp=60/(document.body.classList.contains('playing')?150:104)/2;while(mu.t<c.currentTime+.7){const i=mu.i++,root=[0,-3,-7,-5][(i>>3)&3];
  if(i%2==0||Math.random()<.35){mu.walk=Math.max(0,Math.min(9,mu.walk+[-1,1,2,-2,0,1][Math.random()*6|0]));mnote(fq(root+PEN[mu.walk%5]+12*(mu.walk/5|0)+12),mu.t,sp*1.7,'triangle',.5)}
  if(i%4==0)mnote(fq(root-12),mu.t,sp*3.6,'square',.16);if(i%8==4)mnote(fq(root-5),mu.t,sp*2,'triangle',.25);mu.t+=sp}}
function mstart(){if(!mu.on||mu.timer)return;try{mu.ctx=mu.ctx||new(window.AudioContext||webkitAudioContext)();if(mu.ctx.state=='suspended')mu.ctx.resume();mu.gain=mu.ctx.createGain();mu.gain.gain.value=.07;mu.gain.connect(mu.ctx.destination);mu.t=mu.ctx.currentTime+.1;mu.timer=setInterval(msched,200)}catch(e){}}
function mstop(){clearInterval(mu.timer);mu.timer=null;try{mu.gain&&mu.gain.disconnect()}catch(e){}}
(()=>{const mb=document.createElement('button'),xb=document.createElement('button');mb.className='chip';mb.id='mb';mb.setAttribute('aria-label','Music');mb.textContent=mu.on?'🎵':'🔇';xb.className='chip';xb.id='xt';xb.setAttribute('aria-label','Exit game');xb.textContent='✕ बाहर';
 mb.onclick=()=>{mu.on=!mu.on;mb.textContent=mu.on?'🎵':'🔇';try{localStorage.setItem('mu',mu.on?'1':'0')}catch(e){}mu.on?mstart():mstop()};xb.onclick=()=>{stop();home()};$('#lg').before(mb);$('#hud').after(xb);
 document.addEventListener('pointerdown',mstart,{once:true});document.addEventListener('visibilitychange',()=>{if(mu.ctx)document.hidden?mu.ctx.suspend():mu.ctx.resume()})})();
// ---------- hindi/english layer
let LANG=(()=>{try{return localStorage.getItem('sl')||'both'}catch(e){return'both'}})();
const EX={'एकवचनम्':'Singular','द्विवचनम्':'Dual','बहुवचनम्':'Plural','प्रथमपुरुषः':'3rd person','मध्यमपुरुषः':'2nd person','उत्तमपुरुषः':'1st person','प्रथमा':'1st / Nominative','द्वितीया':'2nd / Accusative','तृतीया':'3rd / Instrumental','चतुर्थी':'4th / Dative','पञ्चमी':'5th / Ablative','षष्ठी':'6th / Genitive','सप्तमी':'7th / Locative','सम्बोधनम्':'Vocative','मेरी कक्षा':'My class','खेल':'Games','पाठ':'Textbook','बोर्ड':'Board','सभी':'All','शब्दरूप':'Noun forms','धातुरूप':'Verb forms','विभक्तिः':'Case','पुरुषः':'Person','एक':'Sg','द्वि':'Du','बहु':'Pl','पुँल्लिङ्गम्':'Masculine','स्त्रीलिङ्गम्':'Feminine','नपुंसकलिङ्गम्':'Neuter','पुं.':'Masc.','स्त्री.':'Fem.','नपुं.':'Neut.','प्रारम्भिक':'Beginner','स्वरान्त':'Vowel-ending','व्यञ्जनान्त':'Consonant-ending','सर्वनाम':'Pronouns','शब्द/धातु':'Word/Root','स्थान':'Place','PDF में':'In PDF','अब':'Now'};
const PH={'शब्द-तोप':'Word Cannon','सही बाल्टी में रूप दागो':'Fire each form into the right bucket','किस तालिका का रूप?':'Which table is it from?','ऐप इंस्टॉल करो':'Install the app','नया संस्करण तैयार':'New version ready','रीफ़्रेश':'Refresh','गलतियाँ देखो':'Review mistakes','पूरी तालिका देखो':'See the full table','अब खुद बताओ':'Now you answer','फिर से बताओ':'Answer again','गलतियों की सूची':'Mistake list','सीख लिया':'Learned it','कारक':'Cases','मेरी कक्षा':'My class','आज की चुनौती':'Daily Challenge','गलतियों की कॉपी':'Mistake Notebook','पूरी कक्षा के लिए वही 10 सवाल':'Same 10 questions for the whole class','अपने गलत जवाबों का अभ्यास':'Practise your wrong answers','सभी कक्षा':'All classes','अवतार चुनो':'Pick an avatar','अपना उपनाम लिखो':'Write your pen name','कक्षा चुनो':'Pick your class','शुरू करो':'Start','कुल':'Total','ऑफ़लाइन मोड: केवल इस डिवाइस के स्कोर।':'Offline mode: scores of this device only.','कोई गलती नहीं!':'No mistakes!','चैट':'Chat','दिन':'days','कारक के चिह्न':'Case markers','पहले अपना उपनाम चुनो!':'First pick a pen name!','सुर-टाइल्स':'Piano Tiles','बबल-पॉप':'Bubble Pop','फटाफट':'Rapid Fire','जोड़ी-मिलाओ':'Match Up','लिङ्ग-छाँटो':'Gender Sort','विभक्ति-ब्लास्ट':'Case Blast','गिरते बबल सही क्रम में दबाओ':'Tap falling bubbles in the right order','सही रूप वाला बबल फोड़ो':'Pop the bubble with the correct form','60 सेकण्ड, 4 विकल्प, कॉम्बो!':'60 seconds, 4 options, combo!','नाम और रूप की जोड़ी बनाओ':'Pair the labels with the forms','पुं./स्त्री./नपुं. चुनो':'Pick masc./fem./neut.','रूप देखकर विभक्ति पहचानो':'Spot the case from the form','सारा डेटा आपकी PDF तालिकाओं से ही लिया गया है।':'All data comes from your PDF tables.','कक्षा':'Class','एकवचनम्':'Singular','द्विवचनम्':'Dual','बहुवचनम्':'Plural','प्रथमपुरुषः':'3rd person','मध्यमपुरुषः':'2nd person','उत्तमपुरुषः':'1st person','प्रथमा':'1st/Nominative','द्वितीया':'2nd/Accusative','तृतीया':'3rd/Instrumental','चतुर्थी':'4th/Dative','पञ्चमी':'5th/Ablative','षष्ठी':'6th/Genitive','सप्तमी':'7th/Locative','सम्बोधनम्':'Vocative','कर्मवाच्य लट्':'Passive present','विधिलिङ्':'Optative','लृट्':'Future','लङ्':'Past','लोट्':'Imperative','लिट्':'Perfect','लट्':'Present','परस्मैपदी':'Parasmaipadi','आत्मनेपदी':'Atmanepadi','लिङ्ग चुनो':'Pick the gender','कौन सी विभक्ति-वचन?':'which case and number?','अब:':'Now:','अगला स्तर':'next level','समाप्त!':'over!','अंक':'points','फिर खेलो':'Play again','होम':'Home','इस डिवाइस का लीडरबोर्ड':'Leaderboard (this device)','अभी कोई स्कोर नहीं। पहला खेल खेलो!':'No scores yet. Play the first game!','आवाज़:':'Sound:','चालू':'on','बंद':'off','सुधार-सूची':'Corrections','कारण':'Reason','अर्थ ↔ धातु':'meaning ↔ root','विभक्ति-वचन ↔ रूप':'case-number ↔ form','पाठ्य-पुस्तक: सारी तालिकाएँ PDF के अनुसार':'Textbook: all tables as per your PDF','सुधारा हुआ रूप (नीचे सूची देखें)':'corrected form (see list below)','नमस्ते!':'Hello!','मैं मोरू हूँ।':"I'm Moru.",'खेल चुनो!':'Pick a game!','कौन सा खेल खेलें?':'Which game shall we play?','शाबाश!':'Well done!','वाह वाह!':'Wow!','सही जवाब!':'Correct!','कमाल!':'Awesome!','ओह! ध्यान से':'Oops! Look carefully','फिर कोशिश करो':'Try again','लगभग!':'Almost!','एक बबल छूट गया!':'A bubble got away!','पूरा क्रम सही!':'Perfect order!','शानदार! तुम तो गुरु हो!':'Brilliant! You are a guru!','अच्छा प्रयास!':'Good try!','सबसे तेज़ खिलाड़ी कौन?':'Who is the fastest?','दोस्त':'friend'}
const rx=new RegExp('('+Object.keys(PH).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\u093E-\u094D\u0903\u0902])','g');
const org=new WeakMap();
function trN(n){const p=n.parentElement;if(!p||p.closest('.bub,.opt,.m,script,style'))return;if(org.has(n)&&org.get(n).out===n.data)return;let s=n.data,t=s.trim();if(!t)return;const o=s;let r=s;
 if(LANG!='hi'){const td=p.closest('td');const plain=p.closest('.chip,td,th,button');
  if(EX[t]&&!(td&&td.previousElementSibling)){r=LANG=='en'?s.replace(t,EX[t]):s.replace(t,t+' ('+EX[t]+')')}
  else if(!plain||p.closest('.gc')||p.closest('nav')){r=s.replace(rx,m=>LANG=='en'?PH[m]:m+' ('+PH[m]+')')}
  else if(p.closest('td')&&!p.closest('td').previousElementSibling&&PH[t])r=LANG=='en'?PH[t]:t+' ('+PH[t]+')'}
 org.set(n,{in:o,out:r});if(r!==s)n.data=r}
function trAll(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const a=[];while(n=w.nextNode())a.push(n);a.forEach(trN)}
const mo=new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(n=>{if(n.nodeType==3)trN(n);else if(n.nodeType==1)trAll(n)});if(m.type=='characterData')trN(m.target)})});
mo.observe($('#app'),{childList:true,subtree:true,characterData:true});
$('#lg').onclick=()=>{LANG=LANG=='both'?'hi':LANG=='hi'?'en':'both';try{localStorage.setItem('sl',LANG)}catch(e){}$('#lg').textContent=LANG=='both'?'🌐 हि+EN':LANG=='hi'?'🌐 हिन्दी':'🌐 English';stop();({h:home,b:book,l:board})[tab]();['header','nav'].forEach(s=>{const w=document.createTreeWalker(document.querySelector(s),NodeFilter.SHOW_TEXT);let n;const a=[];while(n=w.nextNode())a.push(n);a.forEach(n=>{if(org.has(n)){n.data=org.get(n).in;org.delete(n)}trN(n)})})};
home();trAll($('#app'));$('#lg').textContent=LANG=='both'?'🌐 हि+EN':LANG=='hi'?'🌐 हिन्दी':'🌐 English';
