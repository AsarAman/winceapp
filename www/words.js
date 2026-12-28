// Every translated list follows the order of the English keys.
const R_IDS=['forehead','temple','face','jaw','headback','neck','shoulder','upperarm','elbow','forearm','wrist','hand','chest','upperbelly','lowerbelly','groin','hip','upperback','midback','lowback','tailbone','buttock','thigh','hamstring','knee','kneeback','shin','calf','ankle','foot','heel'];
const Q={since:['today','days','weeks','months','years'],how:['sudden','gradual'],pattern:['constant','comes','moving','night'],
 worse:['sitting','standing','walking','bending','lying','coughing','breathing','eating','touch','cold'],
 better:['rest','moving','heat','ice','medicine','stretching','lying','nothing']};
const L={
en:{name:'English',tts:'en',sides:['left','right','both sides'],
 r:'Forehead|Temple|Face|Jaw|Back of the head|Neck|Shoulder|Upper arm|Elbow|Forearm|Wrist|Hand|Chest|Upper belly|Lower belly|Groin|Hip|Upper back|Middle back|Lower back|Tailbone|Buttock|Thigh|Back of the thigh|Knee|Back of the knee|Shin|Calf|Ankle|Foot|Heel',
 f:'Burning|Stabbing|Throbbing|Electric|Pins and needles|Dull ache|Squeezing|Numb',
 since:'Today|A few days ago|A few weeks ago|A few months ago|Over a year ago',how:'Suddenly|Gradually',pattern:'All the time|Comes and goes|Only when I move|Worse at night',
 worse:'Sitting|Standing|Walking|Bending or lifting|Lying down|Coughing|Deep breaths|Eating|Being touched|Cold',better:'Rest|Moving|Heat|Ice|Painkillers|Stretching|Lying down|Nothing so far',
 k:['Started','How it began','Pattern','Makes it worse','Makes it better','Note'],title:'My pain'},
es:{name:'Español',tts:'es',sides:['izquierda','derecha','ambos lados'],
 r:'Frente|Sien|Cara|Mandíbula|Parte posterior de la cabeza|Cuello|Hombro|Brazo|Codo|Antebrazo|Muñeca|Mano|Pecho|Abdomen superior|Abdomen inferior|Ingle|Cadera|Espalda alta|Espalda media|Zona lumbar|Cóccix|Glúteo|Muslo|Parte posterior del muslo|Rodilla|Parte posterior de la rodilla|Espinilla|Pantorrilla|Tobillo|Pie|Talón',
 f:'Ardor|Punzante|Pulsátil|Eléctrico|Hormigueo|Dolor sordo|Opresivo|Entumecimiento',
 since:'Hoy|Hace unos días|Hace unas semanas|Hace unos meses|Hace más de un año',how:'De repente|Poco a poco',pattern:'Todo el tiempo|Va y viene|Solo al moverme|Peor por la noche',
 worse:'Estar sentado|Estar de pie|Caminar|Agacharse o levantar peso|Acostarse|Toser|Respirar hondo|Comer|El contacto|El frío',better:'Reposo|Moverse|Calor|Hielo|Analgésicos|Estirarse|Acostarse|Nada por ahora',
 k:['Empezó','Cómo empezó','Patrón','Empeora con','Mejora con','Nota'],title:'Mi dolor'},
fr:{name:'Français',tts:'fr',sides:['gauche','droite','des deux côtés'],
 r:'Front|Tempe|Visage|Mâchoire|Arrière de la tête|Cou|Épaule|Haut du bras|Coude|Avant-bras|Poignet|Main|Poitrine|Haut du ventre|Bas du ventre|Aine|Hanche|Haut du dos|Milieu du dos|Bas du dos|Coccyx|Fesse|Cuisse|Arrière de la cuisse|Genou|Arrière du genou|Tibia|Mollet|Cheville|Pied|Talon',
 f:'Brûlure|Coup de poignard|Pulsatile|Décharge électrique|Fourmillements|Douleur sourde|Serrement|Engourdissement',
 since:'Aujourd’hui|Il y a quelques jours|Il y a quelques semaines|Il y a quelques mois|Il y a plus d’un an',how:'Soudainement|Progressivement',pattern:'Tout le temps|Va et vient|Seulement en bougeant|Pire la nuit',
 worse:'Position assise|Position debout|Marcher|Se pencher ou soulever|Position allongée|Tousser|Respirer à fond|Manger|Le toucher|Le froid',better:'Repos|Bouger|Chaleur|Glace|Antidouleurs|Étirements|Position allongée|Rien pour l’instant',
 k:['Début','Mode de début','Rythme','Aggravé par','Soulagé par','Note'],title:'Ma douleur'},
ar:{name:'العربية',tts:'ar',rtl:1,sides:['يسار','يمين','الجانبان'],
 r:'الجبهة|الصدغ|الوجه|الفك|مؤخرة الرأس|الرقبة|الكتف|العضد|المرفق|الساعد|الرسغ|اليد|الصدر|أعلى البطن|أسفل البطن|أعلى الفخذ من الداخل|الورك|أعلى الظهر|منتصف الظهر|أسفل الظهر|العصعص|الأرداف|الفخذ|خلف الفخذ|الركبة|خلف الركبة|مقدمة الساق|ربلة الساق|الكاحل|القدم|الكعب',
 f:'حرقان|طعن|نبض|كهرباء|تنميل ووخز|ألم خفيف مستمر|ضغط|خدر',
 since:'اليوم|منذ بضعة أيام|منذ بضعة أسابيع|منذ بضعة أشهر|منذ أكثر من سنة',how:'فجأة|تدريجيًا',pattern:'طوال الوقت|يأتي ويذهب|عند الحركة فقط|أسوأ في الليل',
 worse:'الجلوس|الوقوف|المشي|الانحناء أو رفع الأشياء|الاستلقاء|السعال|التنفس العميق|الأكل|اللمس|البرد',better:'الراحة|الحركة|الحرارة|الثلج|المسكنات|التمدد|الاستلقاء|لا شيء حتى الآن',
 k:['بدأ','كيف بدأ','النمط','يزداد مع','يتحسن مع','ملاحظة'],title:'ألمي'},
hi:{name:'हिन्दी',tts:'hi',sides:['बायाँ','दायाँ','दोनों तरफ़'],
 r:'माथा|कनपटी|चेहरा|जबड़ा|सिर का पिछला हिस्सा|गर्दन|कंधा|ऊपरी बाँह|कोहनी|कोहनी से कलाई तक|कलाई|हाथ|छाती|पेट का ऊपरी हिस्सा|पेट का निचला हिस्सा|जाँघ और पेट का जोड़|कूल्हा|पीठ का ऊपरी हिस्सा|पीठ का बीच|कमर|रीढ़ का निचला सिरा|नितंब|जाँघ|जाँघ का पिछला हिस्सा|घुटना|घुटने का पिछला हिस्सा|पैर का अगला हिस्सा|पिंडली|टखना|पैर का पंजा|एड़ी',
 f:'जलन|चुभता हुआ|धड़कता हुआ|बिजली जैसा|झुनझुनी|हल्का लगातार दर्द|जकड़न|सुन्नपन',
 since:'आज|कुछ दिन पहले|कुछ हफ़्ते पहले|कुछ महीने पहले|एक साल से ज़्यादा पहले',how:'अचानक|धीरे-धीरे',pattern:'हर समय|आता-जाता है|सिर्फ़ हिलने पर|रात में ज़्यादा',
 worse:'बैठना|खड़े रहना|चलना|झुकना या उठाना|लेटना|खाँसना|गहरी साँस|खाना|छूना|ठंड',better:'आराम|हिलना-डुलना|गर्म सिकाई|बर्फ़|दर्द की दवा|स्ट्रेचिंग|लेटना|अब तक कुछ नहीं',
 k:['कब शुरू हुआ','कैसे शुरू हुआ','कैसा रहता है','किससे बढ़ता है','किससे घटता है','नोट'],title:'मेरा दर्द'}};
