// node check.js: translation lists are complete and left/right is never swapped
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+__dirname+'/www/index.html');
const r=await p.evaluate(()=>{const bad=[];for(const[k,l]of Object.entries(L)){if(l.r.length!==R_IDS.length||l.f.length!==8||l.k.length!==6)bad.push(k);for(const q in Q)if(l[q].length!==Q[q].length)bad.push(k+'.'+q)}
for(const[id,[v,dx,y]]of Object.entries(CENTRE))for(const s of dx?['L','R']:['']){const x=50+dx*(s?((s==='R')===(v==='front')?-1:1):0),got=placeAt(v,x,y),want=id+(s&&':'+s);if(got!==want)bad.push(want+' -> '+got);if(!onBody(x,y))bad.push(want+' off body')}
return bad});console.log(r.length?r:'ok');await b.close();process.exit(r.length?1:0)})()
