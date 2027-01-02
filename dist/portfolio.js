'use strict';
(() => {
const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const clamp = (x, low=0, high=1) => Math.max(low,Math.min(high,x));
const mix = (a,b,f) => a+(b-a)*f;
const ease = f => f*f*(3-2*f);
const body = document.body, nav = $('#nav'), sheet = $('#sheet');
const ids = ['home','about','programming','analytics','machine-learning','deployment','collaboration','education','analytics-internship','algorithms','data-science','publication','statue','sky','projects','flight','atomium','aspiration','location','tree','bridge','garden','cottage','studio','contact'];
const profile = 'https://github.com/ramprasadofficial';
const github = path => profile+'/'+path;
const outbound = (href,label,cls='') => '<a class="'+cls+'" href="'+href+'" target="_blank" rel="noopener">'+label+'</a>';
const projects = [
  {title:'Smart Similarity Detection', category:'Natural language processing', short:'How similar are two documents when the words change?', description:'I built a system that compares documents at two levels. It looks for overlapping tokens, then compares the meaning of passages with semantic embeddings. Together, those signals help flag duplicates and paraphrases for human review.',extra:'I published this work as “Smart Similarity Detection System” in the International Scientific Journal of Engineering and Management (ISJEM).',tools:'Python · NLP · Text mining · Semantic embeddings',repo:'smart-similarity-detection-system'},
  {title:'AI Magic Studio',category:'Generative AI', short:'One prompt for images, text and audio.',description:'I built a single interface for experimenting with generative models. A shared API layer routes the prompt to different models for images, text and sound. I deployed the studio on Streamlit and Hugging Face.',extra:'The linked repository covers the image generation component.',tools:'Generative AI · APIs · Streamlit · Hugging Face',repo:'AI-Image-Magic-Studio'},
  {title:'Avatar & Voice Lip-Sync',category:'Computer vision',short:'A digital presenter that moves in sync with a voice.', description:'I paired computer vision with audio processing to animate a digital avatar in real time. Its mouth movements follow the timing of a cloned voice track.',extra:'I designed the project for narrated lessons, virtual assistants and video production.',tools:'Computer vision · Audio processing · Real-time animation'},
  {title:'Men’s Fashion Recommender',category:'Recommendation systems',short:'Upload an outfit to find visually similar pieces.',description:'I built a recommendation engine that combines product similarity with browsing patterns. Its image search lets someone start with a photo and discover related clothing without needing to describe a cut or style.',extra:'The public repository includes the image matching implementation and links to the fashion product dataset.',tools:'Image similarity · Content filtering · Collaborative filtering',repo:'MAN-FASHION-RECOMMENDATION-SYSTEM'}
];
const skills=[
  ['Programming','Python · SQL · C · C++ · Java · HTML & CSS · Database design'],
  ['Data analytics','pandas · Tableau · Power BI · Exploratory data analysis · Data visualization · Reporting'],
  ['Machine learning','scikit-learn · TensorFlow · Feature engineering · Deep learning · NLP · Computer vision'],
  ['AI & deployment','Prompt engineering · Streamlit · Flask · Hugging Face · Vercel · Render · GitHub'],
  ['Working together','Project management · Business intelligence · SDLC · Problem solving · Team communication']
];
const more=[
 ['EngBot','A developer copilot that retrieves engineering documentation and cites its sources. Built with ChromaDB, Llama and Streamlit.','Internal-Developer-Productivity-Copilot'],
 ['Handwritten digit recognition','A convolutional neural network trained on MNIST with confidence scores, a confusion matrix and error analysis.','AI-Based-Handwritten-Digit-Recognition-System'],
 ['Diabetes prediction study','An educational classification project using survey data and SHAP to explain individual model predictions.','AI-Based-Diabetes-Prediction-System']
];
const rest=[['OpenR3 refurbished store','openr3-refurbished-store'],['Pricing engine','Pricing-engine'],['Bank account','Bank-account'],['DAML','DAML'],['PA','PA'],['Flappy-bird','Flappy-bird'],['GitHub profile README','ramr0ck-2006']];
const heading = (k,t) => '<div class="small">'+k+'</div><h2 id="dialogTitle">'+t+'</h2>';
const panelContent = {
  profile:heading('About Ram','Experience & education')+'<div class="prose">'+
  '<h3>Data Science Intern</h3><small>InspireLeap × Wipro · Jun – Oct 2026 · Remote</small><p>I cleaned data, explored patterns, engineered features and trained predictive models with pandas and scikit-learn. I shared findings in reports and dashboards.</p>'+
  '<h3>Data Structures & Algorithms Intern</h3><small>GeeksforGeeks · Aug 2025 – Aug 2026 · Remote</small><p>I worked through competitive programming tracks and live coding sessions to improve my approach to algorithmic problems.</p>'+
  '<h3>Data Analysis Intern</h3><small>InternsElite · Apr – Jun 2025 · Remote</small><p>I used SQL and Python to analyze datasets, built Tableau dashboards and automated data collection, cutting processing time by 25%.</p>'+
  '<h3>Education</h3><p>B.Tech in Computer Science Engineering<br>Centurion University, Paralakhemundi<br>2023 – 2027 · CGPA 9.04</p><p>Intermediate · Maharshi Gurukul Higher Secondary School, Gunupur · 2023</p><p>Matriculation · Govt. GBM High School, Rayagada · 2021</p>'+
  '<h3>Certifications</h3><p>Data Science Internship · InspireLeap × Wipro, 2026<br>AI & ML – Data Science, 2025<br>Data Structures with Competitive Coding · GeeksforGeeks, 2025<br>Deep Learning · IIT Ropar, NPTEL, 2025</p>'+
  '<h3>Languages</h3><p>Odia (native), English and Hindi (proficient)</p><div class="actions"><a class="solid" href="Ram-Prasad-Satpathy.pdf" download>Download résumé</a><button data-go="2">Explore skills</button></div></div>',
  more:heading('GitHub','More projects')+'<hr>'+more.map(([title,copy,url])=>outbound(github(url),'<strong>'+title+'</strong>'+copy,'row')).join('')+'<h3>Other repositories</h3><div class="actions">'+rest.map(([name,path])=>outbound(github(path),name)).join('')+'</div><div class="actions">'+outbound(profile+'?tab=repositories','All repositories','solid')+'</div>',
  credits:heading('Thank you for visiting','Credits')+'<div class="prose"><p>Portfolio and projects by Ram Prasad Satpathy. The route through Paris, Luxembourg, Brussels and an imaginary garden takes inspiration from '+outbound('https://www.sebastien-lempens.com/','<u>Sébastien Lempens’ portfolio</u>')+'.</p><p>The interactive streets, scooter and landmarks use Three.js. The illustrated locations and project covers were created with OpenAI image generation. The typefaces are Unbounded and Outfit.</p><p>The original ambient soundtrack combines soft piano, sustained tones and water sounds.</p></div>',
  prefs:heading('Controls','Set the scene')+'<h3>Lighting</h3><div class="choice" data-pref="light"><button data-val="sunset">Sunset</button><button data-val="day">Golden hour</button><button data-val="moon">Moonlight</button></div>'+
  '<h3>Weather</h3><div class="choice" data-pref="weather"><button data-val="petals">Petals</button><button data-val="rain">Rain</button><button data-val="clear">Clear</button></div>'+
  '<div id="viewChoice"><h3>After the scooter</h3><div class="choice" data-pref="view"><button data-val="follow">Follow the rider</button><button data-val="scenery">Scenery only</button></div></div>'+
  '<h3>Motion</h3><div class="choice" data-pref="motion"><button data-val="full">Full</button><button data-val="still">Reduced</button></div>'+
  '<h3>Playback speed</h3><div class="choice" data-pref="speed"><button data-val=".65">Slow</button><button data-val="1">Normal</button><button data-val="1.5">Fast</button></div>'+
  '<h3>Ambient volume</h3><input id="volume" type="range" min="0" max="1" step=".01" aria-label="Ambient volume">'+
  '<div class="prose"><h3>How to ride</h3><p>Press Space to play or pause the full journey. Scroll, swipe up or use the up and down keys to travel. Steer with the left and right keys, the on-screen buttons or a sideways drag. Use the bottom slider to explore the whole route.</p><p>Press M for the menu, S for ambient sound and Escape to close a panel.</p></div><div class="actions"><button class="solid" id="done">Done</button><button id="replay">Return to Paris</button></div>'
};

panelContent.location=heading('Home · Odisha, India','Paralakhemundi')+
  '<address>Sridhar Nagar, Lane 2<br>In the lane in front of the Royal Enfield showroom<br>Paralakhemundi, Gajapati<br>Odisha 761200, India</address>'+
  '<div class="actions"><button data-go="24" class="solid">Contact me</button><button id="done">Back to the ride</button></div>';
panelContent.chess=heading('Chess · White to move','Mate in one')+
  '<p>My white queen is on g5. Where would you move her to checkmate the black king?</p>'+
  '<div id="board" role="group" aria-label="Choose a destination for the white queen"></div>'+
  '<output id="chessAnswer" aria-live="polite">Tap a square to play.</output>'+
  '<div class="actions"><button id="hint">Hint</button><button id="done">Back to the ride</button></div>';
function prepareChess(){
  const board=$('#board'),status=$('#chessAnswer'),hint=$('#hint');
  const pieces={g5:['♛','White queen'],f6:['♚','White king'],h8:['♚','Black king']};
  let solved=false;
  function draw(){
    board.replaceChildren();
    for(let rank=8;rank>=1;rank--)for(let file=0;file<8;file++){
      const square=document.createElement('button'),letter='abcdefgh'[file],id=letter+rank;
      square.dataset.square=id;
      square.setAttribute('aria-label',id+(pieces[id]?', '+pieces[id][1]:''));
      if((file+rank)%2)square.classList.add('dark');
      if(file===0)square.dataset.rank=rank;
      if(rank===1)square.dataset.file=letter;
      if(pieces[id]){
        square.textContent=pieces[id][0];
        square.classList.add(id==='h8'?'blackPiece':'whitePiece');
        if(pieces[id][0]==='♛')square.classList.add('queen');
      }
      board.append(square);
    }
  }
  draw();
  board.onclick=e=>{
    const b=e.target.closest('button');if(!b||solved)return;
    board.querySelector('.attempt')?.classList.remove('attempt');
    if(b.dataset.square==='g7'){
      solved=true;pieces.g7=pieces.g5;delete pieces.g5;draw();
      board.querySelector('.queen').focus({preventScroll:true});
      status.textContent='Qg7# — checkmate! The king on f6 protects the queen, who covers every escape square.';
      hint.textContent='Reset';
    }else{
      b.classList.add('attempt');
      status.textContent=b.dataset.square==='g5'?'Choose where to move the queen.':'Try again. Look for a square protected by the white king.';
    }
  };
  hint.onclick=()=>{
    if(solved){hint.textContent='Hint';status.textContent='Tap a square to play.';prepareChess();return}
    status.textContent='Move straight up the g-file. Get close enough to trap the king in the corner.';
  };
}
const cases=[
  [69.6,'Education','Centurion University','I study computer science in Paralakhemundi, Odisha. My B.Tech runs from 2023 to 2027.','My coursework & CGPA','profile'],
  [81.6,'InternsElite · Data analysis','Automating reports','I used SQL and Python to automate data collection, cutting processing time by 25%.','Try the time calculator','effort'],
  [93.6,'GeeksforGeeks · Algorithms','Finding a match','I practiced competitive coding and data structures. Try searching a sorted list one step at a time.','Try binary search','search'],
  [105.6,'InspireLeap × Wipro · Data science','Testing a model','I prepared features, trained predictive models and shared the results in reports and dashboards.','Test a prediction threshold','predict'],
  [117.6,'Published research · ISJEM','Measuring similarity','Two sentences can share a meaning and use different words. I combined word overlap with semantic embeddings.','Compare two sentences','similarity']
];
const exercise=(section,title,body,cta)=>heading(section,title)+'<div class="prose lab">'+body+'<output id="result" aria-live="polite"></output></div><div class="actions">'+cta+'<button id="done">Back to the ride</button></div>';
panelContent.effort=exercise('InternsElite · Time saved','What does 25% save?',
 '<p>Choose how long a task took before automation. The calculator applies the reduction I achieved during my data analysis internship.</p><label>Original time in minutes<input type="range" min="4" max="240" step="4" value="80" id="minutes"></label><div class="bars"><i></i><i></i></div>',
 '<button class="solid" data-info="profile">Read about the internship</button>');
panelContent.search=exercise('Algorithms · Interactive example','Binary search',
 '<p>Find 37 in this sorted list. Compare it with the middle number and discard the half where 37 cannot be.</p><div class="numbers"></div><button id="step" class="solid">Check the middle</button>',
 '<button data-info="profile">Internships</button>');
panelContent.predict=exercise('Data science · Illustrative data','Which items get flagged?',
 '<p>These six sample scores come from an illustrative classifier. A score at or above your threshold flags an item for review.</p><label>Threshold<input type="range" min="0" max="100" step="1" value="65" id="threshold"></label><div class="numbers"></div>',
 '<button data-info="5" class="solid">My digit classifier</button>');
panelContent.similarity=exercise('NLP · Interactive example','Words in common',
 '<p>Try a paraphrase. This example calculates the share of distinct words that appear in both sentences. My project also compares meaning with embeddings.</p><label>Sentence one<input type="text" id="sentenceA" maxlength="160" value="A train crosses the river"></label><label>Sentence two<input type="text" id="sentenceB" maxlength="160" value="The train crosses a bridge"></label>',
 '<button class="solid" data-info="0">Read about my paper</button>');
function prepareLab(name){
  const out=$('#result');if(!out)return;
  const numbers=$('.numbers');
  function setScore(){
    if(name==='ranking'){
      const w=+$('#weight').value;
      const order=[['Denim jacket',95,43],['Overshirt',75,79],['Linen jacket',35,98]].map(([n,a,b])=>[n,Math.round((w*a+(100-w)*b)/100)]).sort((a,b)=>b[1]-a[1]);
      $('#ranked').innerHTML=order.map(([n,p])=>'<div class="rank"><span>'+n+'</span><meter min="0" max="100" value="'+p+'"></meter><b>'+p+'</b></div>').join('');
      out.textContent=w+'% image · '+(100-w)+'% browsing history';
    }else if(name==='effort'){
      const m=+$('#minutes').value;
      out.textContent=m+' min before  →  '+(m*.75)+' min after. You save '+(m*.25)+' minutes.';
    }else if(name==='predict'){
      const t=+$('#threshold').value,list=[8,31,42,67,82,97],count=list.filter(x=>x>=t).length;
      numbers.innerHTML=list.map(x=>'<i class="'+(x>=t?'selected':'')+'">'+x+'%</i>').join('');
      out.textContent='At '+t+'%, '+count+' of 6 items need review. Lowering the threshold includes more uncertain predictions.';
    }else if(name==='similarity'){
      const words=id=>new Set($(id).value.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
      const a=words('#sentenceA'),b=words('#sentenceB'),common=[...a].filter(w=>b.has(w)),all=new Set([...a,...b]);
      out.textContent=all.size?Math.round(100*common.length/all.size)+'% overlap · '+common.length+' shared words out of '+all.size+' distinct words.':'Type a sentence to compare.';
    }
  }
  if(name==='search'){
    const list=[3,6,12,18,21,23,28,29,31,35,37,55,61];
    let l=0,h=list.length-1,m=-1,steps=0,done=false;
    function showNumbers(){
      numbers.innerHTML=list.map((x,i)=>'<i class="'+(i===m?'selected':i<l||i>h?'discarded':'')+'">'+x+'</i>').join('');
    }
    showNumbers();
    $('#step').onclick=()=>{
      if(done){l=0;h=list.length-1;m=-1;steps=0;done=false;out.textContent='';$('#step').textContent='Check the middle';showNumbers();return}
      m=Math.floor((l+h)/2);steps++;
      if(list[m]===37){done=true;out.textContent='Found 37 in '+steps+' comparisons.';$('#step').textContent='Try again'}
      else if(list[m]<37){l=m+1;out.textContent=list[m]+' is smaller than 37. Keep the right half.'}
      else{h=m-1;out.textContent=list[m]+' is greater than 37. Keep the left half.'}
      showNumbers();
    };
  }else{
    document.querySelectorAll('.lab input').forEach(el=>el.oninput=setScore);setScore();
  }
}

const additional=[
 ['Developer tools','Search an engineering manual and check the source.','Retrieval · ChromaDB · Llama · Streamlit','The assistant links its answers to the documentation it retrieves.'],
 ['Computer vision','How certain is the model about that digit?','Python · CNN · MNIST','I used a confusion matrix to see which digits the model mistakes for one another.'],
 ['Explainable AI','What influenced the prediction?','Classification · SHAP','I used SHAP to show how survey responses contribute to an individual prediction.']
];
more.forEach(([title,description,repo],i)=>{
  const [category,short,tools,extra]=additional[i];
  projects.push({title,description,repo,category,short,tools,extra});
});
const rocket='<span class="launch"><svg><use href="#rocket"/></svg></span>';
$('#gallery').innerHTML=projects.map((p,i)=>'<button class="project '+(i>3?'extra':'')+'" data-info="'+i+'" aria-label="'+p.title+'" style="--pos:'+(i>3?(i-4)*50:i*100/3)+'%"><span class="rotor"><span class="front"><span class="art"></span><span class="tag">'+p.category+'</span><h3>'+p.title+'</h3>'+rocket+'</span><span class="rear"><h3>'+p.title+'</h3><p>'+p.short+'</p>'+rocket+'</span></span></button>').join('');
$('#dots').innerHTML=skills.map(([title],i)=>'<button aria-label="'+title+'" data-go="'+(i+2)+'"></button>').join('');
const prefs={view:'follow',speed:'1',light:'sunset',weather:'petals',motion:matchMedia('(prefers-reduced-motion: reduce)').matches?'still':'full'};
try{const saved=JSON.parse(localStorage.getItem('rps-ride')||'{}');for(const key of Object.keys(prefs)) if(typeof saved[key]==='string')prefs[key]=saved[key]}catch{}
let reduced=false,dirty=true;
function applyPrefs(){
  body.dataset.light=prefs.light;
  reduced=prefs.motion==='still';
  $('#volume')&&($('#volume').value=volume);
  body.classList.toggle('still',reduced);
  $$('[data-val]').forEach(b=>b.setAttribute('aria-pressed',prefs[b.parentElement.dataset.pref]===b.dataset.val));
  dirty=true;
}
let volume=.54;
applyPrefs();
let noteTimer;
function notify(text){
  $('#notice').textContent=text;$('#notice').classList.add('show');
  clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('#notice').classList.remove('show'),1800);
}
function menu(open){

  body.classList.toggle('open',open);nav.inert=!open;
  $('main').inert=open;$('#route').inert=open;$('#scene').inert=open;
  $('#menu').setAttribute('aria-expanded',open);$('#menu span').textContent=open?'close':'menu';
  if(open){hidePointer();requestAnimationFrame(()=>nav.querySelector('[aria-current=true]')?.focus({preventScroll:true}))}
  else if(nav.contains(document.activeElement))$('#menu').focus({preventScroll:true});
}
function info(name){
  menu(false); hidePointer();
  const item=projects[Number(name)];
  const content=panelContent[name] || (heading(item.category,item.title)+'<div class="prose"><p>'+item.description+'</p><p>'+item.extra+'</p><h3>Methods & tools</h3><p>'+item.tools+'</p></div><div class="actions">'+(item.repo?outbound(github(item.repo),'View on GitHub','solid'):'<a class="solid" href="mailto:ramprasadofficial06@gmail.com?subject=Avatar%20and%20Voice%20Lip-Sync">Ask about the project</a>')+'<button data-info="more">More work</button></div>');
  $('#details').innerHTML=content;applyPrefs();prepareLab(name);
  if(name==='chess')prepareChess();
  if(name==='prefs'&&!world)$('#viewChoice').hidden=true;
  if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('#close').focus({preventScroll:true});
}
$('#copyEmail').onclick=async()=>{
  const email=$('.email a').textContent;
  try{await navigator.clipboard.writeText(email);notify('Email copied')}
  catch{const r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);notify('Email selected · copy to clipboard')}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(e.target===$('#shade'))menu(false);
  if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}
  if(!b)return;
  if(b.dataset.go!==undefined){if(sheet.open)sheet.close();menu(false);go(+b.dataset.go);return}
  if(b.dataset.info!==undefined){info(b.dataset.info);return}
  if(b.dataset.val){prefs[b.parentElement.dataset.pref]=b.dataset.val;applyPrefs();try{localStorage.setItem('rps-ride',JSON.stringify(prefs))}catch{}}
  if(b.id==='menu')menu(nav.inert);
  if(b.id==='close'||b.id==='done')sheet.close();
  if(b.id==='replay'){sheet.close();go(0)}
});



