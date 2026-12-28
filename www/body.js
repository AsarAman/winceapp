// Geometry, region lookup and the eight living brushes. Body units: x 0-100 (centre 50), y 0-220.
const HALF=[[0,4],[6,5.5],[9.4,11],[9.6,18],[8.2,25],[5.4,30.5],[4.9,34],[5.4,38.5],[10,41.8],[17,44],[22.6,47.5],[25.6,54],[27.4,66],[29.6,79],[32.8,91],[36.4,104],[38.6,113.5],[41.4,118.5],[43.4,125],[43.6,132],[42,138.5],[39.2,140.5],[36.8,137],[35.3,129],[34.3,117],[31.2,105],[27.2,93],[23.8,80],[20.8,68],[18.8,60.5],[18.2,70],[16.4,82],[15.8,90],[17.4,99],[19.8,109],[20.7,120],[20,134],[17.6,149],[15.8,159],[16.4,169],[15.8,179],[12.8,192],[11.4,202],[13.6,209],[16,213.5],[12.5,216],[6.6,215.4],[5,209],[5.4,200],[4.6,188],[3.6,175],[4.6,161],[3.4,146],[1.8,130],[0,121]];
const OUT=(()=>{const p=HALF.map(([x,y])=>[50+x,y]).concat(HALF.slice(1,-1).reverse().map(([x,y])=>[50-x,y]));
  const n=p.length;let d=`M${p[0]}`;
  for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n],k=.17;
    d+=`C${b[0]+(c[0]-a[0])*k} ${b[1]+(c[1]-a[1])*k} ${c[0]-(e[0]-b[0])*k} ${c[1]-(e[1]-b[1])*k} ${c[0]} ${c[1]}`}
  return new Path2D(d+'Z')})();
const LINES={
 front:new Path2D('M46 47Q41 46 33 48.500M54 47Q59 46 67 48.500M50 52V69M36 66Q42 71.500 49 67M64 66Q58 71.500 51 67M42 78Q46 74 50 72Q54 74 58 78M50 91.500V94M36 104Q42 114 48 119M64 104Q58 114 52 119M36 156Q40 153 44 157M64 156Q60 153 56 157M36 165Q40 168 44 165M64 165Q60 168 56 165M44.500 17H47.500M52.500 17H55.500M47.500 25.500Q50 26.800 52.500 25.500M50 18.500L49 22H50.500'),
 back:new Path2D('M50 40V104M37 51Q44 57 43 68Q38 66 35 58M63 51Q56 57 57 68Q62 66 65 58M44 100Q50 106 56 100M50 106V119M33 121Q40 127 48.500 121M67 121Q60 127 51.500 121M36 161Q40 163 44 161M64 161Q60 163 56 161M38 185Q41 190 44 185M62 185Q59 190 56 185')};
const hitCtx=document.createElement('canvas').getContext('2d');hitCtx.lineWidth=3.5;
const onBody=(x,y)=>hitCtx.isPointInPath(OUT,x,y)||hitCtx.isPointInStroke(OUT,x,y);

// A place is "id" or "id:L"/"id:R" (the patient's own left and right).
function placeAt(v,x,y){
  const d=Math.abs(x-50),f=v==='front',side=(x<50)===f?'R':'L',s=id=>id+':'+side;
  if(y>=44&&y<143&&d>(y<60?17:y<75?19.4:y<90?21:24))return s(y<58?'shoulder':y<82?'upperarm':y<95?'elbow':y<112?'forearm':y<118.5?'wrist':'hand');
  if(y<33)return !f?'headback':y<13?'forehead':y<22?(d>5.5?s('temple'):'face'):d>3.5?s('jaw'):'jaw';
  if(y<43)return 'neck';
  const t=id=>d<4?id:s(id);
  if(y<122){
    if(f)return y<69?t('chest'):y<88?t('upperbelly'):y<106?t('lowerbelly'):d<8?'groin':s('hip');
    return y<66?t('upperback'):y<84?t('midback'):y<104?t('lowback'):d<3.5&&y<113?'tailbone':s('buttock');
  }
  return s(f?(y<151?'thigh':y<167?'knee':y<196?'shin':y<207?'ankle':'foot'):(y<151?'hamstring':y<167?'kneeback':y<196?'calf':y<207?'ankle':'heel'));
}
// Centres used by "Add a place by name": view, distance from centre (0 = middle), y
const CENTRE={forehead:['front',0,10],temple:['front',8,17],face:['front',0,18],jaw:['front',5,26],headback:['back',0,18],neck:['back',0,38],shoulder:['front',22,51],upperarm:['front',24.5,70],elbow:['front',28.5,88],forearm:['front',32.5,103],wrist:['front',36.5,115],hand:['front',39,126],chest:['front',10,58],upperbelly:['front',0,78],lowerbelly:['front',0,99],groin:['front',0,114],hip:['front',14,112],upperback:['back',9,55],midback:['back',0,75],lowback:['back',0,95],tailbone:['back',0,108],buttock:['back',10,114],thigh:['front',11,136],hamstring:['back',11,136],knee:['front',10,159],kneeback:['back',10,159],shin:['front',10,180],calf:['back',10,178],ankle:['front',8.5,201],foot:['front',10,212],heel:['back',9.5,212]};

