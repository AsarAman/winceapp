{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const cap=window.Capacitor,native=!!cap?.isNativePlatform?.(),plug=cap?.Plugins||{};
const still=matchMedia('(prefers-reduced-motion: reduce)');
const KEY='wince-v1',copy=o=>JSON.parse(JSON.stringify(o));
const blank=()=>({id:null,at:null,strokes:[],s:{},since:'',how:'',pattern:'',worse:[],better:[],note:''});

/* Example: a back pain that travels down the left leg over five days */
function sample(){
  const now=new Date(),lines=[[52,92,51,97,48,101],[44,104,41,110,39.5,117],[39,124,38.5,132,39,142,40,152],[40.5,160,40,168,39.5,177,40.5,187],[41,196,41,205,39.5,212]];
  const join=(a,b)=>lines.slice(a,b).flat(),S=(q,p)=>({v:'back',q,p});
  const days=[[[S('ache',join(0,1))],{ache:4}],[[S('ache',join(0,2)),S('throb',lines[0])],{ache:5,throb:4}],[[S('ache',lines[0]),S('burn',join(0,3))],{ache:5,burn:6}],[[S('burn',join(0,3)),S('elec',join(2,4))],{burn:7,elec:7}],[[S('burn',join(0,4)),S('elec',join(1,4)),S('pins',lines[4])],{burn:7,elec:8,pins:5}]];
  return days.map(([strokes,s],i)=>{const d=new Date(now);d.setDate(d.getDate()-(4-i));return{...blank(),id:'x'+i,at:+d,strokes:copy(strokes),s,since:'days',how:'gradual',pattern:'comes',worse:['sitting','coughing'],better:['moving'],note:i===4?'I can’t sit through a meeting. Ibuprofen barely touches it.':''}})}

let st={entries:sample(),example:true,draft:null,lang:'en'};st.draft=copy(st.entries[4]);
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&Array.isArray(o.entries)&&o.draft)st=o}catch{}
const keep=()=>{try{if(!st.example)localStorage.setItem(KEY,JSON.stringify(st));else localStorage.removeItem(KEY)}catch{}};
let tab='paint',view='back',feel='elec',zoom='all',erasing=false,sel=st.entries.at(-1)?.id??null,playing=false,flip=null,undo=[],rehearse=null,dirty=true;
if(!st.example)view=st.draft.strokes[0]?.v||'front';
const shown=()=>tab==='paint'?st.draft:st.entries.find(e=>e.id===sel)||null;
const day=(ms,o={day:'numeric',month:'short'})=>new Date(ms).toLocaleDateString(undefined,o);

/* Stage */
const cv=$('body'),cx=cv.getContext('2d'),bg=document.createElement('canvas');
const BOX={all:[4,0,92,219],head:[30,0,40,50],torso:[18,36,64,92],arms:[2,40,96,102],legs:[24,104,52,114]};
let W=0,H=0,D=1,T={k:1,x:0,y:0},goal=T,custom=null;
const col=()=>{const g=getComputedStyle(document.documentElement),o={},p=document.createElement('i');document.body.append(p);for(const k of['ring','skin','shade','line']){p.style.color=`var(--${k})`;o[k]=getComputedStyle(p).color}p.remove();return o};
let C=col();
function fit(){const[x,y,w,h2]=BOX[zoom],top=zoom==='all'?22:60,bot=20,k=Math.min((W-(W<520?130:40))/w*(zoom==='all'?1.4:1),(H-top-bot)/h2);
  goal=custom||{k,x:W/2-(x+w/2)*k,y:top+(H-top-bot)/2-(y+h2/2)*k}}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=bg.width=Math.round(W*D);cv.height=bg.height=Math.round(H*D);fit();T={...goal};dirty=true}
const set=(c,o=T)=>c.setTransform(D*o.k,0,0,D*o.k,D*o.x,D*o.y);
function sides(){const f=view==='front',a=T.x+11*T.k,b=T.x+89*T.k;$('sideL').textContent=f?'Your right':'Your left';$('sideR').textContent=f?'Your left':'Your right';
  for(const[e,x]of[[$('sideL'),Math.max(44,Math.min(a,T.x+27*T.k-34))],[$('sideR'),Math.min(W-44,Math.max(b,T.x+73*T.k+36))]]){e.style.left=x+'px';e.style.top=T.y+143*T.k+'px';e.hidden=zoom!=='all'||!!custom}}