// One progress coordinate drives both the camera and the interface. All travel,
// including deep links and the autoplay button, goes through renderAt().
const stops=[0,11,25,33.6,42.2,50.8,59.4,69.6,81.6,93.6,105.6,117.6,136,155,164,187.8,195.7,203.2,211,218,235,254,275,296,319];
const endTime=320, galleryStart=164, galleryEnd=180;
const names=['Home','About','Programming','Data analytics','Machine learning','AI & deployment','Working together','Education','InternsElite','Algorithms','Data science','Publication','Golden Lady','Clouds','Projects','Interests','Hobbies','My goal','My home','Cherry tree','Koi bridge','Rose garden','Cottage','Studio','Contact'];
const locations=['Paris','The quay','Boulevard','Seine bridge','Arcade','Pine valley','Foothills','Clock tower','Viaduct','Wind farm','River gorge','Lighthouse','Golden Lady','Cloud sea','Gallery','Interests','Hobbies','My goal','My home','Cherry tree','Koi pond','Rose garden','Cottage','Studio','Contact'];
const formatTime=s=>Math.floor(s/60)+':'+String(Math.floor(s)%60).padStart(2,'0');
panelContent.map=heading('5 min 20 s · Scroll in either direction','Explore the route')+'<div class="mapGrid">'+stops.map((stop,i)=>'<button data-go="'+i+'"><small>'+formatTime(stop)+'</small><span>'+locations[i]+'</span></button>').join('')+'</div>';
panelContent.ranking=exercise('Fashion recommender · Example','What counts as similar?',
 '<p>Try balancing visual similarity against browsing preferences. The example uses three sample scores.</p><label>Weight given to the image<input type="range" id="weight" min="0" max="100" value="65"></label><div id="ranked"></div>',
 '<button data-info="3" class="solid">View recommender</button>');