const FEEL=['burn','stab','throb','elec','pins','ache','tight','numb'];
const COLOR={burn:'#ff7a2e',stab:'#ffffff',throb:'#ff3d63',elec:'#ffe14a',pins:'#7af0d2',ache:'#8b93ff',tight:'#5cc8ff',numb:'#cbbcc8'};
const TAU=Math.PI*2,h=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};

// Even spacing keeps each brush the same density however fast the finger moved.
function spread(strokes,q,step){
  const o=[];
  for(const k of strokes){if(k.q!==q)continue;const p=k.p;let carry=0;o.push([p[0],p[1]]);
    for(let i=2;i<p.length;i+=2){const dx=p[i]-p[i-2],dy=p[i+1]-p[i-1],L=Math.hypot(dx,dy);
      if(L>12){o.push([p[i],p[i+1]]);carry=0;continue}
      let a=step-carry;for(;a<=L;a+=step)o.push([p[i-2]+dx*a/L,p[i-1]+dy*a/L]);carry=L-(a-step)}}
  return o.length>260?o.filter((_,i)=>i%Math.ceil(o.length/260)===0):o;
}
const STEP={burn:1.7,stab:2.6,throb:3.4,elec:2.4,pins:1.6,ache:2.8,tight:5,numb:1.8};
const blob=(()=>{const c={};return col=>{if(c[col])return c[col];const e=document.createElement('canvas');e.width=e.height=64;const x=e.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(.45,col+'90');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,64,64);return c[col]=e}})();
const puff=(c,col,x,y,r)=>c.drawImage(blob(col),x-r,y-r,2*r,2*r);