function frame(ms){
  requestAnimationFrame(frame);if(document.hidden||!W)return;
  const m=still.matches&&!playing,t=m?.72:ms/1000;
  const dx=Math.abs(goal.k-T.k)+Math.abs(goal.x-T.x)+Math.abs(goal.y-T.y);
  if(dx>.05){const e=still.matches||custom?1:.2;for(const k in T)T[k]+=(goal[k]-T[k])*e;dirty=true}
  if(dirty){const b=bg.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,bg.width,bg.height);set(b);drawBody(b,view,C,true);sides();dirty=false}
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(bg,0,0);
  const e=shown();if(e){set(cx);if(flip?.from){const p=Math.min(1,(ms-flip.t0)/350);if(p<1){cx.save();drawPain(cx,flip.from.strokes,flip.from.s,view,t,1-p);cx.restore()}}drawPain(cx,e.strokes,e.s,view,t,playing?1.2:1)}
  if(tab==='paint'&&(Math.round(ms/16)%3===0||still.matches))tiles(t);
}
const CL=[[34,33,42,29,50,31,58,28,66,33]];
function tiles(t){document.querySelectorAll('#tray canvas').forEach((c,i)=>{const r=c.clientWidth;if(!r)return;const w=Math.round(r*D),hh=Math.round(c.clientHeight*D);if(c.width!==w||c.height!==hh){c.width=w;c.height=hh}
  const x=c.getContext('2d'),k=hh/31;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,hh);x.setTransform(k,0,0,k,w/2-50*k,-14.5*k);const q=FEEL[i];drawPain(x,[{v:'b',q,p:CL[0]}],{[q]:Math.max(5,st.draft.s[q]||6)},'b',t)})}
function thumb(c,e){const w=152,hh=224;c.width=w;c.height=hh;const x=c.getContext('2d'),k=hh/222,v=e.strokes.filter(k=>k.v==='back').length>=e.strokes.length/2?'back':'front';x.setTransform(k,0,0,k,w/2-50*k,0);drawBody(x,v,{...C,skin:'#7a4672',shade:'#693a63',line:'#9a6791'});drawPain(x,e.strokes,e.s,v,.72)}

/* Painting */
const ptr=new Map();let cur=null,pinch=null;
const at=ev=>{const r=cv.getBoundingClientRect();return[ev.clientX-r.left,ev.clientY-r.top]};
const toBody=([x,y])=>[+((x-T.x)/T.k).toFixed(1),+((y-T.y)/T.k).toFixed(1)];
const mark=()=>{undo.push(JSON.stringify([st.draft.strokes,st.draft.s]));if(undo.length>60)undo.shift()};
function own(){if(!st.example)return;st={...st,entries:[],example:false,draft:blank()};sel=null;undo=[]}
function rub(x,y){const R=22/T.k+1;st.draft.strokes=st.draft.strokes.flatMap(k=>{if(k.v!==view)return[k];const o=[];let p=[];for(let i=0;i<k.p.length;i+=2)if(Math.hypot(k.p[i]-x,k.p[i+1]-y)<R){if(p.length)o.push({...k,p});p=[]}else p.push(k.p[i],k.p[i+1]);if(p.length)o.push({...k,p});return o})}
cv.addEventListener('pointerdown',ev=>{if(tab!=='paint')return;cv.setPointerCapture(ev.pointerId);ptr.set(ev.pointerId,at(ev));
  if(ptr.size===2){if(cur){const u=undo.pop();if(u)[st.draft.strokes,st.draft.s]=JSON.parse(u);cur=null}const[a,b]=[...ptr.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2],o:{...T}};return}
  const[x,y]=toBody(at(ev));if(!erasing&&!onBody(x,y))return;
  if(erasing){if(st.example)return;mark();cur={erase:1};rub(x,y)}
  else{own();mark();st.draft.s[feel]??=+$('str').value;cur={v:view,q:feel,p:[x,y]};st.draft.strokes.push(cur)}
  sync()});