panelContent.journey=heading('Behind the scenes','How this ride works')+'<div class="prose"><p>Every bend, flight and doorway follows one timeline. Scrub backward to see the wreath, bridge and doors from the same camera path.</p><p>The buildings, flowers and lamps share geometry. The renderer can draw a whole bed of flowers together and skip sections of the garden outside the view.</p></div><div class="actions"><button class="solid" data-info="prefs">Adjust the ride</button><button data-info="map">Explore scenes</button></div>';
const form=$('#messageForm'),delivery=$('#delivery');
function messageBody(){
  const data=new FormData(form);
  return String(data.get('message')).trim()+'\n\n'+String(data.get('sender')).trim()+'\n'+String(data.get('reply')).trim();
}
form.addEventListener('input',e=>e.target.setCustomValidity(''));
form.addEventListener('focusin',()=>{if(cruising||anim)setCruise(false);goal=p});
form.onsubmit=e=>{
  e.preventDefault();
  for(const field of form.querySelectorAll('input,textarea')){
    if(!field.value.trim()){field.setCustomValidity('Please enter a value.');field.reportValidity();return}
  }
  delivery.textContent='Send from your email app. If it didn’t open, copy the message and my address below.';
  location.href=$('.email a').href+'?subject='+encodeURIComponent('Portfolio inquiry from '+form.elements.sender.value.trim())+'&body='+encodeURIComponent(messageBody());
};
$('#copyMessage').onclick=async()=>{
  try {await navigator.clipboard.writeText(messageBody());delivery.textContent='Message copied. Paste it into your email app.'}
  catch {form.elements.message.select();delivery.textContent='Use Copy to save the selected message.'}
};
const audio=$('#ambience'),sound=$('#sound'),play=$('#cruise'),seek=$('#seek'),neck=$('#next');
let silentChoice=false,enabled=false;
audio.volume=0;
function toggleSound(next=!enabled){
  enabled=next;
  sound.setAttribute('aria-pressed',enabled);
  sound.title=enabled?'Mute ambience':'Play ambience';
  if(enabled)audio.play().catch(()=>{enabled=false;sound.setAttribute('aria-pressed',false);notify('Tap sound to start the music')});
}
sound.onclick=()=>{silentChoice=true;toggleSound()};
document.addEventListener('input',e=>{
  if(e.target.id==='volume'){
    volume=+e.target.value;silentChoice=true;
    if(!enabled&&volume>0)toggleSound(true);
  }
});
const initial=ids.indexOf(location.hash.slice(1));
let p=stops[Math.max(0,initial)],goal=p,cruising=false,lane=0,steer=0,bank=0,look=0,mouse=0;
let page=-1,hashPending=false,drag=null,held=0,anim=null;
const blocked=()=>sheet.open||!nav.inert||document.hidden;
function setCruise(value){
  cruising=value;anim?.fx?.cancel();anim=null;goal=p;hashPending=true;
  play.setAttribute('aria-pressed',value);
  $('#cruise span').textContent=value?'Pause':p>=endTime-.02?'Replay':'Play ride';
}
function start(){
  if(cruising){setCruise(false);return}
  if(p>=endTime-.02){restart();return}
  if(!silentChoice&&!enabled)toggleSound(true);
  hashPending=true;setCruise(true);
}
function restart(){
  if(!silentChoice&&!enabled)toggleSound(true);
  glide(0,true);
}
$('#start').onclick=start;play.onclick=start;$('#again').onclick=restart;
function glide(to,replay=false){
  if(sheet.open)sheet.close();
  menu(false);setCruise(false);hidePointer();
  hashPending=true;to=clamp(to,0,endTime);
  if(reduced){goal=p=to;dirty=true;if(replay)setCruise(true);return}
  const distance=Math.abs(p-to);
  // Only explicit long-distance menu jumps dissolve. Wheel, touch and
  // neighbouring stations always traverse the physical route in either direction.
  if(distance>26){
    const veil=$('#dissolve');
    veil.getAnimations().forEach(a=>a.cancel());
    const fx=veil.animate([{opacity:0},{opacity:1,offset:.4},{opacity:1,offset:.54},{opacity:0}],{duration:850});
    anim={from:p,to,elapsed:0,duration:.85,replay,fx};return;
  }
  anim={from:p,to,elapsed:0,duration:.6+distance*.285,replay};
}
function go(i){glide(stops[clamp(i,0,stops.length-1)])}
function move(by){
  if(anim||cruising)setCruise(false);
  hidePointer();
  if(Math.sign(goal-p)!==Math.sign(by))goal=p;
  goal=clamp(p+clamp(goal+by-p,-4.8,4.8),0,endTime);hashPending=true;
}
function onward(dir){
  const pos=anim?anim.to:goal;
  const n=dir>0?stops.find(v=>v>pos+.25):stops.findLast(v=>v<pos-.25);
  glide(n??(dir>0?endTime:0));
}
neck.onclick=()=>p>=316?glide(0):onward(1);
$('#stations').innerHTML=stops.map(n=>'<i style="left:'+n*100/endTime+'%"></i>').join('');
seek.oninput=()=>{const val=+seek.value;if(anim||cruising)setCruise(false);goal=p=val;dirty=true;hashPending=true};
let seeking=false;
seek.onpointerdown=()=>{seeking=true;setCruise(false)};
addEventListener('hashchange',()=>{const i=ids.indexOf(location.hash.slice(1));if(i!==-1)go(i)});
function canRead(el,delta){
  const panel=el.closest?.('.glass,.farewell');
  return panel&&(delta<0?panel.scrollTop>1:panel.scrollTop+panel.clientHeight<panel.scrollHeight-1);
}
addEventListener('wheel',e=>{
  if(blocked()||e.ctrlKey||e.metaKey||e.target.closest('textarea'))return;
  const vertical=Math.abs(e.deltaY)>=Math.abs(e.deltaX);
  const delta=(vertical?e.deltaY:e.deltaX)*[1,25,540][e.deltaMode];
  if(canRead(e.target,delta))return;
  e.preventDefault();
  move(clamp(delta*.0064,-1.7,1.7));
},{passive:false});
function steerBy(dir){steer=clamp(steer+dir,-2.65,2.65)}
for(const [btn,dir] of [[$('#left'),-1],[$('#right'),1]]){
  btn.onpointerdown=e=>{held=dir;btn.setPointerCapture(e.pointerId);steerBy(dir*.44)};
  btn.onclick=e=>{if(e.detail===0)steerBy(dir*.69)};
}
function hidePointer(){$('#pointer').style.opacity=0}
addEventListener('pointerdown',e=>{
  if(blocked()||e.button||e.target.closest('button:not(.project),a,input,textarea,form,dialog'))return;
  drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,id:e.pointerId,kind:'',side:p>=161&&p<184};
});
let moved=false;
addEventListener('pointermove',e=>{
  const xx=e.clientX,yy=e.clientY;
  if(e.pointerType==='mouse'){
    mouse=2*xx/innerWidth-1;
    if(!blocked()&&!drag&&!cruising&&!reduced&&p<1&&!e.target.closest('a,button,input')){
      const cursor=$('#pointer');cursor.style.opacity=1;
      cursor.style.transform='translate('+Math.min(xx+16,innerWidth-92)+'px,'+Math.min(yy+14,innerHeight-58)+'px)';
    }else hidePointer();
  }
  if(!drag||drag.id!==e.pointerId||blocked())return;
  const dx=xx-drag.x,dy=drag.y-yy;
  if(!drag.kind){
    if(Math.hypot(xx-drag.sx,yy-drag.sy)<6)return;
    drag.kind=Math.abs(xx-drag.sx)>Math.abs(yy-drag.sy)?(drag.side?'gallery':'steer'):'route';
    moved=true;
  }
  drag.y=yy;drag.x=xx;
  if(drag.kind==='gallery')move(-dx*4.6/innerWidth);
  else if(drag.kind==='steer')steerBy(dx*7/innerWidth);
  else if(!canRead(e.target,dy))move(dy*6.9/innerHeight);
});
function release(){drag=null;held=0;seeking=false;setTimeout(()=>moved=false,0)}
addEventListener('click',e=>{if(moved){e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('pointerup',release);addEventListener('pointercancel',release);addEventListener('blur',release);
document.addEventListener('mouseleave',hidePointer);
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if(e.target.closest('form')||e.target.matches('input')&&(sheet.open||![' ','m','s','home','end','pageup','pagedown'].includes(k)))return;
  if(k==='escape'&&!sheet.open){menu(false);return}
  if(sheet.open)return;
  if(k==='m'&&!e.repeat){menu(nav.inert);return}
  if(k==='s'&&!e.repeat){sound.click();return}
  if(!nav.inert)return;
  if(k===' '&&e.target.matches('button,a')&&e.target.matches(':focus-visible'))return;
  if(k===' '&&!e.repeat)start();
  else if(k==='home')go(0);
  else if(k==='end')glide(endTime);
  else if(k==='pageup'||k==='pagedown')onward(k==='pageup'?-1:1);
  else if(k==='arrowdown'||k==='arrowup')move(k==='arrowdown'?1.58:-1.58);
  else if(k==='arrowleft'||k==='arrowright'){
    const dir=k==='arrowleft'?-1:1;
    if(p>161&&p<184)shiftGallery(dir);else if(p>15&&p<61)steerBy(dir*.41);else onward(dir);
  }else return;
  e.preventDefault();
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)audio.pause();
  else if(enabled)toggleSound(true);
  dirty=true;
});
const home=$('#home'),about=$('#about'),zone=$('#skills'),work=$('#projects'),contact=$('#contact'),caption=$('#caption'),pin=$('#insight'),route=$('#route');
const cards=$$('.project'), gallery=$('#gallery'),aperture=$('#aperture'), dots=$$('#dots button'),skillText=$('#skillCopy'),skillLabel=$('#skillName');
let cardWidth=0,gap=0,span=0,margin=0;
function measure(){
  gap=parseFloat(getComputedStyle(gallery).gap);
  cardWidth=cards[0].offsetWidth;
  const capacity=clamp(Math.floor(innerWidth*.90/(cardWidth+gap)),1,5);
  margin=(innerWidth-capacity*cardWidth-(capacity-1)*gap)/2;
  span=(cards.length-capacity)*(cardWidth+gap);dirty=true;
}
const curve=(v,a,b)=>ease(clamp((v-a)/(b-a)));
const range=(v,a,b,c,d)=>curve(v,a,b)*(1-curve(v,c,d));
function show(el,percent,dy=0){
  if(percent<=.003){
    if(el.style.visibility!=='hidden'){el.style.visibility='hidden';el.style.opacity=0;el.inert=true}
    return;
  }
  el.style.visibility='visible';el.style.opacity=percent;
  el.style.transform=dy?'translateY('+dy+'px)':'';
  el.inert=percent<.44;
}
function shiftGallery(dir){
  const at=clamp(((anim?.to??goal)-galleryStart)/(galleryEnd-galleryStart));
  glide(galleryStart+(galleryEnd-galleryStart)*clamp(at+dir*(cardWidth+gap)/span));
}
$('#backCard').onclick=()=>shiftGallery(-1);
$('#nextCard').onclick=()=>shiftGallery(1);
const captions=[
  [2.2,3.05,5.6,6.86,'Paris · France','Welcome to my portfolio'],
  [16.2,17.3,19.6,21.7,'Along the Seine','My skills'],
  [123.8,125.5,129,131.4,'Luxembourg · Reimagined','The Golden Lady'],
  [151,153,156.8,159,'Above the clouds','Selected work'],
  [273,274.5,277,279,'The last stop','Welcome home']
];
const insights=[
  [5.5,8.1,'profile','My path to computer science'],
  [16,20.8,'profile','Three internships'],
  [22.15,28.7,'5','Inside my digit classifier'],
  [30.2,37.2,'profile','How I cut processing time by 25%'],
  [38.7,45.9,'0','My published NLP research'],
  [47.3,54.2,'1','Inside AI Magic Studio'],
  [55.7,62.8,'4','Explore EngBot'],
  [127,141.5,'journey','How this ride works'],
  [153,159,'more','Explore my GitHub projects'],
  [184.4,192,'1','Inside my AI studio'],
  [192,199.5,'chess','Try a chess puzzle'],
  [199.5,207,'profile','My experience & résumé'],
  [207,215,'location','See my full address'],
  [215,223,'similarity','Compare two sentences'],
  [228,244,'5','How I tested digit recognition'],
  [247,260,'ranking','Try a recommendation model'],
  [261,272,'4','How EngBot finds sources'],
  [274,282,'more','Other projects on GitHub'],
  [288,298,'profile','My experience & résumé'],
  [299,304,'journey','Behind the scenes'],
  [304,311,'chess','Solve the chess position']
];
const personal=$('#personal');
const stories=[
  [184,192,'My interests','From data to apps','I like finding patterns in data, bringing them to life in charts and building web apps that put machine learning to work.'],
  [192,199.5,'My hobbies','Off the clock','I code for fun and enjoy breaking down tricky problems. Away from the keyboard, I read storybooks and play chess.'],
  [199.5,207,'My aspiration','Where I’m headed','I want to join a large multinational company in a technology role where I can develop software and work with machine learning.'],
  [207,215,'Where I live','Paralakhemundi','I’m based in the Gajapati district of Odisha, India. My home is on Lane 2 in Sridhar Nagar.']
];
let lastStory=-1;
function paintStory(v){
  const index=stories.findIndex(([start,end])=>v>=start&&v<end);
  if(index<0){show(personal,0);return}
  const [start,end,kicker,title,copy]=stories[index];
  if(index!==lastStory){
    lastStory=index;
    personal.querySelector('.small').textContent='0'+(index+1)+' / 04   ·   '+kicker;
    personal.querySelector('h2').textContent=title;
    personal.querySelector('p').textContent=copy;
  }
  const alpha=range(v,start,start+.95,end-.85,end);
  show(personal,alpha,(1-alpha)*(v<start+1?16:-16));
}
let lastSkill=-1,lastCaption=-1,lastPin=-1;
function renderAt(seconds){
  const v=seconds;
  paintStory(v);
  const lesson=v>=63.6&&v<123.6?Math.floor((v-63.6)/12):-1;
  body.classList.toggle("inGallery",v>159&&v<185);
  const n=v<5?0:v<17?1:v<29.3?2:v<37.9?3:v<46.5?4:v<55.1?5:v<63.6?6:lesson>=0?7+lesson:v<148?12:v<160?13:v<184?14:v<192?15:v<199.5?16:v<207?17:v<215?18:v<229?19:v<246?20:v<272?21:v<286?22:v<313?23:24;
  if(page!==n){
    page=n;body.dataset.page=n;$('#landmark span').textContent=locations[n];$('#landmark').setAttribute('aria-label',locations[n]+' · Go to scene');
    $('#announcement').textContent=names[n];
    $$('#nav [data-go]').forEach(b=>b.setAttribute('aria-current',+b.dataset.go===(n>2&&n<7?2:n>=7&&n<12?7:n>=15&&n<=18?15:n)));
    dots.forEach((b,i)=>b.setAttribute('aria-current',i===n-2));
  }
  const next=seconds>=316?0:stops.findIndex(x=>x>seconds+.25);
  const label=next<0?'Contact':names[next];
  if(neck.firstElementChild.textContent!==label){
    neck.firstElementChild.textContent=label;neck.lastElementChild.textContent=next===0?'↑':'↓';
    neck.setAttribute('aria-label','Go to '+label);
  }
  if(!seeking)seek.value=seconds;
  const clock=Math.floor(seconds/60)+':'+String(Math.floor(seconds)%60).padStart(2,'0');
  if($('#elapsed').textContent!==clock)$('#elapsed').textContent=clock;
  seek.setAttribute('aria-valuetext',names[n]+', '+Math.round(seconds*100/endTime)+'%');
  route.style.setProperty('--at',seconds*100/endTime+'%');
  const fade=curve(v,.5,1.95);
  body.classList.toggle('beyond',v>123.5);
  show(home,1-fade,-fade*44);show(route,fade,13*(1-fade));
  show($('#steer'),1-curve(v,59,61));
  const a=range(v,7,8.95,14.8,16.79);
  show(about,a,(v<10?74:-68)*(1-a));
  const ride=range(v,17,19,122.3,123.6);
  show(zone,ride);
  body.style.setProperty('--bar',range(v,16,18.3,60,64));
  const i=clamp(n-2,0,4),phase=lesson>=0?(seconds-cases[lesson][0])/6:(v-stops[i+2])/4.3;
  const panel=cases[lesson];
  const story=$('#story');
  $('#dots').hidden=lesson>=0;
  body.classList.toggle('lessons',lesson>=0);
  if(panel){
    if(lastSkill!==lesson+5){
      lastSkill=lesson+5;
      skillLabel.textContent=panel[1];
      skillText.innerHTML='<h2>'+panel[2]+'</h2><p>'+panel[3]+'</p>';
      story.textContent='0'+(1+lesson)+' / 05';
    }
  }else if(lastSkill!==i){
    lastSkill=i;skillLabel.textContent='Skill zone   /   0'+(i+1)+'   –   05';
    skillText.innerHTML='<h2>'+skills[i][0]+'</h2><p>'+skills[i][1]+'</p>';
  }
  const vis=range(phase,-1,-.62,.63,1);
  show($('.sign'),vis,phase* -28);
  const cap=captions.findIndex(c=>v>c[0]&&v<c[3]);
  if(cap!==lastCaption&&cap>=0){
    const item=captions[cap];
    $('#caption .small').textContent=item[4];$('#caption h2').textContent=item[5];
    caption.classList.toggle('diving',cap===4);
  }
  lastCaption=cap;
  const opacity=cap<0?0:range(v,...captions[cap].slice(0,4));
  show(caption,opacity,cap<0?0:(1-opacity)*(v<captions[cap][1]?42:-32));
  const key=lesson>=0?insights.length+lesson:insights.findIndex(c=>v>c[0]&&v<c[1]);
  if(lastPin!==key&&key>=0){
    pin.dataset.info=panel?panel[5]:insights[key][2];pin.lastElementChild.textContent=panel?panel[4]:insights[key][3];
  }
  lastPin=key;
  const item=insights[key],amount=panel?range(phase,-1,-.74,.73,1):key<0?0:range(v,item[0],item[0]+.72,item[1]-.68,item[1]);
  show(pin,amount,18*(1-amount));
  const gal=range(v,159.5,163.9,180.5,184.4);
  show(work,gal);
  if(gal>.002){
    const fraction=clamp((v-galleryStart)/(galleryEnd-galleryStart)),offset=margin-span*fraction;
    gallery.style.transform='translate3d('+offset+'px,0,0)';
    cards.forEach((b,i)=>{
      const mid=offset+i*(cardWidth+gap)+cardWidth/2;
      const f=range(v,159.5+i*.18,162.25+i*.13,180.5+i*.12,183.1+i*.18);
      const side=(mid/innerWidth-.5);
      b.style.transform='perspective(960px) translateY('+((1-f)*(v<170?139:-136))+'px) rotateY('+((1-f)*(v<170?84:-87)-side*6)+'deg)';
      b.style.opacity=f;
      b.inert=mid<0||mid>innerWidth;
    });
    $('#backCard').disabled=fraction<.001;$('#nextCard').disabled=fraction>.999;
  }
  const end=curve(v,312,316);show(contact,end,72*(1-end));
}