const BRUSH={
  burn(c,P,s,t){
    c.globalAlpha=.35+.25*s;for(const[x,y]of P)puff(c,'#ff4d1a',x,y,4.5);c.globalAlpha=1;
    [['#f2371b',1],['#ff8a24',.68],['#ffe07a',.36]].forEach(([col,m])=>{c.fillStyle=col;c.beginPath();
      P.forEach(([x,y],i)=>{const u=h(i),w=(1.5+s)*m,H=(3.5+8*s)*m*(.55+.45*Math.sin(t*(5+3*u)+u*40)),b=Math.sin(t*4+u*20)*1.3*m;
        c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.9,y-H*.45,x+b,y-H);c.quadraticCurveTo(x+w*1.1,y-H*.4,x+w,y);c.quadraticCurveTo(x,y+w*1.5,x-w,y)});c.fill()})},
  stab(c,P,s,t){
    c.globalAlpha=.5;for(const[x,y]of P)puff(c,'#ff2d4d',x,y,3);c.globalAlpha=1;c.fillStyle='#fff';c.beginPath();
    P.forEach(([x,y],i)=>{const u=h(i+3),p=(t*1.15+(i%5)*.045)%1,e=p<.07?p/.07:Math.exp(-(p-.07)*4.5),a=u*TAU,L=(2+11*s)*(.22+.78*e)*(.6+.4*h(i+9)),w=.75,
      X=Math.cos(a),Y=Math.sin(a);c.moveTo(x+X*L,y+Y*L);c.lineTo(x-Y*w,y+X*w);c.lineTo(x-X*1.2,y-Y*1.2);c.lineTo(x+Y*w,y-X*w)});c.fill()},
  throb(c,P,s,t){
    const p=(t*1.12)%1,b=Math.exp(-(((p-.12)/.07)**2))+.65*Math.exp(-(((p-.36)/.08)**2));
    c.globalAlpha=.55+.45*b;for(const[x,y]of P)puff(c,'#ff3d63',x,y,(4+4*s)*(.75+.45*b));
    c.globalAlpha=1;c.fillStyle='#ff6f8b';c.beginPath();for(const[x,y]of P){const r=(1+1.6*s)*(.6+.7*b);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill();
    c.globalAlpha=Math.max(0,.6-p*.8);c.strokeStyle='#ffb3c1';c.lineWidth=.5;c.beginPath();P.forEach(([x,y],i)=>{if(i%3)return;const r=2+p*(6+7*s);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)});c.stroke();c.globalAlpha=1},
  elec(c,P,s,t){ // re-drawn about 2.5 times a second, below the flash rate that can trigger seizures
    const k=Math.floor(t*2.5),f=1-(t*2.5-k),J=2+5*s;c.lineJoin='miter';
    c.globalAlpha=.35;for(const[x,y]of P)puff(c,'#c79a00',x,y,3.4);
    for(const[col,w]of[['#ffd000',1.5],['#fffbe0',.55]]){c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=.45+.55*f;c.beginPath();
      let q=null;P.forEach(([x,y],i)=>{const X=x+(h(i+k*7)-.5)*J,Y=y+(h(i*3+k*5)-.5)*J;if(!q||Math.hypot(x-q[0],y-q[1])>12)c.moveTo(X,Y);else c.lineTo(X,Y);
        if(h(i*5+k)>.72-.2*s){const a=h(i+k)*TAU,l=3+6*s;c.lineTo(X+Math.cos(a)*l*.5+1,Y+Math.sin(a)*l*.5-1);c.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);c.moveTo(X,Y)}q=[x,y]});
      if(P.length<2)for(let j=0;j<5;j++){const a=h(j+k)*TAU;c.moveTo(P[0][0],P[0][1]);c.lineTo(P[0][0]+Math.cos(a)*J,P[0][1]+Math.sin(a)*J)}c.stroke()}
    c.globalAlpha=1},
  pins(c,P,s,t){
    const n=2+Math.round(3*s);for(let g=0;g<4;g++){const a=.5+.5*Math.sin(t*5+g*TAU/4);c.globalAlpha=.25+.75*a;c.fillStyle=g%2?'#e9fff8':'#7af0d2';c.beginPath();
      P.forEach(([x,y],i)=>{for(let j=0;j<n;j++){if((i+j)%4!==g)continue;const u=i*7+j,A=h(u)*TAU,R=h(u+5)*(2.5+3.5*s),r=.3+.5*a,X=x+Math.cos(A)*R,Y=y+Math.sin(A)*R;c.moveTo(X+r,Y);c.arc(X,Y,r,0,TAU)}});c.fill()}c.globalAlpha=1},
  ache(c,P,s,t){const b=.5+.5*Math.sin(t*1.5);c.globalAlpha=(.3+.4*s)*(.7+.3*b);P.forEach(([x,y],i)=>puff(c,i%2?'#8b93ff':'#5a55e0',x+Math.sin(t*.7+i)*.8,y,(5+5*s)*(.88+.16*b)));c.globalAlpha=1},
  tight(c,P,s,t){c.strokeStyle='#5cc8ff';P.forEach(([x,y],i)=>{for(let j=0;j<3;j++){const p=(t*.45+j/3+h(i)*.1)%1,r=(1-p)*(5+5*s)+.6;c.globalAlpha=Math.min(1,p*2.2);c.lineWidth=.35+p*1.1*(.5+s);c.beginPath();c.ellipse(x,y,r,r*.62,0,0,TAU);c.stroke()}});c.globalAlpha=1},
  numb(c,P,s,t){c.globalAlpha=.3+.25*s;for(const[x,y]of P)puff(c,'#8c7c8c',x,y,5);c.strokeStyle='#e3d6e0';c.lineWidth=.55;c.lineCap='butt';
    P.forEach(([x,y],i)=>{c.globalAlpha=.25+.6*Math.abs(Math.sin(t*.8+h(i)*9));c.beginPath();for(let j=0;j<2+2*s;j++){const X=x+(h(i*3+j)-.5)*8,Y=y+(h(i*5+j)-.5)*7;c.moveTo(X-1,Y+1);c.lineTo(X+1,Y-1)}c.stroke()});c.globalAlpha=1}
};
const ORDER=['numb','ache','throb','tight','pins','burn','elec','stab'];
function drawPain(c,strokes,s,v,t,gain=1){
  const on=strokes.filter(k=>k.v===v);
  for(const q of ORDER){const P=spread(on,q,STEP[q]);if(P.length)BRUSH[q](c,P,Math.min(1.15,(s[q]||5)/10*gain),t)}
}
function drawBody(c,v,col,rings){
  if(rings){c.strokeStyle=col.ring;c.lineJoin='round';for(const[w,a]of[[92,.3],[62,.5],[36,.7],[14,1]]){c.globalAlpha=a;c.lineWidth=w;c.stroke(OUT)}c.globalAlpha=1}
  c.fillStyle=col.skin;c.fill(OUT);
  c.save();c.clip(OUT);c.translate(3.4,1.5);c.fillStyle=col.shade;c.beginPath();c.rect(-20,-20,160,260);c.restore();
  c.save();c.clip(OUT);c.strokeStyle=col.shade;c.lineWidth=5;c.translate(1.2,.6);c.stroke(OUT);c.restore();
  c.strokeStyle=col.line;c.lineWidth=.6;c.lineCap='round';c.stroke(LINES[v]);
}