cv.addEventListener('pointermove',ev=>{if(!ptr.has(ev.pointerId))return;ptr.set(ev.pointerId,at(ev));
  if(pinch&&ptr.size>1){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],k=Math.max(1,Math.min(14,pinch.o.k*d/pinch.d)),r=k/pinch.o.k;custom={k,x:m[0]-(pinch.m[0]-pinch.o.x)*r,y:m[1]-(pinch.m[1]-pinch.o.y)*r};fit();chrome();return}
  if(!cur)return;for(const e of ev.getCoalescedEvents?.()||[ev]){const[x,y]=toBody(at(e));if(cur.erase){rub(x,y);continue}
    const n=cur.p.length;if(Math.hypot(x-cur.p[n-2],y-cur.p[n-1])<1)continue;
    if(onBody(x,y)){if(Math.hypot(x-cur.p[n-2],y-cur.p[n-1])>11){cur={v:view,q:feel,p:[x,y]};st.draft.strokes.push(cur)}else cur.p.push(x,y)}}});
const lift=ev=>{ptr.delete(ev.pointerId);if(ptr.size<2)pinch=null;if(cur&&!ptr.size){cur=null;tidy();keep();sync()}};
cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
const tidy=()=>{for(const q in st.draft.s)if(!st.draft.strokes.some(k=>k.q===q))delete st.draft.s[q]};

/* Sound and vibration: each feeling has a rhythm you can hear */
let ac,out,nb,timers=[];
const tone=(a,b,d,type,v)=>{const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+d);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(out);o.start();o.stop(n+d)};
const swell=(a,b,d,type,v)=>{const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(a,n);o.frequency.linearRampToValueAtTime(b,n+d);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+d*.6);g.gain.linearRampToValueAtTime(.0001,n+d);o.connect(g).connect(out);o.start();o.stop(n+d)};
const hiss=(d,f,v)=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime;s.buffer=nb;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(q).connect(g).connect(out);s.start(n,Math.random());s.stop(n+d)};
const buzz=ms=>{if(native&&plug.Haptics)plug.Haptics.vibrate({duration:ms}).catch(()=>{});else try{navigator.vibrate?.(ms)}catch{}};
const SOUND={burn:[95,v=>hiss(.05+Math.random()*.12,900+Math.random()*2600,v*.5),25],stab:[870,v=>{tone(2400,300,.13,'sawtooth',v*.22);hiss(.05,5000,v*.5)},70],throb:[893,v=>{tone(95,42,.2,'sine',v);setTimeout(()=>playing&&tone(80,38,.18,'sine',v*.6),215)},150],elec:[400,v=>{for(let i=0;i<4;i++)setTimeout(()=>playing&&tone(120+Math.random()*900,90,.035,'square',v*.16),i*32)},110],pins:[70,v=>Math.random()<.75&&tone(2500+Math.random()*2500,2300,.03,'sine',v*.13),12],ache:[2600,v=>{swell(82,78,2.8,'triangle',v*.6);swell(123,116,2.8,'sine',v*.3)},420],tight:[2200,v=>swell(110,330,2.1,'triangle',v*.3),600],numb:[1500,v=>{hiss(1.6,160,v*.7)},40]};
function stop(){if(playing)try{navigator.vibrate?.(0)}catch{}
  playing=false;timers.forEach(clearInterval);timers=[];const b=$('play');if(b){b.textContent=playTxt();b.setAttribute('aria-pressed',false)}}