const air=$('#air'),ctx=air.getContext('2d');
let W,H;
function resize(){
  W=innerWidth;H=innerHeight;measure();
  air.width=W;air.height=H;
}
addEventListener('resize',resize);resize();
const particles=Array.from({length:120},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
function atmosphere(t,v){
  ctx.clearRect(0,0,W,H);
  if(v<6)for(let i=0;i<7;i++){
    const x=(((t*.022+.67-i*.014)%1.2)-.1)*W,y=(.372+Math.abs(i-3)*.01+Math.sin(t*.48+i)*.006)*H;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=.68*(1-curve(v,2,6));ctx.lineWidth=1.6;ctx.strokeStyle='#492c49';ctx.beginPath();
    const flap=3+Math.sin(t*3.7+i)*3;
    ctx.moveTo(-7,-flap);ctx.quadraticCurveTo(-2,-flap*.5,0,1);ctx.quadraticCurveTo(2,-flap*.5,7,-flap);ctx.stroke();ctx.restore();
  }
  ctx.save();
  for(const [a,b,d,k] of particles){
    if(v>143&&v<204||v>211&&v<283&&b<.49){
      ctx.fillStyle='#fff4c2';ctx.globalAlpha=clamp((.52+Math.sin(k+2*t)*.49)*curve(v,143,150));
      ctx.beginPath();ctx.arc(W*a,H*b*(v>211?.7:1),.5+d,0,6.29);ctx.fill();
    }
    if(prefs.weather==='clear'||(v>143&&v<204)||v>284)continue;
    if(prefs.weather==='rain'){
      ctx.strokeStyle='#ffe7e888';ctx.lineWidth=.5+d;
      ctx.globalAlpha=.56;const y=H*((b+t*.91+d*.81*t)%1);
      const x=W*((a+1-y*.00013)%1);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2,y+14*d);ctx.stroke();
    }else{
      const y=((b+t*(.04+d*.043)+v*.008)%1)*H;
      const x=((a+t*.029+Math.cos(k+t*.86)*.023+v*.011)%1)*W;
      ctx.fillStyle=d<.45?'#ffd3bb':'#ff9780';ctx.globalAlpha=(.18+d*.5)*(.48+.52*range(v,14,19,62,70));
      ctx.beginPath();ctx.ellipse(x,y,.81+d*2.96,.37+Math.abs(Math.sin(t+k))*1.32,t*1.3+k,0,6.29);ctx.fill();
    }
  }
  ctx.restore();
}
const host=$('#road');
let world=null,paintStill;
function fallback(){
  world=null;dirty=true;host.className='fallback';
  // These images are renders from the same route, so chapter and object still agree.
  const frames=[0,11,25,34,42,51,59,61,63,70,80,92,99,105,108,111,115,118,126,136,142,145,148,155,164,187,196,203,209,211,218,222,226,235,238,251,263,275,283,286,291,296,308,319];
  const images=new Map();
  function load(index){
    if(!images.has(index)){
      const img=new Image();img.alt='';img.onload=()=>{dirty=true};
      img.src='assets/scenes/'+frames[index]+'.jpg';images.set(index,img);
    }
    return images.get(index);
  }
  paintStill=v=>{
    const index=Math.max(0,frames.findLastIndex(x=>x<=v)),next=Math.min(index+1,frames.length-1);
    const a=load(index),b=load(next);
    if(!a.naturalWidth)return;
    if(host.firstChild!==a){
      a.style.opacity=1;
      if(a===b)host.replaceChildren(a);else host.replaceChildren(a,b);
    }
    if(b!==a)b.style.opacity=b.naturalWidth?curve(v,frames[index],frames[next]):0;
    for(const i of images.keys())if(Math.abs(index-i)>2)images.delete(i);
  };
}
try{world=window.makeRoad(host);host.firstChild.addEventListener('webglcontextlost',fallback)}catch(err){console.warn(err);fallback()}
let prev=0,time=0,last=-1,lastDraw=-100,opening=true;
function frame(now){
  const dt=prev?Math.min(.1,(now-prev)/1000):0;prev=now;
  if(!blocked()&&!opening){
    if(anim){
      anim.elapsed+=dt;
      const k=clamp(anim.elapsed/anim.duration);
      p=goal=anim.fx?(k>=.42?anim.to:anim.from):mix(anim.from,anim.to,ease(k));
      if(k===1){const replay=anim.replay;anim=null;if(replay)setCruise(true)}
    }else if(cruising){
      p=goal=Math.min(endTime,p+dt*Number(prefs.speed));
      if(p>=endTime){setCruise(false);hashPending=true}
    }else{
      const step=(goal-p)*(1-Math.exp(-dt*5.35));
      p+=reduced||seeking?goal-p:clamp(step,-dt*5.6,dt*5.6);
      if(Math.abs(p-goal)<.003)p=goal;
    }
    if(held)steerBy(held*dt*3.22);
    if(p<15||p>61)steer=0;
    lane+=(steer-lane)*(1-Math.exp(-dt*5.72));
    bank+=(clamp(steer-lane,-1,1)-bank)*(1-Math.exp(-dt*6));
    look+=(mouse-look)*(1-Math.exp(-dt*3));
    if(!reduced)time+=dt;
  }
  const vol=enabled?volume*(sheet.open?.58:1):0;
  if(Math.abs(audio.volume-vol)>.001)audio.volume=mix(audio.volume,vol,1-Math.exp(-dt*3));
  else if(!enabled&&!audio.paused)audio.pause();
  const changed=dirty||p!==last;
  if(changed){
    renderAt(p);last=p;
    if(!cruising){
      const tag=p>=endTime-.02?'Replay':'Play ride';
      if($('#cruise span').textContent!==tag)$('#cruise span').textContent=tag;
    }
  }
  if(hashPending&&!anim&&goal===p&&!cruising&&!seeking){
    hashPending=false;
    try{history.replaceState(null,'','#'+ids[page])}catch{}
  }
  if(changed||(!blocked()&&!reduced&&now-lastDraw>(world?.soft?48:15))||Math.abs(lane-steer)>.01&&!blocked()){
    dirty=false;lastDraw=now;
    if(world){
      if(changed&&!reduced)world.adapt(dt);
      world.paint(time,p,lane,bank,reduced?0:look,prefs.light,prefs.view);
    }
    else paintStill(p);
    atmosphere(time,p);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const intro=$('#intro'),before=performance.now();
const panorama=new Image();panorama.src='assets/evening.png';
let loaded=false;
Promise.allSettled([panorama.decode(),document.fonts.ready]).then(()=>loaded=true);
function arrive(now){
  const elapsed=now-before;
  const percent=reduced?100:Math.min(loaded?100:94,elapsed/9);
  $('#percent').textContent=String(Math.floor(percent)).padStart(3,'0');
  if(percent>=100||elapsed>4100){
    opening=false;intro.classList.add('loaded');dirty=true;
  }else requestAnimationFrame(arrive);
}
requestAnimationFrame(arrive);
})();