for(const l of Object.values(L)){l.r=l.r.split('|');l.f=l.f.split('|');for(const k in Q)l[k]=l[k].split('|')}
const word=(l,k,id)=>L[l][k][Q[k].indexOf(id)];
const place=(l,p)=>{const[id,s]=p.split(':'),n=L[l].r[R_IDS.indexOf(id)];return s?`${n} (${L[l].sides[s==='L'?0:s==='R'?1:2]})`:n};

// Which places a set of strokes covers, top to bottom. Brushing past a place does not count.
function placesOf(strokes){
  const n={},ys={};let tot=0;
  for(const q of FEEL)for(const v of['front','back'])for(const[x,y]of spread(strokes.filter(k=>k.v===v),q,1.8)){const p=placeAt(v,x,y);n[p]=(n[p]||0)+1;ys[p]=(ys[p]||0)+y;tot++}
  let ids=Object.keys(n).filter(p=>n[p]>=Math.max(2,tot*.045)||tot<4).sort((a,b)=>ys[a]/n[a]-ys[b]/n[b]);
  const out=[];
  for(const p of ids){const[id,s]=p.split(':');const twin=s&&ids.includes(id+(s==='L'?':R':':L'));
    if(twin||(s&&ids.includes(id)&&twin)){if(!out.includes(id+':B'))out.push(id+':B')}
    else if(!s&&(ids.includes(id+':L')&&ids.includes(id+':R')))continue;
    else if(!s&&(ids.includes(id+':L')||ids.includes(id+':R')))continue;
    else out.push(p)}
  return out;
}
const SPAN=new Set(['chest','upperbelly','lowerbelly','upperback','midback','lowback','jaw']);
const PLURAL={foot:'feet',calf:'calves'};
function my(p){const[id,s]=p.split(':'),n=L.en.r[R_IDS.indexOf(id)].toLowerCase();
  if(!s)return'my '+n;
  if(SPAN.has(id))return s==='B'?'my '+n:`the ${s==='L'?'left':'right'} side of my ${n}`;
  const m=n.match(/^back of the (.+)$/);
  if(s==='B')return m?`the backs of both ${m[1]}s`:'both '+(PLURAL[id]||n+'s');
  const w=s==='L'?'left':'right';return m?`the back of my ${w} ${m[1]}`:`my ${w} ${n}`}
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const ADJ={burn:'burning',stab:'stabbing',throb:'throbbing',elec:'electric',pins:'tingling',ache:'aching',tight:'squeezing'};
const used=e=>FEEL.filter(q=>e.strokes.some(k=>k.q===q)).sort((a,b)=>e.s[b]-e.s[a]);
function where(strokes){
  const p=placesOf(strokes);
  if(strokes.some(k=>placesOf([k]).length>2)&&p.length>2&&!p.some(x=>x.endsWith(':B')))return{run:1,t:`from ${my(p[0])} to ${my(p[p.length-1])}`};
  return{t:'in '+(p.length>3?list([...p.slice(0,2).map(my),`${p.length-2} other places`]):list(p.map(my)))}}