const playTxt=()=>native?'Hear and feel it':'Hear it';
function play(){
  if(playing)return stop();const e=shown(),u=e&&used(e);if(!u?.length)return;
  try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();if(!out){out=ac.createDynamicsCompressor();out.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch{ac=null}
  playing=true;$('play').textContent='Stop';$('play').setAttribute('aria-pressed',true);
  u.forEach((q,i)=>{const[ms,f,vib]=SOUND[q],go=()=>{if(document.hidden)return;if(ac)f(.15+.6*e.s[q]/10);if(!i)buzz(Math.round(vib*(.5+e.s[q]/10)))};go();timers.push(setInterval(go,ms))});
  timers.push(setTimeout(stop,12000))}
document.addEventListener('visibilitychange',()=>document.hidden&&stop());

/* Controls */
$('tray').innerHTML=FEEL.map((q,i)=>`<button data-q="${q}"><canvas aria-hidden="true"></canvas>${L.en.f[i]}</button>`).join('');
$('tray').onclick=e=>{const b=e.target.closest('button');if(!b)return;feel=b.dataset.q;erasing=false;b.scrollIntoView({inline:'nearest',block:'nearest'});sync()};
$('zoom').innerHTML=[['all','Whole'],['head','Head'],['torso','Torso'],['arms','Arms'],['legs','Legs']].map(([k,n])=>`<button data-z="${k}">${n}</button>`).join('');
$('zoom').onclick=e=>{const z=e.target.dataset.z;if(z){zoom=z;custom=null;fit();dirty=true;chrome()}};
const turn=v=>{view=v;dirty=true;chrome()};
$('vFront').onclick=()=>turn('front');$('vBack').onclick=()=>turn('back');
$('undo').onclick=()=>{const u=undo.pop();if(u){[st.draft.strokes,st.draft.s]=JSON.parse(u);keep();sync()}};
$('erase').onclick=()=>{erasing=!erasing;sync()};
$('byName').innerHTML='<option value="">By name</option>'+R_IDS.flatMap((id,i)=>CENTRE[id][1]?[[id+':L','left'],[id+':R','right']].map(([p,s])=>`<option value="${p}">${L.en.r[i]}, ${s}</option>`):[`<option value="${id}">${L.en.r[i]}</option>`]).join('');
$('byName').onchange=e=>{const v=e.target.value;e.target.value='';if(!v)return;const[id,s]=v.split(':'),[w,dx,y]=CENTRE[id];own();mark();const x=50+dx*(s?((s==='R')===(w==='front')?-1:1):0);st.draft.s[feel]??=+$('str').value;st.draft.strokes.push({v:w,q:feel,p:[x-1.5,y,x+1.5,y+.5]});view=w;dirty=true;keep();sync()};
$('str').oninput=e=>{if(st.draft.s[feel]!=null)st.draft.s[feel]=+e.target.value;label();if(!st.example)keep()};
$('fresh').onclick=()=>{own();mark();st.draft=blank();keep();sync()};
function label(){$('strName').textContent=L.en.f[FEEL.indexOf(feel)];$('strVal').textContent=$('str').value+'/10';$('str').setAttribute('aria-label','Strength of '+$('strName').textContent)}
function chrome(){$('vFront').setAttribute('aria-pressed',view==='front');$('vBack').setAttribute('aria-pressed',view==='back');document.querySelectorAll('#zoom button').forEach(b=>b.setAttribute('aria-pressed',!custom&&b.dataset.z===zoom))}
function sync(){
  chrome();document.querySelectorAll('#tray button').forEach(b=>b.setAttribute('aria-pressed',!erasing&&b.dataset.q===feel));
  $('erase').setAttribute('aria-pressed',erasing);$('undo').disabled=!undo.length;$('str').value=st.draft.s[feel]??$('str').value;label();
  $('hint').textContent=st.example?'This is an example. Touch the body to paint yours.':st.draft.strokes.length?'':'Pick a feeling, then paint where it hurts.';
  $('next').disabled=!st.draft.strokes.length;$('next').style.opacity=st.draft.strokes.length?1:.45}
function go(t){stop();endFlip();endTalk();tab=t;document.body.classList.toggle('look',t!=='paint');for(const v of['paint','show','diary'])$(v).hidden=v!==t;document.querySelectorAll('nav button').forEach(b=>b.dataset.t===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(t!=='paint'){zoom='all';custom=null;face()}if(t==='show')show();if(t==='diary')diary();sync();size()}
const face=()=>{const e=shown();if(e?.strokes.length&&!e.strokes.some(k=>k.v===view))turn(e.strokes[0].v)};
document.querySelector('nav').onclick=e=>e.target.dataset.t&&go(e.target.dataset.t);

/* Details */
const QS=[['since','When did it start?'],['how','How did it begin?'],['pattern','What is it like through the day?'],['worse','What makes it worse?'],['better','What makes it better?']];
const chips=()=>{$('qs').innerHTML=QS.map(([k,t])=>`<fieldset><legend>${t}</legend><div class="chips">${Q[k].map(i=>`<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${[].concat(st.draft[k]).includes(i)}">${word('en',k,i)}</button>`).join('')}</div></fieldset>`).join('')};
$('qs').onclick=e=>{const{k,i}=e.target.dataset;if(!k)return;const d=st.draft;
  if(Array.isArray(d[k])){d[k]=d[k].includes(i)?d[k].filter(x=>x!==i):[...d[k],i];if(k==='better')d[k]=i==='nothing'?d[k].filter(x=>x==='nothing'):d[k].filter(x=>x!=='nothing')}else d[k]=d[k]===i?'':i;
  document.querySelectorAll('#qs button').forEach(b=>b.setAttribute('aria-pressed',[].concat(d[b.dataset.k]).includes(b.dataset.i)));keep()};
$('next').onclick=()=>{chips();$('note').value=st.draft.note;$('sheet').showModal();$('sheet').scrollTop=0};
$('note').oninput=e=>{st.draft.note=e.target.value;keep()};
$('save').onclick=()=>{const d=st.draft;if(!d.id){d.id='e'+Date.now();d.at=Date.now()}
  const i=st.entries.findIndex(e=>e.id===d.id);i<0?st.entries.push(copy(d)):st.entries[i]=copy(d);sel=d.id;if(!st.example)st.draft=blank();undo=[];keep();setTimeout(()=>go('show'))};

/* Show */
const secs=s=>s.split(/\s+/).length/2.6;
function rows(e,l){const o=used(e).map(q=>[`${L[l].f[FEEL.indexOf(q)]} ${e.s[q]}/10`,placesOf(e.strokes.filter(k=>k.q===q)).map(p=>place(l,p)).join(L[l].rtl?'، ':', ')]);
  Object.keys(Q).forEach((k,i)=>{const v=[].concat(e[k]).filter(Boolean);if(v.length)o.push([L[l].k[i],v.map(x=>word(l,k,x)).join(L[l].rtl?'، ':', ')])});if(e.note)o.push([L[l].k[5],e.note]);return o}
let saver=null,saveMsg='';window.claude?.use?.('downloads').then(d=>{saver=d;if(tab==='show')show()});
const canSave=()=>native||saver||!window.claude;
function show(){
  const e=shown(),v=$('show');if(!e){v.innerHTML='<h2>Nothing to show yet</h2><p class="rest">Paint your pain and save it. Your opening line and doctor card appear here.</p><div class="row"><button class="go" id="toP">Paint my pain</button></div>';$('toP').onclick=()=>go('paint');return}
  const o=opening(e),s=secs(o),f=flag(e),l=st.lang,max=14;
  v.innerHTML=`${f?`<div class="warn"><b>${f[0]}</b>${f[1]} Emergency numbers: 911, 999 or 112, depending on your country.</div>`:''}
  <p class="say" id="say">${o.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</p>
  <div class="clock"><i id="bar" style="width:${Math.min(100,s/max*100)}%"></i><u style="left:${11/max*100}%"></u></div>
  <div class="cap"><span>Takes about ${Math.round(s)} seconds to say</span><span>In one study, doctors who cut in typically did so after 11</span></div>
  <div class="row"><button class="go" id="play" aria-pressed="false">${playTxt()}</button><button class="quiet" id="talk">Practise saying it</button></div>
  <p class="rest">${esc(rest(e))}</p>
  <div class="langs" role="group" aria-label="Card language">${Object.entries(L).map(([k,x])=>`<button data-l="${k}" lang="${k}" aria-pressed="${k===l}">${x.name}</button>`).join('')}</div>
  <dl lang="${l}" dir="${L[l].rtl?'rtl':'ltr'}">${rows(e,l).map(([a,b])=>`<dt>${esc(a)}</dt><dd dir="auto">${esc(b)}</dd>`).join('')}</dl>
  <div class="row">${canSave()?`<button class="quiet" id="img">${native?'Share picture':'Save picture'}</button>`:''}<button class="quiet" id="txt">Copy text</button><button class="quiet" id="edit">Edit</button></div>
  <p class="fine" id="msg" role="status">${saveMsg}</p>
  <p class="fine">Wince describes pain. It doesn’t diagnose it. Translations haven’t been checked by a clinician.${st.example?' You are looking at a made-up example.':''}</p>`;
  $('play').onclick=play;$('talk').onclick=talk;
  v.querySelector('.langs').onclick=x=>{if(x.target.dataset.l){st.lang=x.target.dataset.l;keep();const y=v.scrollTop;stop();endTalk();show();v.scrollTop=y}};
  $('txt').onclick=async()=>{const t=[o,rest(e),'',...rows(e,l).map(r=>r.join(': '))].join('\n');try{await navigator.clipboard.writeText(t);say('Copied.')}catch{say('Copying is blocked here. Select the text instead.')}};
  $('edit').onclick=()=>{st.draft=copy(e);undo=[];go('paint')};if($('img'))$('img').onclick=()=>picture(e)}
const say=t=>{if($('msg'))$('msg').textContent=t};
function endTalk(){if(rehearse){cancelAnimationFrame(rehearse);rehearse=null;$('say')?.classList.remove('on');if($('talk'))$('talk').textContent='Practise saying it';if($('bar'))$('bar').style.width=Math.min(100,secs(opening(shown()))/14*100)+'%'}}
function talk(){if(rehearse)return endTalk();stop();const w=[...$('say').children],T0=performance.now(),d=w.length/2.6;$('say').classList.add('on');$('talk').textContent='Stop';$('show').scrollTop=0;
  const f=n=>{const s=(n-T0)/1000;w.forEach((x,i)=>x.classList.toggle('hit',i<=s*2.6));$('bar').style.width=Math.min(s,d)/14*100+'%';if(s>d+.8)return endTalk();rehearse=requestAnimationFrame(f)};rehearse=requestAnimationFrame(f)}
async function picture(e){
  const l=st.lang,x=L[l],c=document.createElement('canvas');c.width=1200;const g=c.getContext('2d'),font=(w,s)=>g.font=`${w} ${s}px Gabarito,system-ui,sans-serif`;
  const wrap=(t,w)=>{const o=[];let a='';for(const k of t.split(' ')){const n=a?a+' '+k:k;if(g.measureText(n).width>w&&a){o.push(a);a=k}else a=n}return[...o,a]};
  font(650,34);const R=rows(e,l).map(([a,b])=>[wrap(a,370),wrap(b,650)]);const o=l==='en'?opening(e):x.title;font(750,58);const head=wrap(o,1080);
  const rh=R.reduce((s,r)=>s+Math.max(r[0].length,r[1].length)*44+18,0);c.height=940+head.length*64+60+rh+110;
  g.fillStyle='#2e0f2e';g.fillRect(0,0,1200,c.height);g.save();g.beginPath();g.rect(0,0,1200,900);g.clip();g.fillStyle='#ff9b85';g.fillRect(0,0,1200,900);
  ['front','back'].forEach((v,i)=>{g.save();g.translate(330+i*540-50*3.75,42);g.scale(3.75,3.75);drawBody(g,v,{ring:'#f98570',skin:'#35123a',shade:'#280b2d',line:'#6b3767'});drawPain(g,e.strokes,e.s,v,.72);g.restore()});
  g.fillStyle='#2e0f2e';font(650,30);g.fillText('Front',60,60);g.textAlign='right';g.fillText('Back',1140,60);g.restore();
  g.direction=x.rtl?'rtl':'ltr';g.textAlign='start';const X=x.rtl?1140:60,X2=x.rtl?730:470;let y=985;g.fillStyle='#ffe14a';font(750,58);for(const t of head){g.fillText(t,X,y);y+=64}y+=30;
  for(const[a,b]of R){font(500,34);g.fillStyle='#dcb3bd';a.forEach((t,i)=>g.fillText(t,X,y+i*44));font(650,34);g.fillStyle='#ffe6de';g.textAlign=x.rtl?'right':'left';g.direction=x.rtl&&/[\u0600-\u06ff]/.test(b[0])?'rtl':'ltr';b.forEach((t,i)=>g.fillText(t,X2,y+i*44));g.direction=x.rtl?'rtl':'ltr';g.textAlign='start';y+=Math.max(a.length,b.length)*44+18}
  g.direction='ltr';g.textAlign='left';font(500,28);g.fillStyle='#dcb3bd';g.fillText('Wince, '+day(e.at,{day:'numeric',month:'long',year:'numeric'}),60,c.height-44);
  const name='wince-pain.png';
  try{
    if(native){const u=c.toDataURL('image/png').split(',')[1],f=await plug.Filesystem.writeFile({path:name,data:u,directory:'CACHE'});await plug.Share.share({title:x.title,files:[f.uri]});return}
    const b=await new Promise(r=>c.toBlob(r,'image/png'));
    if(saver)await saver.save({filename:name,data:b});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
    say('Picture ready.')}catch{say('The picture wasn’t saved.')}}

/* Diary */
function change(a,b){
  if(!a)return'Your first entry. Paint again tomorrow and Wince will show what moved.';
  const pa=placesOf(a.strokes),pb=placesOf(b.strokes),add=pb.filter(p=>!pa.includes(p)),gone=pa.filter(p=>!pb.includes(p)),o=[];
  if(add.length)o.push('It reached '+list(add.slice(-2).map(my))+'.');if(gone.length)o.push('It left '+list(gone.slice(0,2).map(my))+'.');
  const d=used(b).filter(q=>a.s[q]&&a.s[q]!==b.s[q]).map(q=>`${L.en.f[FEEL.indexOf(q)]} went from ${a.s[q]} to ${b.s[q]}.`),n=used(b).filter(q=>!a.s[q]).map(q=>L.en.f[FEEL.indexOf(q)].toLowerCase());
  if(n.length)o.push('New: '+list(n)+'.');return[...o,...d].join(' ')||'Same places, same strength.'}
function diary(){
  const v=$('diary'),E=[...st.entries].sort((a,b)=>a.at-b.at);
  if(!E.length){v.innerHTML='<h2>Your diary is empty</h2><p class="rest">Save a painting each day. Then play them back to back and watch the pain move, grow or fade.</p><div class="row"><button class="quiet" id="ex">See the example</button><button class="go" id="toP">Paint today</button></div>';
    $('toP').onclick=()=>go('paint');$('ex').onclick=()=>{const d=st.draft;if(d.strokes.length){go('paint');return}st={entries:sample(),example:true,draft:null,lang:st.lang};st.draft=copy(st.entries[4]);sel='x4';go('diary')};return}
  if(!E.some(e=>e.id===sel))sel=E.at(-1).id;const i=E.findIndex(e=>e.id===sel);
  v.innerHTML=`<p class="change" id="chg" aria-live="polite"></p><div id="strip">${E.map(e=>`<button data-e="${esc(e.id)}"><canvas aria-hidden="true"></canvas>${esc(day(e.at))}</button>`).join('')}</div>
  <div class="row"><button class="go" id="flip">Play the days</button><button class="quiet" id="open">Show this one</button><button class="quiet" id="del">Delete</button></div>
  <p class="fine">${st.example?'Made-up example: back pain travelling down a leg over five days. It clears when you paint your own.':'Saved only on this device. Clearing browser or app data erases it.'}</p>`;
  v.querySelectorAll('#strip canvas').forEach((c,j)=>thumb(c,E[j]));
  const pick=j=>{const from=shown();sel=E[j].id;face();if(flip)Object.assign(flip,{from,t0:performance.now()});$('chg').textContent=change(E[j-1],E[j]);v.querySelectorAll('#strip button').forEach((b,n)=>{b.setAttribute('aria-pressed',n===j);if(n===j){const s=$('strip');s.scrollLeft=b.offsetLeft-s.clientWidth/2+38}})};pick(i);
  $('strip').onclick=e=>{const b=e.target.closest('button');if(b){endFlip();pick(E.findIndex(x=>x.id===b.dataset.e))}};
  $('flip').onclick=()=>{if(flip)return endFlip();if(E.length<2){$('chg').textContent='Save a second day to play them back.';return}let j=0;flip={};pick(0);$('flip').textContent='Stop';flip.id=setInterval(()=>{if(++j>=E.length)return endFlip();pick(j)},1500)};
  $('open').onclick=()=>go('show');
  let arm=0;$('del').onclick=e=>{if(!arm){arm=1;e.target.textContent='Really delete?';setTimeout(()=>{arm=0;if(e.target.isConnected)e.target.textContent='Delete'},3000);return}endFlip();st.entries=st.entries.filter(x=>x.id!==sel);if(st.draft.id===sel)st.draft=blank();if(st.example&&!st.entries.length){st.example=false;st.draft=blank()}sel=null;keep();diary()}}
function endFlip(){if(flip){clearInterval(flip.id);flip=null;if($('flip'))$('flip').textContent='Play the days'}}

const ro=new ResizeObserver(size);ro.observe(cv);
const recolour=()=>{C=col();dirty=true};matchMedia('(prefers-color-scheme: dark)').addEventListener('change',recolour);
const mo=new MutationObserver(recolour);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
go('paint');requestAnimationFrame(frame);
document.querySelector('#tray [aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'});
}