function opening(e){
  const u=used(e);if(!u.length)return'';
  const main=u.filter(q=>q!=='numb').slice(0,2);
  if(!main.length)return`I have numbness ${where(e.strokes).t}. It's ${e.s.numb} out of 10.`;
  const adj=main.map(q=>ADJ[q]).join(', '),w=where(e.strokes.filter(k=>main.includes(k.q)));
  return`I have ${/^[ae]/.test(adj)?'an':'a'} ${adj} pain ${w.run?'running ':''}${w.t}. It's ${e.s[main[0]]} out of 10.`}
function rest(e){
  const u=used(e),o=[],main=u.filter(q=>q!=='numb').slice(0,2),lo=(k,i)=>word('en',k,i).toLowerCase();
  if(main.length)for(const q of u.filter(q=>!main.includes(q)))o.push(`${q==='numb'?'There is numbness':`There is also ${/^[ae]/.test(ADJ[q])?'an':'a'} ${ADJ[q]} pain`} ${where(e.strokes.filter(k=>k.q===q)).t}.`);
  if(e.since||e.how)o.push(`It started${e.how?' '+lo('how',e.how):''}${e.since?' '+lo('since',e.since):''}.`);
  if(e.pattern)o.push({constant:"It's there all the time.",comes:'It comes and goes.',moving:'I only feel it when I move.',night:"It's worse at night."}[e.pattern]);
  if(e.worse.length)o.push(`Worse with: ${list(e.worse.map(i=>lo('worse',i)))}.`);
  if(e.better.length)o.push(e.better.includes('nothing')?'Nothing has helped so far.':`Better with: ${list(e.better.map(i=>lo('better',i)))}.`);
  return o.join(' ')}
// Well-known emergency signs only. This never says what the pain is.
function flag(e){
  const p=placesOf(e.strokes).map(x=>x.split(':')[0]),has=(...a)=>a.some(x=>p.includes(x)),n=placesOf(e.strokes.filter(k=>k.q==='numb')).map(x=>x.split(':')[0]);
  if(has('chest'))return['Chest pain can be an emergency','Call now if it is sudden or won’t go away, feels like pressure, spreads to your arm, neck or jaw, or comes with sweating, sickness or trouble breathing.'];
  if(has('forehead','temple','headback')&&(e.how==='sudden'||Object.values(e.s).some((v,i)=>v>=9)))return['A sudden, severe headache can be an emergency','Call now if it is the worst you have ever had, or comes with a stiff neck, fever, confusion, weakness or trouble seeing or speaking.'];
  if(n.some(x=>['groin','buttock','tailbone'].includes(x)))return['Numbness here can be an emergency','Go to an emergency department now if it is around your genitals or bottom, or if you have trouble peeing or weakness in your legs.'];
  if(n.length&&e.how==='sudden')return['Sudden numbness can be an emergency','Call now if it is on one side of your body, your face droops, or you have trouble speaking.'];
  if(has('upperbelly','lowerbelly')&&e.how==='sudden'&&Object.values(e.s).some(v=>v>=8))return['Sudden, severe belly pain needs care now','Go to an emergency department, especially with vomiting, fever, fainting or a hard belly.'];
  return null}
