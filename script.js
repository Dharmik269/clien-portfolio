const cursor=document.querySelector('.cursor');const music=document.querySelector('#music');const toggle=document.querySelector('#soundToggle');const label=document.querySelector('#soundLabel');const preview=document.querySelector('#preview');let audioOn=false;
const move=(e)=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'};window.addEventListener('pointermove',move);
document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mouseenter',()=>cursor.classList.add('hover'));el.addEventListener('mouseleave',()=>{cursor.classList.remove('hover');el.style.transform=''});el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.08;const y=(e.clientY-r.top-r.height/2)*.08;el.style.transform=`translate(${x}px,${y}px)`})});
const unlock=()=>{if(audioOn)return;audioOn=true;music.volume=0;music.play().then(()=>{let v=0;const f=setInterval(()=>{v+=.04;music.volume=Math.min(v,.38);if(v>=.38)clearInterval(f)},60)}).catch(()=>{audioOn=false});window.removeEventListener('pointerdown',unlock)};window.addEventListener('pointerdown',unlock,{once:true});
toggle.addEventListener('click',e=>{e.stopPropagation();if(music.paused){music.play();music.volume=.38;audioOn=true;toggle.classList.remove('off');label.textContent='SOUND ON'}else{music.pause();audioOn=false;toggle.classList.add('off');label.textContent='SOUND OFF'}});
document.querySelectorAll('.project').forEach(item=>{item.addEventListener('mouseenter',()=>{preview.querySelector('b').textContent=item.dataset.project;preview.classList.add('show')});item.addEventListener('mouseleave',()=>preview.classList.remove('show'))});
document.querySelectorAll('a,button,.project').forEach(el=>el.addEventListener('click',()=>{if(audioOn){const ctx=new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=620;g.gain.setValueAtTime(.018,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.07);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.07)}}));

const modal=document.querySelector('#projectModal'), modalClose=document.querySelector('#modalClose'), wipe=document.querySelector('#pageWipe');
const modalTitle=document.querySelector('#modalTitle'), modalNumber=document.querySelector('#modalNumber'), modalCategory=document.querySelector('#modalCategory'), modalYear=document.querySelector('#modalYear'), modalDescription=document.querySelector('#modalDescription');
const trackDot=document.querySelector('#trackDot');
const tracks=['./assets/audio/marble-room.mp3','./assets/audio/soft-groove.mp3']; let trackIndex=0;
const projectData={
 "01": {
  "title": "Lexpure",
  "tags": "Brand Film / Campaign Communication / Integrated Campaign",
  "withline": "Featuring Kareena Kapoor Khan",
  "role": "Campaign thought, communication & creative direction",
  "lead": "How do you make people remember what's inside an RO?",
  "sections": [
   [
    "The idea",
    [
     "That was the thought behind building Lexpure's brand communication. I wanted to put the spotlight on the components that do the real work, with Kareena Kapoor Khan bringing the idea to life.",
     "I worked on shaping the campaign thought, communication and creative direction, taking it from an idea to a larger brand campaign."
    ]
   ],
   [
    "Campaign extensions",
    [
     "And it didn't stay on Instagram. I took the idea across digital, OTT, television, cricket, cinema and technician communication.",
     "And the brand grew along the way."
    ]
   ]
  ],
  "stats": [
   [
    "8K → 1L",
    "Instagram followers"
   ],
   [
    "50M+",
    "Media reach"
   ],
   [
    "150+",
    "Cinema screens"
   ]
  ],
  "note": "Growth and campaign reach over an eight-month period."
 },
 "02": {
  "title": "Ranjit",
  "tags": "Campaign Ideation / DVCs / Integrated Campaign",
  "withline": "Featuring Ayushmann Khurrana",
  "role": "Campaign ideation, scripting, DVCs & social media",
  "lead": "How do you make people see Ranjit beyond vests?",
  "sections": [
   [
    "The challenge",
    [
     "That was the challenge. Ranjit had strong legacy recognition, but people largely associated the brand with one product category. The idea was to introduce its complete innerwear range without losing that familiarity."
    ]
   ],
   [
    "The campaign — featuring Ayushmann Khurrana",
    [
     "I shaped the campaign thought “Janhit Mein Ranjit” and led its creative development — from campaign ideation and scripting to DVCs and social media communication."
    ]
   ],
   [
    "Campaign extensions",
    [
     "From the brand film to social media, television, OTT and outdoor — I took the campaign across multiple touchpoints to make Ranjit's bigger story visible.",
     "And the campaign made its presence felt."
    ]
   ]
  ],
  "stats": [
   [
    "25M+",
    "Social media reach"
   ],
   [
    "100+",
    "Outdoor hoardings"
   ],
   [
    "30M",
    "OTT reach"
   ],
   [
    "10+",
    "TV channels — DVC rollout"
   ]
  ],
  "note": ""
 },
 "03": {
  "title": "Hadvani's",
  "tags": "Brand Building / Brand Positioning / Packaging / Campaign & Social Media",
  "withline": "Premium snacking — Gokul",
  "role": "Brand identity, positioning, packaging & campaign",
  "lead": "What if every bite came with a memory?",
  "sections": [
   [
    "The brand",
    [
     "That became the starting point for Hadvani's — a premium snacking brand from Gokul built around nostalgia. From shaping the brand identity and positioning to developing its packaging and communication, I brought the idea of traditional flavours and familiar memories into the heart of the brand."
    ]
   ],
   [
    "The packaging — more than just a pack",
    [
     "I developed the idea of turning every pack into a little piece of storytelling. Each pack carried a story inspired by the past, giving the packaging its own character and helping Hadvani's stand apart on the shelf."
    ]
   ],
   [
    "The campaign — Dil Se Namkeen",
    [
     "The nostalgia didn't stop at packaging. I shaped the brand's launch campaign around “Dil Se Namkeen”, carrying the same thought into social media and everyday content — turning familiar traditions, stories and memories into reasons to connect with the brand."
    ]
   ]
  ],
  "stats": [],
  "note": ""
 },
 "04": {
  "title": "Parksyde",
  "tags": "Real Estate Brand Building / Campaigns / Brand Communication",
  "withline": "Real estate — Nashik",
  "role": "Positioning, campaign concepts & social media",
  "lead": "Selling spaces is one thing. Making people imagine a life there is another.",
  "sections": [
   [
    "The brand",
    [
     "Working with Parksyde, a leading real estate brand from Nashik, I focused on making its projects stand out through sharper positioning, fresh campaign ideas and engaging brand communication.",
     "From project launches and property promotions to social media content, I developed campaign concepts and creative directions around what made each project worth noticing."
    ]
   ],
   [
    "Different projects. Fresh perspectives. Stronger brand presence.",
    [
     "I worked across the brand's marketing, shaping its social media presence and developing campaigns for different project requirements — bringing consistency to the brand without making every communication look the same.",
     "And the growth followed."
    ]
   ]
  ],
  "stats": [
   [
    "200%",
    "Growth in social media presence"
   ],
   [
    "100%",
    "Growth in reach"
   ],
   [
    "120%",
    "Improvement in overall brand visibility across online and offline channels"
   ]
  ],
  "note": ""
 },
 "05": {
  "title": "Jivraj9",
  "tags": "Brand Communication / Social Media / Campaign Ideation / Outdoor",
  "withline": "Featuring Neena Gupta",
  "role": "Brand communication, campaign planning & social media",
  "lead": "A strong cup of tea. A stronger brand voice.",
  "sections": [
   [
    "The brand",
    [
     "I managed Jivraj9's brand communication end to end, from day-to-day social media to campaign planning and creative development — building a consistent voice across platforms and outdoor touchpoints."
    ]
   ],
   [
    "Kadak hai, par kadwi nahi.",
    [
     "Featuring Neena Gupta, the campaign captured a simple product truth: tea should be strong, never bitter. I planned and developed the campaign communication, extending the central idea beyond the film to outdoor hoardings and the brand's wider presence."
    ]
   ],
   [
    "Beyond the campaign",
    [
     "I managed Jivraj9's Instagram, Facebook and YouTube presence, overseeing daily content and communication. I also planned and developed social media extensions of the campaign, adapting its core message across formats while keeping the brand voice consistent.",
     "One brand. One clear voice. Every touchpoint connected."
    ]
   ]
  ],
  "stats": [],
  "note": ""
 },
 "06": {
  "title": "Kallisto Miorah",
  "tags": "Brand Building / Brand Positioning / Campaign Ideation / Digital Communication",
  "withline": "Featuring Tara Sutaria",
  "role": "Identity, positioning, voice & campaign",
  "lead": "From a brand name to a distinct identity.",
  "sections": [
   [
    "The brand",
    [
     "Kallisto Miorah was a brand-building journey from the ground up. I worked on shaping its identity, positioning, personality and tone of voice — giving the label a distinct space in contemporary women's fashion."
    ]
   ],
   [
    "Shift the power play.",
    [
     "With Tara Sutaria as the brand ambassador, I helped conceptualise and develop the campaign around a simple thought: power doesn't always have to be loud; confidence can be quiet, assured and effortless.",
     "From the campaign idea and creative direction to its digital rollout, I worked on bringing this positioning to life and building Kallisto Miorah's presence across India.",
     "Building the identity. Defining the voice. Giving the brand its first big statement."
    ]
   ]
  ],
  "stats": [],
  "note": ""
 },
 "07": {
  "title": "JadeBlue",
  "tags": "Campaign Ideation / Film Scripting / Creative Direction / Integrated Communication",
  "withline": "Featuring Jasprit Bumrah",
  "role": "Campaign ideation, film scripting & creative direction",
  "lead": "Two campaigns. Two different ways to make JadeBlue stand out.",
  "sections": [
   [
    "JadeBlue × Outstation — Wear the blue, feel the beat.",
    [
     "The idea was to bring JadeBlue closer to a younger audience by connecting fashion with music and youth culture.",
     "I conceptualised the campaign and led its creative development, including the film script and campaign communication. I also planned its extensions across digital and social media, adapting the idea for different formats and touchpoints, including outdoor hoardings and print."
    ]
   ],
   [
    "JB × JB — Har avsar ko banaye yaadgaar.",
    [
     "Two JBs. One memorable association.",
     "Bringing JadeBlue and Jasprit Bumrah together, I developed the campaign thought and led the creative journey from the core idea and full film script to the campaign extensions.",
     "I also shaped how the campaign travelled across digital, social media and outdoor hoardings, ensuring the same thought connected every touchpoint."
    ]
   ]
  ],
  "stats": [],
  "note": ""
 }
};
const modalWith=document.querySelector('#modalWith'), modalBody=document.querySelector('#modalBody'), modalStats=document.querySelector('#modalStats'), modalRole=document.querySelector('#modalRole'), modalLogo=document.querySelector('#modalLogo'), modalMedia=document.querySelector('#modalMedia');
function openProject(id){
 const p=projectData[id]; if(!p)return;
 modalNumber.textContent=id; modalTitle.textContent=p.title; modalCategory.textContent=p.tags; modalWith.textContent=p.withline; modalRole.textContent='Role — '+p.role;
 let h='<p class="modal-lead">'+p.lead+'</p>';
 p.sections.forEach(s=>{h+='<h4>'+s[0]+'</h4>'+s[1].map(t=>'<p>'+t+'</p>').join('')});
 modalBody.innerHTML=h;
 modalLogo.innerHTML=p.logo||''; modalMedia.innerHTML=p.photo?'<img src="'+p.photo+'" alt="'+(p.photoAlt||'')+'">':'';
 modalStats.innerHTML=p.stats.map(s=>'<div><b>'+s[0]+'</b><small>'+s[1]+'</small></div>').join('')+(p.stats.length&&p.note?'<em>'+p.note+'</em>':'');
 modal.scrollTop=0;
 modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}
function closeProject(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.querySelectorAll('.project').forEach(p=>p.addEventListener('click',()=>openProject(p.dataset.project)));
modalClose.addEventListener('click',closeProject); window.addEventListener('keydown',e=>{if(e.key==='Escape')closeProject()});
document.querySelectorAll('.project,.contact-link').forEach(el=>el.addEventListener('click',()=>{wipe.classList.remove('active');void wipe.offsetWidth;wipe.classList.add('active')}));
toggle.addEventListener('dblclick',e=>{e.preventDefault();trackIndex=(trackIndex+1)%tracks.length;const wasPlaying=!music.paused;music.src=tracks[trackIndex];trackDot.style.opacity='1';if(wasPlaying){music.play().catch(()=>{})}setTimeout(()=>trackDot.style.opacity='.6',700)});

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const heroTitle=document.querySelector('.hero-title'), orbs=document.querySelectorAll('.orb');
window.addEventListener('scroll',()=>{
 const y=window.scrollY;
 if(heroTitle){heroTitle.style.transform=`translate3d(0,${Math.min(y*.16,120)}px,0) scale(${Math.max(1-y*.00008,.94)})`;}
 orbs.forEach((o,i)=>o.style.transform=`translate3d(${Math.sin(y*.002+i)*12}px,${y*(i?-.04:.025)}px,0)`);
});

window.addEventListener('pointermove',e=>{
 if(!preview||!preview.classList.contains('show'))return;
 const x=(e.clientX/window.innerWidth-.5)*20, y=(e.clientY/window.innerHeight-.5)*20;
 preview.style.marginLeft=x+'px'; preview.style.marginTop=y+'px';
});

const progress=document.querySelector('#scrollProgress'), cursorLabel=document.querySelector('#cursorLabel');
window.addEventListener('scroll',()=>{
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
});
document.querySelectorAll('.project').forEach(p=>{
 p.addEventListener('mouseenter',()=>cursorLabel.classList.add('show'));
 p.addEventListener('mouseleave',()=>cursorLabel.classList.remove('show'));
});
window.addEventListener('pointermove',e=>{cursorLabel.style.left=e.clientX+'px';cursorLabel.style.top=e.clientY+'px'});

const caseCards=document.querySelectorAll('.case-card');
caseCards.forEach(card=>{
  card.addEventListener('pointermove',e=>{
    const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(1200px) rotateY(${x*2}deg) rotateX(${y*-2}deg)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
});

const journeyTrack=document.querySelector('.journey-track');
let journeyTarget=0, journeyCurrent=0;
window.addEventListener('wheel',e=>{
 if(!journeyTrack)return;
 const r=journeyTrack.parentElement.getBoundingClientRect();
 if(r.top<window.innerHeight*.85 && r.bottom>window.innerHeight*.15){
   journeyTarget+=e.deltaY*.35;
   const max=Math.max(0,journeyTrack.scrollWidth-window.innerWidth+40);
   journeyTarget=Math.max(0,Math.min(max,journeyTarget));
 }
},{passive:true});
function journeyLoop(){if(journeyTrack){journeyCurrent+=(journeyTarget-journeyCurrent)*.08;journeyTrack.style.transform=`translateX(${-journeyCurrent}px)`}requestAnimationFrame(journeyLoop)} journeyLoop();

const menuOverlay=document.querySelector('#menuOverlay'),menuTrigger=document.querySelector('#menuTrigger'),menuClose=document.querySelector('#menuClose');
menuTrigger?.addEventListener('click',()=>{menuOverlay.classList.add('open');document.body.style.overflow='hidden'});
menuClose?.addEventListener('click',()=>{menuOverlay.classList.remove('open');document.body.style.overflow=''});
document.querySelectorAll('.menu-big a').forEach(a=>a.addEventListener('click',()=>{menuOverlay.classList.remove('open');document.body.style.overflow=''}));

const audioPanel=document.querySelector('#audioPanel'),audioTrackName=document.querySelector('#audioTrackName'),audioTime=document.querySelector('#audioTime'),audioVolume=document.querySelector('#audioVolume'),nextTrack=document.querySelector('#nextTrack');
const trackNames=['MARBLE ROOM','SOFT GROOVE'];
function updateAudioUI(){if(!music)return;audioTrackName.textContent=trackNames[trackIndex];audioTime.textContent=Math.floor(music.currentTime/60).toString().padStart(2,'0')+':'+Math.floor(music.currentTime%60).toString().padStart(2,'0')}
audioVolume?.addEventListener('input',e=>{music.volume=Number(e.target.value)/100;if(music.volume>0&&music.paused)music.play().catch(()=>{})});
nextTrack?.addEventListener('click',()=>{trackIndex=(trackIndex+1)%tracks.length;music.src=tracks[trackIndex];audioTrackName.textContent=trackNames[trackIndex];if(audioOn)music.play().catch(()=>{});});
music?.addEventListener('timeupdate',updateAudioUI);

const touchMode=window.matchMedia('(pointer:coarse)').matches;
if(touchMode){document.querySelectorAll('.magnetic').forEach(el=>el.style.transform='');document.querySelectorAll('.case-card').forEach(el=>el.style.transform='');}

document.querySelectorAll('.object-project').forEach(card=>{
  card.addEventListener('click',()=>openProject(card.dataset.project));
  card.addEventListener('pointermove',e=>{
    if(window.matchMedia('(pointer:coarse)').matches)return;
    const r=card.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
    card.style.transform=`translateY(-35px) rotateY(${x/r.width*-8}deg) rotateX(${y/r.height*-4}deg)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
});

document.querySelectorAll('.object-project').forEach(el=>{
 el.addEventListener('mouseenter',()=>cursor.classList.add('hover'));
 el.addEventListener('mouseleave',()=>cursor.classList.remove('hover'));
});

document.querySelectorAll('.real-box').forEach(card=>{
  const box=card.querySelector('.box-3d');
  if(!box)return;
  card.addEventListener('pointermove',e=>{
    if(window.matchMedia('(pointer:coarse)').matches)return;
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    box.style.transform=`translateY(-28px) rotateX(${-7-y*10}deg) rotateY(${-18+x*20}deg) scale(1.03)`;
  });
  card.addEventListener('pointerleave',()=>box.style.transform='rotateX(-7deg) rotateY(-18deg)');
});

document.querySelectorAll('.real-box').forEach(card=>{
  card.addEventListener('mouseenter',()=>{
    card.classList.add('is-open');
    if (typeof playInteractionSound === 'function') playInteractionSound(520, .045);
  });
  card.addEventListener('mouseleave',()=>card.classList.remove('is-open'));
  card.addEventListener('pointerdown',()=>card.classList.add('pressed'));
  card.addEventListener('pointerup',()=>card.classList.remove('pressed'));
});
function playInteractionSound(freq=520,gain=.035){
  try{
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    const c=new C(),o=c.createOscillator(),g=c.createGain();
    o.frequency.value=freq;o.type='sine';
    g.gain.setValueAtTime(gain,c.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.09);
    o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.09);
  }catch(e){}
}

document.querySelectorAll('.top-open-project').forEach(card=>{
 const box=card.querySelector('.top-box');
 card.addEventListener('pointermove',e=>{
   if(window.matchMedia('(pointer:coarse)').matches)return;
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   box.style.transform=`translateY(-20px) rotateX(${-8-y*8}deg) rotateY(${-20+x*18}deg) scale(1.04)`;
 });
 card.addEventListener('pointerleave',()=>box.style.transform='rotateX(-10deg) rotateY(-18deg)');
});

document.querySelectorAll('.top-open-project').forEach(card=>{
  const assets=card.querySelectorAll('.asset-card');
  card.addEventListener('mouseenter',()=>{
    assets.forEach((a,i)=>a.style.transitionDelay=(i*70)+'ms');
  });
  card.addEventListener('mouseleave',()=>{
    assets.forEach(a=>a.style.transitionDelay='0ms');
  });
});

/* V13 interaction: closed state is always a believable package; pointer tilt
   only changes the whole package, never the lid's hinge state. */
document.querySelectorAll('.top-open-project').forEach(card=>{
  const box=card.querySelector('.top-box');
  card.addEventListener('pointermove',e=>{
    if(window.matchMedia('(pointer:coarse)').matches)return;
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    box.style.transform=`translateY(-14px) rotateX(${-7-y*5}deg) rotateY(${-18+x*12}deg)`;
  });
  card.addEventListener('pointerleave',()=>{
    box.style.transform='rotateX(-7deg) rotateY(-18deg)';
  });
});

/* V15 opening interaction: one deliberate first action, then normal portfolio. */
if('scrollRestoration' in history) history.scrollRestoration='manual';
function resetScrollTop(){
 const html=document.documentElement;
 const prev=html.style.scrollBehavior;
 html.style.scrollBehavior='auto';
 window.scrollTo(0,0);
 html.scrollTop=0;
 document.body.scrollTop=0;
 html.style.scrollBehavior=prev;
}
document.documentElement.classList.add('intro-active');
document.body.classList.add('intro-active');
resetScrollTop();
const creativeIntro=document.querySelector('#creativeIntro');
const introEnter=document.querySelector('#introEnter');
const ideaObject=document.querySelector('#ideaObject');
let introOpened=false;
function openCreativeIntro(){
 if(introOpened)return;
 introOpened=true;
 if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 resetScrollTop();
 creativeIntro.classList.add('blasting');
 if(typeof playIntroBlastSound === 'function') playIntroBlastSound();
 setTimeout(()=>{
   resetScrollTop();
   creativeIntro.classList.add('exit');
   document.documentElement.classList.remove('intro-active');
   document.body.classList.remove('intro-active');
   requestAnimationFrame(resetScrollTop);
   setTimeout(()=>creativeIntro.remove(),950);
 },1750);
}
creativeIntro?.addEventListener('click',openCreativeIntro);
introEnter?.addEventListener('click',openCreativeIntro);
ideaObject?.addEventListener('click',openCreativeIntro);
document.addEventListener('keydown',e=>{
 if(e.key==='Enter' && !introOpened)openCreativeIntro();
});

ideaObject?.addEventListener('pointerdown',()=>{
  if(!introOpened) openCreativeIntro();
});

function playIntroBlastSound(){
 try{
   const C=window.AudioContext||window.webkitAudioContext;
   if(!C)return;
   const c=new C(), now=c.currentTime;
   const o=c.createOscillator(), g=c.createGain();
   o.type='sawtooth';
   o.frequency.setValueAtTime(55,now);
   o.frequency.exponentialRampToValueAtTime(260,now+.35);
   o.frequency.exponentialRampToValueAtTime(780,now+.72);
   o.frequency.exponentialRampToValueAtTime(120,now+1.18);
   g.gain.setValueAtTime(.0001,now);
   g.gain.exponentialRampToValueAtTime(.055,now+.08);
   g.gain.exponentialRampToValueAtTime(.001,now+1.2);
   o.connect(g);g.connect(c.destination);o.start(now);o.stop(now+1.25);
   const b=c.createBuffer(1,c.sampleRate*.22,c.sampleRate);
   const d=b.getChannelData(0);
   for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);
   const n=c.createBufferSource(), ng=c.createGain();
   n.buffer=b;ng.gain.setValueAtTime(.001,now+.58);ng.gain.exponentialRampToValueAtTime(.09,now+.64);ng.gain.exponentialRampToValueAtTime(.001,now+.86);
   n.connect(ng);ng.connect(c.destination);n.start(now+.58);
 }catch(e){}
}

/* V20: subtle cursor-driven depth on the intro */
const introLight=document.querySelector('#introLight');
const introObject=document.querySelector('#ideaObject');
creativeIntro?.addEventListener('pointermove',e=>{
  if(introOpened)return;
  const x=e.clientX/window.innerWidth-.5, y=e.clientY/window.innerHeight-.5;
  if(introLight) introLight.style.left=(e.clientX)+'px', introLight.style.top=(e.clientY)+'px';
  if(introObject) introObject.style.transform=`rotateX(${-y*4}deg) rotateY(${x*6}deg)`;
});

/* V21 timeline interaction: drag the creative thread and click nodes to focus. */
(function(){
 const stage=document.querySelector('#creativeTimeline');
 const events=document.querySelector('.timeline-events');
 const thread=document.querySelector('.timeline-thread');
 const progress=document.querySelector('.timeline-progress span');
 if(!stage||!events)return;
 let dragging=false,startX=0,baseX=0,currentX=0; stage.style.setProperty('--timeline-x','0px');
 const maxShift=()=>Math.max(0,1800-stage.clientWidth);
 const clamp=v=>Math.max(-maxShift(),Math.min(0,v));
 const setX=x=>{
   currentX=clamp(x);
   stage.style.setProperty('--timeline-x', `${currentX}px`);
   events.style.transform=`translate3d(var(--timeline-x),0,0)`;
   if(thread) thread.style.transform=`translate3d(var(--timeline-x),0,0)`;
   progress.style.width=`${Math.max(8,Math.min(100,8+Math.abs(currentX)/Math.max(1,maxShift())*92))}%`;
 };
 stage.addEventListener('pointerdown',e=>{
   dragging=true;stage.classList.add('is-dragging');startX=e.clientX;baseX=currentX;stage.setPointerCapture(e.pointerId);
 });
 stage.addEventListener('pointermove',e=>{
   if(!dragging)return;setX(baseX+(e.clientX-startX));
 });
 stage.addEventListener('pointerup',()=>{dragging=false;stage.classList.remove('is-dragging')});
 stage.addEventListener('pointercancel',()=>{dragging=false;stage.classList.remove('is-dragging')});
 stage.addEventListener('wheel',e=>{
   if(window.innerWidth>900){e.preventDefault();setX(currentX-(e.deltaY||e.deltaX)*.7)}
 },{passive:false});

 document.querySelectorAll('.timeline-node').forEach(node=>{
   const btn=node.querySelector('.node-trigger');
   btn?.addEventListener('click',e=>{
     e.stopPropagation();
     document.querySelectorAll('.timeline-node.active').forEach(n=>{if(n!==node)n.classList.remove('active')});
     node.classList.toggle('active');
   });
 });
})();

/* V24 capability system interaction */
(function(){
 const field=document.querySelector('#capField'), engine=document.querySelector('#capEngine'), counter=document.querySelector('#capCounter'), scan=document.querySelector('.cap-scan');
 if(!field)return;
 const cards=[...field.querySelectorAll('.cap-card')];
 cards.forEach((card,i)=>{
   card.addEventListener('mouseenter',()=>{
     cards.forEach(c=>c.classList.remove('active'));card.classList.add('active');
     if(counter)counter.textContent=`0${i+1} — 04`;
     if(scan)scan.style.left=`${i*25+12.5}%`;
   });
   card.addEventListener('click',()=>card.classList.toggle('active'));
 });
 field.addEventListener('pointermove',e=>{
   const r=field.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
   field.style.setProperty('--mx',`${x}px`);field.style.setProperty('--my',`${y}px`);
   if(engine){const ex=(x/r.width-.5)*8, ey=(y/r.height-.5)*-5;engine.style.transform=`translate(${ex}px,${ey}px) rotateX(${ey*.25}deg) rotateY(${ex*.35}deg)`}
 });
 field.addEventListener('pointerleave',()=>{if(engine)engine.style.transform=''});
})();


/* V25 content wiring: wall frames, case cards and keyboard access open the case-study modal */
document.querySelectorAll('.wall-frame[data-project],.case-card[data-project]').forEach(el=>{
  el.addEventListener('click',()=>openProject(el.dataset.project));
  el.addEventListener('mouseenter',()=>cursor.classList.add('hover'));
  el.addEventListener('mouseleave',()=>cursor.classList.remove('hover'));
});
document.querySelectorAll('.wall-frame[href],.hire-btn').forEach(el=>{
  el.addEventListener('mouseenter',()=>cursor.classList.add('hover'));
  el.addEventListener('mouseleave',()=>cursor.classList.remove('hover'));
});
document.querySelectorAll('.object-project').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(el.dataset.project)}}));


/* V26 hero parallax: portfolio type, script "My" and the photo drift at different depths */
(function(){
 const hero=document.querySelector('#heroV26'); if(!hero)return;
 const type=hero.querySelector('.hv-portfolio'), my=hero.querySelector('.hv-my'), person=hero.querySelector('.hv-person');
 const fine=window.matchMedia('(pointer:fine)').matches && window.innerWidth>900;
 let mx=0,sy=0;
 const set=()=>{
  type.style.setProperty('--px',(mx*-14)+'px'); type.style.setProperty('--py',(sy*.2)+'px');
  my.style.setProperty('--px',(mx*-26)+'px');   my.style.setProperty('--py',(sy*.1)+'px');
  person.style.setProperty('--px',(mx*10)+'px');
 };
 if(fine) hero.addEventListener('pointermove',e=>{mx=e.clientX/window.innerWidth-.5;set()});
 window.addEventListener('scroll',()=>{sy=Math.min(window.scrollY,window.innerHeight);set()},{passive:true});
})();

/* V27 logos + campaign photos for the case-study modal */
projectData['01'].logo='<span class="brand-logo" style="--lg-bg:#ffffff;--lh:3.2;--d:0.0s"><img src="./assets/logos/lexpure.webp" alt="Lexpure logo" loading="lazy" decoding="async"></span>';projectData['01'].photo='./assets/work/lexpure-campaign.webp';projectData['01'].photoAlt='Lexpure campaign featuring Kareena Kapoor Khan';
projectData['02'].logo='<span class="brand-logo" style="--lg-bg:#ffffff;--lh:4.6;--d:0.0s"><img src="./assets/logos/ranjit.webp" alt="Ranjit logo" loading="lazy" decoding="async"></span>';projectData['02'].photo='./assets/work/ranjit-campaign.webp';projectData['02'].photoAlt='Ranjit campaign featuring Ayushmann Khurrana';
projectData['03'].logo='<span class="brand-logo" style="--lg-bg:#ffffff;--lh:4.0;--d:0.0s"><img src="./assets/logos/hadvanis.webp" alt="Hadvani\'s logo" loading="lazy" decoding="async"></span>';
projectData['04'].logo='<span class="brand-logo" style="--lg-bg:#ffffff;--lh:4.8;--d:0.0s"><img src="./assets/logos/parksyde.webp" alt="Parksyde logo" loading="lazy" decoding="async"></span>';
projectData['05'].logo='<span class="brand-logo" style="--lg-bg:#ffffff;--lh:4.4;--d:0.0s"><img src="./assets/logos/jivraj9.webp" alt="Jivraj9 logo" loading="lazy" decoding="async"></span>';
projectData['06'].logo='<span class="brand-logo flush" style="--lg-bg:#111111;--lh:2.6;--d:0.0s"><img src="./assets/logos/kallisto.webp" alt="Kallisto Miorah logo" loading="lazy" decoding="async"></span>';
projectData['07'].logo='<span class="brand-logo flush" style="--lg-bg:#0f3a65;--lh:3.0;--d:0.0s"><img src="./assets/logos/jadeblue.webp" alt="JadeBlue logo" loading="lazy" decoding="async"></span>';

projectData['03'].photo='./assets/work/hadvanis-campaign.webp';projectData['03'].photoAlt="Hadvani's campaign — Savour the legacy";
projectData['05'].photo='./assets/work/jivraj9-campaign.webp';projectData['05'].photoAlt='Jivraj9 campaign featuring Neena Gupta';
projectData['06'].photo='./assets/work/kallisto-campaign.webp';projectData['06'].photoAlt='Kallisto Miorah campaign featuring Tara Sutaria';
projectData['07'].photo='./assets/work/jadeblue-campaign.webp';projectData['07'].photoAlt='JadeBlue × Jasprit Bumrah campaign';

/* V28 hexagon wall: spotlight in the middle, one frame per brand around it */
(function(){
 const stage=document.querySelector('#wallStage'); if(!stage)return;
 const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 let ready=false;
 const hang=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){stage.classList.remove('pre');hang.disconnect();setTimeout(()=>{ready=true;if(vis)start()},1700)}}),{threshold:.15});
 hang.observe(stage);
 const frames=[...stage.querySelectorAll('.hw-p .wf-photo')], slots=frames.map(f=>f.closest('.hw-slot'));
 const plates=[...stage.querySelectorAll('.cf-plate')], dots=[...stage.querySelectorAll('.cf-dot')];
 const now=stage.querySelector('#spotNow'), beam=stage.querySelector('#wallBeam');
 let cur=0, ang=null, timer=null, vis=false, resume=null;
 const aim=k=>{
  cur=k;
  const sr=stage.getBoundingClientRect(), r=slots[k].getBoundingClientRect();
  const dx=r.left-sr.left+r.width/2-sr.width/2, dy=r.top-sr.top+r.height/2-sr.height/2;
  let a=Math.atan2(dy,dx)*180/Math.PI;
  if(ang!==null){while(a-ang>180)a-=360;while(a-ang<-180)a+=360}
  ang=a;
  beam.style.setProperty('--ba',a+'deg'); beam.style.setProperty('--bd',Math.hypot(dx,dy)+'px'); beam.style.setProperty('--bw',(r.width*1.35)+'px');
  stage.classList.add('has-lit','ready');
  frames.forEach((f,n)=>f.classList.toggle('lit',n===k));
  plates.forEach((p,n)=>p.classList.toggle('on',n===k));
  dots.forEach((d,n)=>d.classList.toggle('on',n===k));
  now.textContent=frames[k].dataset.name;
 };
 const step=()=>aim((cur+1)%frames.length);
 const start=()=>{if(reduce||!ready||timer)return;if(!stage.classList.contains('ready'))aim(0);timer=setInterval(step,3300)};
 const stop=()=>{clearInterval(timer);timer=null;clearTimeout(resume)};
 const later=ms=>{clearTimeout(resume);resume=setTimeout(start,ms)};
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;vis?start():stop()}),{threshold:.2}).observe(stage);
 if(reduce){stage.classList.add('still')}
 frames.forEach((f,k)=>{
  f.addEventListener('click',()=>openProject(f.dataset.project));
  f.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||reduce||!ready)return;stop();aim(k);cursor.classList.add('hover')});
  f.addEventListener('pointerleave',e=>{if(e.pointerType==='touch'||reduce)return;cursor.classList.remove('hover');later(900)});
 });
 plates.forEach(p=>{p.addEventListener('click',()=>openProject(p.dataset.project));
  p.addEventListener('mouseenter',()=>cursor.classList.add('hover'));p.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 dots.forEach(d=>d.addEventListener('click',()=>{stop();ready=true;aim(+d.dataset.k);later(6000)}));
 let rz;window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(stage.classList.contains('ready'))aim(cur)},150)});
})();

/* ================================================================
   V29 — HADVANI'S PACKAGING: floating 3D packs + story clouds
   ================================================================ */
projectData['03'].packsIntro={
 kicker:'The packaging — every pack, a story',
 title:'Every pack<br><em>tells a tale.</em>',
 text:'Eight packs, eight stories. Each one carries the history of the snack inside it, from the royal makhana of Darbhanga to the Mughal kitchens of Ratlam. Hover a pack to turn it; the cloud beside it is the story printed on its back.'
};
projectData['03'].packs=[
 {name:'Tandoori Tikka',line:'Makhahaha',kind:'pouch',img:'./assets/packs/tandoori-tikka.webp',c:'#ff6b81',c2:'#ff9aa8',ink:'#3b0710',glow:'#e8483a',
  story:'Once upon a time in enchanting Madhubani, Bihar, a group of humble farmers cultivated the magical flavours of Makhana. Fast forward to today, and Makhana is the talk of the town, popping up everywhere from Darbhanga to distant corners of the country. But let’s not forget its royal roots! Back in the day, King Darbhanga himself couldn’t resist the allure of these crunchy delights, showering his kingdom with the bounty of Makhana. Personally, we love the crunch! How do you like to munch your makhana?'},
 {name:'Cashew Cake Rusk',line:'Bannokee',kind:'box',img:'./assets/packs/cashew-rusk.webp',c:'#fff05a',c2:'#fff7a6',ink:'#3a2600',glow:'#c9a43c',
  story:'As the tale goes, in the late 16th-century city of Shiraz (Persia), Farid Khameer, the then-prominent baker accidentally left the bread in the oven for too long, and thus, ‘Rasq’ was born — eventually becoming ‘rusk’ in English and other European languages through the journey along Venice and Istanbul. Once again, the Brits introduced this baked delicacy to India during their colonial escapades. This is Rusk’s Taste Ki Kahaani.'},
 {name:'Cheese N Herbs',line:'Makhahaha',kind:'pouch',img:'./assets/packs/cheese-n-herbs.webp',c:'#c8f53a',c2:'#e4ff8a',ink:'#243000',glow:'#a9b52a',
  story:'Once upon a time in enchanting Madhubani, Bihar, a group of humble farmers cultivated the magical flavours of Makhana. Fast forward to today, and Makhana is the talk of the town, popping up everywhere from Darbhanga to distant corners of the country. But let’s not forget its royal roots! Back in the day, King Darbhanga himself couldn’t resist the allure of these crunchy delights, showering his kingdom with the bounty of Makhana. Personally, we love the crunch! How do you like to munch your makhana?'},
 {name:'Coconut Cookies',line:'Bannokee',kind:'box',img:'./assets/packs/coconut-cookies.webp',c:'#46f0b0',c2:'#a6ffd9',ink:'#2c0b58',glow:'#6b3fb5',
  story:'In the 7th century, a Persian culinarian’s oops with flour, sugar, and butter gifted us the world’s first-ever cookies! Travelling down the Silk Road, these delights reached Europe, sparking a variation of flavours. Fast-forward to the 18th century: Brits traded tantalising tales and treats in India, introducing these buttery delights. Similarly, in the 1930s, American baker Ruth Graves Wakefield incidentally invented Choco Chip Cookies. This is Cookies’ Taste Ki Kahaani.'},
 {name:'Dal Mooth',line:'Namkeen',kind:'can',img:'./assets/packs/dal-mooth.webp',c:'#ffa877',c2:'#ffd0b3',ink:'#3b1a08',glow:'#a8724a',
  story:'Dal Mooth with dry fruits is like a crunchy time traveller from Northern India’s kitchens! Its story starts with lentils — moong dal and chana dal, fried to crispy perfection and spiced up with a kick of chilli. But here’s the twist: this snack got a modern makeover with the entry of dry fruits like raisins, cashews, and almonds, adding a sweet surprise to its savoury tale. Over time, its unique tangy and delicious texture has been cherished by people across the nation. Don’t compromise on the richness of health and taste, try this today!'},
 {name:'Dryfruit Kachori',line:'Namkeen',kind:'can',img:'./assets/packs/dryfruit-kachori.webp',c:'#ffb81c',c2:'#ffd66e',ink:'#3a1c00',glow:'#f29b26',
  story:'Once upon a time in the great lands of Marwar, a delight known as kachori was born. Back in the day, Marwar served as a hub for trade routes, granting Marwaris access to the finest produce. It’s no wonder they lay claim to this culinary gem. Their knack for creativity shines through in kachori, as they masterfully combine ingredients to create the best flavours. The use of mild spices like dhaniya and saunf further solidifies its connection to Marwar, as these spices are known to complement the region’s climate. We suggest you taste our new premium Dry Kachoris, which speak the tales of Marwar’s rich heritage.'},
 {name:'Garlic Masala Murmura',line:'Namkeen',kind:'can',img:'./assets/packs/garlic-masala-murmura.webp',c:'#ff7a3c',c2:'#ffab80',ink:'#2e0e00',glow:'#e8742a',
  story:'Tales of the tiny flavourful pearls that pop! Murmura a.k.a. puffed rice came into the picture out of an experiment in the laboratory of Mr. Alexander P. Anderson. Little did he know that this discovery would make him a star of the snacking industry. Fine-selected Murmura, when fused with exotic spices and other savouries, churns out delicious snackable munchies which are equally low on the calorie chart! Would you like to grab this irresistible snack and yet not give up on your weight loss goals?'},
 {name:'Ratlami Sev',line:'Namkeen',kind:'can',img:'./assets/packs/ratlami-sev.webp',c:'#ffd83a',c2:'#ffec96',ink:'#3a2000',glow:'#f0a020',
  story:'Once upon a time, the Mughals visited Ratlam in Madhya Pradesh. They were craving seviyan but requested it be made with gram flour — and voila, the delicious Ratlami Sev was created. It is not just a snack story but a fable of flavours passed through generations. It holds the essence of a community’s culinary traditions. We honour the craftsmen and the rich heritage of Ratlami Sev, which has now spread its deliciousness all over India. What complements your bite of Ratlami Sev? (For us, it’s tea!)'}
];

(function(){
 const extra=document.querySelector('#modalExtra'); if(!extra)return;
 const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 const kinds={pouch:'Pouch',box:'Box',can:'Canister'};
 const pad=n=>String(n).padStart(2,'0');
 let io=null;

 function build(id){
  if(io){io.disconnect();io=null}
  const p=projectData[id];
  extra.innerHTML='';
  if(!p||!p.packs){extra.hidden=true;return}
  extra.hidden=false;
  const t=p.packsIntro, n=p.packs.length;
  let h='<header class="pk-head"><span class="pk-kicker">'+t.kicker+'</span><h3>'+t.title+'</h3><p>'+t.text+'</p>'
   +'</header><div class="pk-rail"><span>'+pad(n)+' packs · '+pad(n)+' stories</span><i><b id="pkBar"></b></i><span id="pkNow">00 / '+pad(n)+'</span></div><div class="pk-list">';
  p.packs.forEach((k,i)=>{
   const words=k.story.split(' ').map((w,j)=>'<span class="sw" style="--w:'+j+'">'+w+'</span>').join(' ');
   h+='<article class="pk-row pk-'+k.kind+'" data-i="'+i+'" style="--c:'+k.c+';--c2:'+k.c2+';--ink:'+k.ink+';--glow:'+k.glow+'">'
    +'<div class="pk-stage"><span class="pk-halo"></span><span class="pk-no">'+pad(i+1)+'</span>'
    +'<div class="pk-tilt"><div class="pk-float"><img src="'+k.img+'" alt="Hadvani’s '+k.name+' packaging" loading="lazy" decoding="async"></div></div>'
    +'<span class="pk-shadow"></span><span class="pk-tag">'+k.line+' · '+kinds[k.kind]+'</span></div>'
    +'<div class="pk-link" aria-hidden="true"><i></i><i></i><i></i></div>'
    +'<div class="pk-cloud"><div class="pk-cloud-body">'
    +'<span class="pk-puffs" aria-hidden="true"><i class="t1"></i><i class="t2"></i><i class="t3"></i><i class="t4"></i><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="l1"></i><i class="r1"></i></span>'
    +'<div class="pk-copy"><span class="pk-ck">Printed on the pack · '+pad(i+1)+'</span><h5>'+k.name+'</h5><p>'+words+'</p></div>'
    +'</div></div></article>';
  });
  extra.innerHTML=hxWrap(p,h+'</div>');

  const rows=[...extra.querySelectorAll('.pk-row')], bar=extra.querySelector('#pkBar'), now=extra.querySelector('#pkNow');
  if(reduce){rows.forEach(r=>r.classList.add('in'));}
  else{
   io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
     e.target.classList.add('in');
     const k=+e.target.dataset.i+1;
     if(now)now.textContent=pad(k)+' / '+pad(n);
     if(bar)bar.style.width=(k/n*100)+'%';
    }
   }),{root:modal,threshold:.35});
   rows.forEach(r=>io.observe(r));
  }
  hxInit(p,extra);

  // pointer tilt: turn the pack in 3D under the cursor
  rows.forEach(r=>{
   const st=r.querySelector('.pk-stage'), tilt=r.querySelector('.pk-tilt');
   st.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const b=st.getBoundingClientRect(), x=(e.clientX-b.left)/b.width-.5, y=(e.clientY-b.top)/b.height-.5;
    tilt.style.transform='rotateY('+(x*34)+'deg) rotateX('+(-y*16)+'deg) scale(1.04)';
    cursor.classList.add('hover');
   });
   st.addEventListener('pointerleave',()=>{tilt.style.transform='';cursor.classList.remove('hover')});
  });
 }

 const _open=openProject;
 openProject=function(id){build(id);_open(id)};
})();

/* ================================================================
   V30 — HADVANI'S IN THREE PARTS: 01 Snapshot · 02 Packaging · 03 The Wall
   ================================================================ */
const HX_WALL=[
 {f:'01-taste-born-from-the-land',t:'Taste born from the land'},
 {f:'02-taste-ki-kahaani',t:'Taste की कहानी'},
 {f:'03-flavours-speak-in-silences',t:'Flavours that speak in silences'},
 {f:'04-vanela-gathiya-shelf',t:'Vanela Gathiya — the pantry shelf'},
 {f:'05-lahsuniya-chilli-picnic',t:'Lahsuniya Chilli Wackies — a picnic basket'},
 {f:'06-retro-tv',t:'Savour the legacy — on air'},
 {f:'07-namkeen-ki-kahaani-poster',t:'Namkeen की कहानी — print'},
 {f:'08-echoes-of-everyday-india',t:'Echoes of everyday India'},
 {f:'09-bhavnagari-gathiya',t:'Bhavnagari Gathiya — Gujarat’s gift to quiet mornings'},
 {f:'10-swad-ki-purani-partein',t:'स्वाद की पुरानी परतें'},
 {f:'11-choco-bites-kitchen',t:'Grainzo Choco Bites — the great kitchen heist'},
 {f:'12-namkeen-ke-rang',t:'नमकीन के कुछ रंग'},
 {f:'13-chai-rusk',t:'चाय — for the 6 AM solitude'},
 {f:'14-ek-swad-har-subah',t:'एक स्वाद, जो हर सुबह दस्तक देता है'}
].map(x=>({src:'./assets/wall/'+x.f+'.webp',t:x.t}));
const HX_REELS=[
 {f:'bhavnagri-gathiya',t:'Bhavnagri Gathiya'},
 {f:'sweet-chevdo',t:'Sweet Chevdo'},
 {f:'aloo-sev',t:'Aloo Sev'},
 {f:'navratna-chivdo',t:'Navratna Chivdo'}
].map(x=>({src:'./assets/videos/'+x.f+'.mp4',poster:'./assets/videos/'+x.f+'.webp',t:x.t}));
projectData['03'].showcase={snapPacks:[0,1,7],snapFrames:[0,3,4,6],snapReels:[0,1]};

function hxVideo(r,cls){
 return '<figure class="hx-video '+(cls||'')+'"><video muted loop playsinline preload="none" poster="'+r.poster+'"><source src="'+r.src+'" type="video/mp4"></video>'
  +'<button class="hx-sound" type="button" aria-label="Turn sound on for '+r.t+'"><span class="hx-eq"><i></i><i></i><i></i></span><b>Sound off</b></button>'
  +'<button class="hx-expand" type="button" aria-label="Open '+r.t+' full screen">⤢</button>'
  +'<figcaption><span>Reel · Taste की कहानी</span>'+r.t+'</figcaption></figure>';
}

function hxWrap(p,packsHtml){
 const sc=p.showcase; if(!sc)return packsHtml;
 const pad=n=>String(n).padStart(2,'0');
 let h='<nav class="hx-nav" aria-label="Hadvani’s sections">'
  +'<button data-go="hxSnap"><i>01</i>Snapshot</button><button data-go="hxPacks"><i>02</i>Packaging</button><button data-go="hxWall"><i>03</i>The wall</button></nav>';

 // 01 — SNAPSHOT
 h+='<section class="hx-sec hx-snap" id="hxSnap"><header class="hx-head"><span class="hx-num">01 — Snapshot</span>'
  +'<h3>The brand<br><em>at a glance.</em></h3><p>A few packs, a few frames, a few films. The quickest way into a brand built on nostalgia.</p></header>'
  +'<div class="hx-packband">';
 sc.snapPacks.forEach((i,n)=>{const k=p.packs[i];
  h+='<button class="hx-pack" data-pack="'+i+'" style="--c:'+k.c+';--d:'+(n*.7)+'s" aria-label="Read the '+k.name+' story">'
   +'<span class="hx-pack-glow"></span><img src="'+k.img+'" alt="Hadvani’s '+k.name+' packaging" loading="lazy" decoding="async"><span class="hx-pack-name">'+k.name+' <i>↓ story</i></span></button>';
 });
 h+='<span class="hx-band-word" aria-hidden="true">Savour the legacy</span></div><div class="hx-snapgrid">'+hxVideo(HX_REELS[sc.snapReels[0]],'r1')+'<div class="hx-frames">';
 sc.snapFrames.forEach((i,n)=>{const w=HX_WALL[i];
  h+='<button class="hx-frame" data-wall="'+i+'" style="--r:'+[-2,1.5,1,-1.5][n]+'deg"><img src="'+w.src+'" alt="'+w.t+'" loading="lazy" decoding="async"></button>';
 });
 h+='</div>'+hxVideo(HX_REELS[sc.snapReels[1]],'r2')+'</div></section>';

 // 02 — PACKAGING
 h+='<section class="hx-sec" id="hxPacks"><span class="hx-num">02 — Packaging</span>'+packsHtml+'</section>';

 // 03 — THE WALL
 const sizes=['l','m','s','m','l','s','m','m','s','l','m','s','l','m'];
 const drops=[34,70,46,90,28,64,40,84,52,30,76,44,60,38];
 const tilt=[-1.6,1.2,-.8,1.8,-1.2,.9,-1.8,1.1,-.6,1.5,-1.3,.7,-1,1.4];
 const finish=['wood','gold','black','wood','gold','black','wood','black','gold','wood','gold','black','wood','gold'];
 h+='<section class="hx-sec hx-wall" id="hxWall"><header class="hx-head"><span class="hx-num">03 — The wall</span>'
  +'<h3>Hung on<br><em>the wall.</em></h3><p>'+pad(HX_WALL.length)+' frames from the social feed, in the order they went up. Click any frame to see it full size.</p></header>'
  +'<div class="hx-plaster"><div class="hx-hangs">';
 HX_WALL.forEach((w,i)=>{
  h+='<div class="hx-hang hx-'+sizes[i]+' hx-'+finish[i]+'" style="--drop:'+drops[i]+'px;--tilt:'+tilt[i]+'deg;--sd:'+(i%5)*.6+'s">'
   +'<span class="hx-nail" aria-hidden="true"></span><svg class="hx-wire" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><polyline points="8,40 50,1 92,40"/></svg>'
   +'<button class="hx-art" data-wall="'+i+'"><span class="hx-mat"><img src="'+w.src+'" alt="'+w.t+'" loading="lazy" decoding="async"></span></button>'
   +'<span class="hx-plate">'+pad(i+1)+' · '+w.t+'</span></div>';
 });
 h+='</div><div class="hx-reels"><div class="hx-reels-head"><span class="hx-num">On screen</span><h4>Four snacks, four short films.</h4></div><div class="hx-reel-row">'
  +HX_REELS.map(r=>hxVideo(r,'')).join('')+'</div></div></div></section>';
 return h;
}

/* lightbox, shared by frames and reels */
const hxLB=(()=>{
 const el=document.createElement('div');
 el.className='hx-lb';el.setAttribute('aria-hidden','true');
 el.innerHTML='<button class="hx-lb-x" type="button">CLOSE ×</button><button class="hx-lb-p" type="button" aria-label="Previous">←</button><figure class="hx-lb-fig"></figure><button class="hx-lb-n" type="button" aria-label="Next">→</button><span class="hx-lb-c"></span>';
 document.body.appendChild(el);
 const fig=el.querySelector('.hx-lb-fig'), cap=el.querySelector('.hx-lb-c');
 let list=[],i=0;
 const show=()=>{const it=list[i];
  fig.innerHTML=it.poster?'<video controls autoplay playsinline poster="'+it.poster+'" src="'+it.src+'"></video>':'<img src="'+it.src+'" alt="'+it.t+'">';
  cap.textContent=String(i+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0')+' — '+it.t;
 };
 const open=(l,k)=>{list=l;i=k;show();el.classList.add('open');el.setAttribute('aria-hidden','false')};
 const close=()=>{el.classList.remove('open');el.setAttribute('aria-hidden','true');fig.innerHTML=''};
 const step=d=>{i=(i+d+list.length)%list.length;show()};
 el.querySelector('.hx-lb-x').addEventListener('click',close);
 el.querySelector('.hx-lb-p').addEventListener('click',()=>step(-1));
 el.querySelector('.hx-lb-n').addEventListener('click',()=>step(1));
 el.addEventListener('click',e=>{if(e.target===el)close()});
 window.addEventListener('keydown',e=>{
  if(!el.classList.contains('open'))return;
  if(e.key==='Escape'){close();e.stopImmediatePropagation()}
  if(e.key==='ArrowRight')step(1); if(e.key==='ArrowLeft')step(-1);
 },true);
 return {open,close};
})();

let hxVidIO=null, hxRevealIO=null, hxMusicWas=false;
function hxInit(p,root){
 if(hxVidIO){hxVidIO.disconnect();hxVidIO=null}
 if(hxRevealIO){hxRevealIO.disconnect();hxRevealIO=null}
 if(!p.showcase)return;

 root.querySelectorAll('.hx-nav button').forEach(b=>b.addEventListener('click',()=>{
  const t=root.querySelector('#'+b.dataset.go); if(!t)return;
  modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'});
 }));
 root.querySelectorAll('.hx-pack').forEach(b=>b.addEventListener('click',()=>{
  const row=root.querySelectorAll('.pk-row')[+b.dataset.pack]; if(!row)return;
  modal.scrollTo({top:modal.scrollTop+row.getBoundingClientRect().top-90,behavior:'smooth'});
 }));
 root.querySelectorAll('[data-wall]').forEach(b=>b.addEventListener('click',()=>hxLB.open(HX_WALL,+b.dataset.wall)));
 root.querySelectorAll('button,.hx-art,.hx-frame').forEach(b=>{
  b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));
  b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'));
 });

 // videos: play muted while on screen, one with sound at a time
 const vids=[...root.querySelectorAll('.hx-video')];
 const muteAll=except=>vids.forEach(f=>{if(f!==except){f.querySelector('video').muted=true;f.classList.remove('loud');f.querySelector('.hx-sound b').textContent='Sound off'}});
 vids.forEach(f=>{
  const v=f.querySelector('video');
  f.querySelector('.hx-sound').addEventListener('click',e=>{
   e.stopPropagation();
   const on=v.muted; muteAll(f);
   v.muted=!on; f.classList.toggle('loud',on); f.querySelector('.hx-sound b').textContent=on?'Sound on':'Sound off';
   if(on){hxMusicWas=!music.paused; music.pause(); v.play().catch(()=>{})}
   else if(hxMusicWas){music.play().catch(()=>{}); hxMusicWas=false}
  });
  f.querySelector('.hx-expand').addEventListener('click',e=>{
   e.stopPropagation(); muteAll(null); v.pause();
   hxLB.open(HX_REELS,HX_REELS.findIndex(r=>v.querySelector('source').getAttribute('src')===r.src));
  });
 });
 hxVidIO=new IntersectionObserver(es=>es.forEach(e=>{
  const v=e.target.querySelector('video');
  if(e.isIntersecting){v.play().catch(()=>{})} else {v.pause()}
 }),{root:modal,threshold:.45});
 vids.forEach(f=>hxVidIO.observe(f));

 // step-by-step reveal for snapshot + wall pieces
 const bits=[...root.querySelectorAll('.hx-head,.hx-pack,.hx-frame,.hx-video,.hx-hang,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 hxRevealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');hxRevealIO.unobserve(e.target)}}),{root:modal,threshold:.12});
 bits.forEach(b=>hxRevealIO.observe(b));
}

/* closing the case study stops every film and the lightbox */
new MutationObserver(()=>{
 if(modal.classList.contains('open'))return;
 document.querySelectorAll('#modalExtra video').forEach(v=>{v.pause();v.muted=true});
 hxLB.close();
 if(hxMusicWas){music.play().catch(()=>{});hxMusicWas=false}
}).observe(modal,{attributes:true,attributeFilter:['class']});

/* ================================================================
   V31 — HADVANI'S BRAND SUMMARY: paper, navy + saffron, editorial type
   ================================================================ */
projectData['03'].feature={
 tagline:'Savour the legacy',
 origin:'Premium snacking · Gokul',
 question:'What if every bite came with a <em>memory?</em>',
 chapters:[
  {hi:'स्वाद',k:'The brand',
   p:'That became the starting point for Hadvani’s — a <mark>premium snacking brand from Gokul built around nostalgia</mark>. From shaping the brand identity and positioning to developing its packaging and communication, I brought the idea of <mark>traditional flavours and familiar memories</mark> into the heart of the brand.'},
  {hi:'कहानी',k:'The packaging — more than just a pack',go:'hxPacks',goLabel:'Read the 8 pack stories',
   p:'I developed the idea of turning <mark>every pack into a little piece of storytelling</mark>. Each pack carried a story inspired by the past, giving the packaging its own character and helping Hadvani’s <mark>stand apart on the shelf</mark>.'},
  {hi:'दिल से',k:'The campaign — Dil Se Namkeen',go:'hxWall',goLabel:'See the campaign wall',
   p:'The nostalgia didn’t stop at packaging. I shaped the brand’s launch campaign around <mark>“Dil Se Namkeen”</mark>, carrying the same thought into social media and everyday content — turning <mark>familiar traditions, stories and memories into reasons to connect</mark> with the brand.'}
 ],
 pull:'Every pack, a story. <em>Every bite, a memory.</em>',
 role:['Brand identity','Positioning','Packaging','Launch campaign','Social media'],
 ticker:['Savour the legacy','दिल से नमकीन','Taste की कहानी','Every bite, a memory','स्वाद की पुरानी परतें']
};

(function(){
 const content=document.querySelector('.modal-content'); if(!content)return;
 const host=document.createElement('div'); host.className='modal-feature'; host.id='modalFeature';
 content.insertBefore(host,document.querySelector('#modalTitle'));
 let io=null;
 const pad=n=>String(n).padStart(2,'0');
 function render(id){
  if(io){io.disconnect();io=null}
  const p=projectData[id], f=p&&p.feature;
  modal.classList.toggle('has-feature',!!f);
  if(!f){host.innerHTML='';return}
  const letters=p.title.split('').map((c,i)=>'<span style="--i:'+i+'">'+(c===' '?'&nbsp;':c)+'</span>').join('');
  const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i>✦</i>').join('');
  if(f.theme==='j9'){host.innerHTML=j9Feature(p,f);}else if(f.theme==='lx'){host.innerHTML=lxFeature(p,f);}else if(f.theme==='km'){host.innerHTML=kmFeature(p,f);}else if(f.theme==='pk'){host.innerHTML=pkFeature(p,f);}else if(f.theme==='rj'){host.innerHTML=rjFeature(p,f);}else if(f.theme==='jb'){host.innerHTML=jbFeature(p,f);}else{
  let h='<section class="hz">'
   +'<div class="hz-paper">'
   +'<div class="hz-top hz-r"><span class="hz-logo">'+(p.logo||'')+'</span><span class="hz-tag">· '+f.tagline+' ·</span><span class="hz-origin">'+f.origin+'</span></div>'
   +'<h2 class="hz-title" aria-label="'+p.title+'">'+letters+'</h2>'
   +'<div class="hz-lead hz-r"><span class="hz-q">The question that started it</span><p>'+f.question+'</p>'
   +'<svg class="hz-swash" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20 C 70 4, 150 4, 296 14"/></svg></div>'
   +'<div class="hz-grid">'
   +'<figure class="hz-photo hz-r"><span class="hz-tape t1"></span><span class="hz-tape t2"></span><img src="'+p.photo+'" alt="'+(p.photoAlt||'')+'" loading="lazy" decoding="async"><figcaption>Launch visual · Dil Se Namkeen</figcaption></figure>'
   +'<div class="hz-chapters">';
  f.chapters.forEach((c,i)=>{
   h+='<article class="hz-ch hz-r" style="--d:'+(i*.08)+'s"><span class="hz-hi" aria-hidden="true">'+c.hi+'</span>'
    +'<header><b>'+pad(i+1)+'</b><span>'+c.k+'</span></header><p>'+c.p+'</p>'
    +(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>';
  });
  h+='</div></div>'
   +'<blockquote class="hz-pull hz-r">'+f.pull+'</blockquote>'
   +'<div class="hz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div>'
   +'</div><div class="hz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
  host.innerHTML=h;}
  host.querySelectorAll('.hz-go').forEach(b=>{
   b.addEventListener('click',()=>{const t=document.getElementById(b.dataset.go); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})});
   b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'));
  });
  const bits=[...host.querySelectorAll('.hz-r,.hz-title')];
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:modal,threshold:.2});
  bits.forEach(b=>io.observe(b));
 }
 const _open=openProject;
 openProject=function(id){render(id);_open(id)};
})();

/* ================================================================
   V32 — JIVRAJ9: brand summary · on the road · brand films · the chai shelf
   ================================================================ */
const J9_CUP='<svg class="j9-cup" viewBox="0 0 120 96" aria-hidden="true"><g class="j9-steam"><path d="M42 30c-6-8 6-12 0-22"/><path d="M58 30c-6-8 6-12 0-22"/><path d="M74 30c-6-8 6-12 0-22"/></g><ellipse cx="58" cy="86" rx="50" ry="8" fill="#b10f16"/><ellipse cx="58" cy="83" rx="44" ry="6" fill="#e0262d"/><path d="M14 36h88c0 28-14 46-44 46S14 64 14 36z" fill="#d7141c"/><path d="M100 44c14-2 18 16 2 22" fill="none" stroke="#d7141c" stroke-width="7"/><ellipse cx="58" cy="36" rx="44" ry="7" fill="#c46b2c"/><ellipse cx="58" cy="36" rx="44" ry="7" fill="none" stroke="#e0262d" stroke-width="3"/><path d="M17 50 Q58 58 99 50" fill="none" stroke="#f2c14e" stroke-width="1.6"/><path d="M62 52c-8 0-9 10-1 10 5 0 7-4 6-8l-6 16" fill="none" stroke="#f2c14e" stroke-width="2"/></svg>';
const J9_POT='<svg class="j9-pot" viewBox="0 0 150 120" aria-hidden="true"><g class="j9-steam"><path d="M128 24c-6-8 6-12 0-20"/></g><path d="M112 70c14-8 16-26 22-40" fill="none" stroke="#c9111a" stroke-width="10" stroke-linecap="round"/><path d="M30 56c-20 0-22 30-2 30" fill="none" stroke="#c9111a" stroke-width="8"/><ellipse cx="72" cy="76" rx="48" ry="38" fill="#d7141c"/><ellipse cx="58" cy="62" rx="16" ry="10" fill="#ff6a6f" opacity=".5"/><ellipse cx="72" cy="40" rx="28" ry="7" fill="#b10f16"/><circle cx="72" cy="30" r="7" fill="#d7141c"/><ellipse cx="72" cy="112" rx="40" ry="5" fill="#000" opacity=".18"/></svg>';
const J9_TIN='<svg class="j9-tin" viewBox="0 0 80 110" aria-hidden="true"><rect x="8" y="14" width="64" height="92" rx="6" fill="#0a5bb5"/><rect x="5" y="6" width="70" height="14" rx="4" fill="#f2c14e"/><rect x="16" y="40" width="48" height="26" rx="8" fill="#d7141c" stroke="#f2c14e" stroke-width="2.5"/><text x="40" y="59" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="16" fill="#fff">J9</text><text x="40" y="86" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="700" font-size="7" fill="#fff" letter-spacing="1">PREMIUM TEA</text></svg>';
const J9_JAR='<svg class="j9-jar" viewBox="0 0 80 110" aria-hidden="true"><rect x="16" y="4" width="48" height="12" rx="3" fill="#d7141c"/><path d="M12 18h56v80a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.8)" stroke-width="2"/><path d="M14 56h52v42a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#5a2a10"/><g fill="#7a3d18"><circle cx="24" cy="66" r="2"/><circle cx="40" cy="62" r="2"/><circle cx="54" cy="70" r="2"/><circle cx="32" cy="80" r="2"/><circle cx="50" cy="88" r="2"/></g></svg>';

const J9_KULHAD='<svg class="j9-kulhad" viewBox="0 0 120 110" aria-hidden="true"><g class="j9-steam"><path d="M48 26c-6-8 6-12 0-20"/><path d="M66 26c-6-8 6-12 0-20"/></g><ellipse cx="60" cy="102" rx="40" ry="6" fill="#000" opacity=".15"/><path d="M22 34h76l-10 60c-1 6-6 10-12 10H44c-6 0-11-4-12-10z" fill="#b5562b"/><path d="M22 34h76l-2 12H24z" fill="#9a4522"/><path d="M30 60h60M33 78h54" stroke="#d07a45" stroke-width="2" opacity=".6"/><ellipse cx="60" cy="34" rx="38" ry="8" fill="#c4692f"/><ellipse cx="60" cy="34" rx="32" ry="5.5" fill="#d9a066"/><path d="M60 56c-9 0-10 11-1 11 6 0 8-5 7-9l-7 18" fill="none" stroke="#f2c14e" stroke-width="2.2"/><path d="M44 30c4-2 8-2 12 0" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></svg>';
const J9_GLASS='<svg class="j9-glass" viewBox="0 0 120 110" aria-hidden="true"><g class="j9-steam"><path d="M52 22c-6-8 6-12 0-20"/><path d="M70 22c-6-8 6-12 0-20"/></g><ellipse cx="60" cy="104" rx="46" ry="5" fill="#000" opacity=".15"/><ellipse cx="60" cy="99" rx="46" ry="7" fill="#d7141c"/><ellipse cx="60" cy="96" rx="40" ry="5" fill="#e8343b"/><path d="M34 28h52l-7 64H41z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.85)" stroke-width="2"/><path d="M36 44h48l-5.6 46H41.6z" fill="#c9792f"/><path d="M36 44h48" stroke="#e6a868" stroke-width="3"/><path d="M38 34v54M82 34v54" stroke="rgba(255,255,255,.5)" stroke-width="1" stroke-dasharray="3 5"/><path d="M44 50v34" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/></svg>';

function j9Feature(p,f){
 const letters='JIVRAJ'.split('').map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join('')+'<b class="jz-nine" style="--i:6">9</b>';
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i>●</i>').join('');
 let h='<section class="jz"><div class="jz-hero">'
  +'<div class="jz-top hz-r"><span class="jz-logo">'+(p.logo||'')+'</span><span class="jz-tag">'+f.tagline+'</span><span class="jz-feat">'+f.origin+'</span></div>'
  +'<h2 class="jz-title hz-r" aria-label="'+p.title+'">'+letters+'</h2>'
  +'<svg class="jz-band hz-r" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path class="ln" d="M0 22 Q500 40 1000 22"/><path class="nine" d="M520 30c-26-2-30 26-6 26 16 0 24-12 18-24l-22 44"/></svg>'
  +'<div class="jz-lead hz-r"><span class="jz-q">The brief, in one line</span><p>'+f.question+'</p></div>'
  +'</div><div class="jz-body"><div class="jz-grid">'
  +'<figure class="jz-photo hz-r"><span class="jz-steam" aria-hidden="true"><i></i><i></i><i></i></span><img src="'+(f.photo||p.photo)+'" alt="'+(f.photoAlt||p.photoAlt||'')+'" loading="lazy" decoding="async"><figcaption><b>Kadak par,</b><span>kadwi nahi</span></figcaption></figure>'
  +'<div class="jz-chapters">';
 f.chapters.forEach((c,i)=>{
  h+='<article class="jz-ch hz-r" style="--d:'+(i*.08)+'s"><span class="jz-big" aria-hidden="true">0'+(i+1)+'</span>'
   +'<header><b>'+c.kicker+'</b><span>'+c.k+'</span></header><p>'+c.p+'</p>'
   +(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>';
 });
 h+='</div></div>'
  +'<blockquote class="jz-pull hz-r"><span>Kadak hai,</span><b>par kadwi nahi.</b><small>One brand. One clear voice. Every touchpoint connected.</small></blockquote>'
  +'<div class="jz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div>'
  +'</div><div class="jz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}

projectData['05'].feature={
 theme:'j9',
 photo:'./assets/j9/wall/12.webp',photoAlt:'Kadak par, kadwi nahi — Jivraj9 campaign featuring Neena Gupta',
 tagline:'Tea Group · Brand voice',
 origin:'Featuring Neena Gupta',
 question:'<span class="l1">A strong cup of tea.</span><span class="l2">A stronger</span><span class="l3">brand voice.</span>',
 chapters:[
  {kicker:'The brand',k:'One voice, end to end',go:'jxRoad',goLabel:'See it on the road',
   p:'I managed Jivraj9’s <mark>brand communication end to end</mark>, from day-to-day social media to campaign planning and creative development — building <mark>a consistent voice across platforms and outdoor touchpoints</mark>.'},
  {kicker:'The campaign',k:'Kadak hai, par kadwi nahi.',go:'jxFilms',goLabel:'Watch the brand films',
   p:'Featuring Neena Gupta, the campaign captured a simple product truth: <mark>tea should be strong, never bitter</mark>. I planned and developed the campaign communication, extending the central idea beyond the film to <mark>outdoor hoardings and the brand’s wider presence</mark>.'},
  {kicker:'Beyond the campaign',k:'Every day, every feed',go:'jxShelf',goLabel:'Browse the chai shelf',
   p:'I managed Jivraj9’s <mark>Instagram, Facebook and YouTube presence</mark>, overseeing daily content and communication. I also planned and developed social media extensions of the campaign, adapting its core message across formats while <mark>keeping the brand voice consistent</mark>.'}
 ],
 role:['Brand communication','Campaign planning','Social media','Outdoor','Film extensions'],
 ticker:['Hold my J9','Kadak par, kadwi nahi','Just detox, no drama','My chai’s got the real vibe','Tea for every mood']
};

const J9_WALL=['Premium J9 — shop online','Masale ka perfect balance','Relaxing aroma, premium indulgence','Jivraj9 Masala Tea','Some things never go out of style','Hold my J9','J9 Premium Tea — ordinary taste?','Woh kya hota hai bhai','An indulgent sip for royalty','Hold my J9 suits your swag','Hold my J9!','Kadak par, kadwi nahi','Tea for every mood, anytime, anywhere','My chai’s got the real vibe','Hold my J9 — my chai’s got the real vibe','Hold my J9 — red edition','Green Tea — just detox, no drama','Confidence never retires','Hold my J9 — suits your swag','Premium J9 — at home','For the last-minute study session','60s mein bhi red lipstick lagayi','What’s your choice?','Lemon iced tea — summer bliss','Or the blazing summer…','Refresh, relax and revive','Mint green tea','Beat the summer heat — iced tea']
 .map((t,i)=>({src:'./assets/j9/wall/'+String(i+1).padStart(2,'0')+'.webp',t}));
const J9_FILMS=['S1xjEcWxLXg','s-4-e9YgmFg','9-vuDqwHPmM','RgqaTWee0_c'];

function j9Car(kind,color,i,dur,delay){
 const rear=kind==='out';
 const body='<rect x="6" y="16" width="68" height="26" rx="7" fill="'+color+'"/><path d="M16 17 L24 3 H56 L64 17Z" fill="'+color+'"/><path d="M20 16 L27 6 H53 L60 16Z" fill="'+(rear?'#24313f':'#2d3f55')+'"/>'
  +'<rect x="2" y="40" width="14" height="10" rx="3" fill="#1b1b1b"/><rect x="64" y="40" width="14" height="10" rx="3" fill="#1b1b1b"/>'
  +(rear?'<rect x="9" y="22" width="13" height="6" rx="2" fill="#ff2d2d"/><rect x="58" y="22" width="13" height="6" rx="2" fill="#ff2d2d"/><rect x="30" y="31" width="20" height="6" rx="1" fill="#f4f1e6"/>'
        :'<rect x="9" y="22" width="13" height="7" rx="3" fill="#fff7cf"/><rect x="58" y="22" width="13" height="7" rx="3" fill="#fff7cf"/><rect x="28" y="30" width="24" height="7" rx="2" fill="#222"/>');
 return '<i class="jx-car '+kind+'" style="--dur:'+dur+'s;--delay:'+delay+'s"><svg viewBox="0 0 80 52">'+body+'</svg>'+(rear?'<em></em>':'<u></u>')+'</i>';
}
function j9Van(){
 return '<i class="jx-car out van" style="--dur:9s;--delay:-3s"><svg viewBox="0 0 80 62"><rect x="5" y="4" width="70" height="48" rx="6" fill="#d7141c"/><rect x="5" y="4" width="70" height="10" rx="5" fill="#0a5bb5"/><rect x="18" y="22" width="44" height="18" rx="6" fill="#fff" stroke="#f2c14e" stroke-width="2"/><text x="40" y="36" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="12" fill="#d7141c">J9 TEA</text><rect x="8" y="42" width="10" height="6" rx="2" fill="#ff2d2d"/><rect x="62" y="42" width="10" height="6" rx="2" fill="#ff2d2d"/><rect x="2" y="50" width="14" height="10" rx="3" fill="#1b1b1b"/><rect x="64" y="50" width="14" height="10" rx="3" fill="#1b1b1b"/></svg><em></em></i>';
}

function j9Extra(){
 const pad=n=>String(n).padStart(2,'0');
 let h='<nav class="hx-nav jx-nav"><button data-go="jxFilms"><i>01</i>Brand films</button><button data-go="jxRoad"><i>02</i>On the road</button><button data-go="jxShelf"><i>03</i>The chai shelf</button></nav>';
 // 01 films
 h+='<section class="jx-sec" id="jxFilms"><header class="jx-head hz-r"><span class="jx-num">01 — Brand films</span><h3>Pour one,<br><em>press play.</em></h3><p>The films behind the campaign. <b>Pick one — it plays right here.</b></p></header>'
  +'<div class="jx-films hz-r"><div class="jx-screen"><div class="jx-player" id="jxPlayer"></div><div class="jx-screen-band"><span>Now playing</span><b id="jxNow">Brand film 01</b><a id="jxYT" href="#" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>'
  +'<div class="jx-list">'+J9_FILMS.map((id,i)=>'<button class="jx-film'+(i?'':' on')+'" data-i="'+i+'"><span class="jx-thumb"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="" loading="lazy"><i>▶</i></span><span class="jx-film-t"><small>Film '+pad(i+1)+'</small>Brand film '+pad(i+1)+'</span></button>').join('')+'</div></div></section>';
 // 02 road + hoardings
 h+='<section class="jx-sec" id="jxRoad"><header class="jx-head hz-r"><span class="jx-num">02 — On the road</span><h3>Strong enough<br><em>for the highway.</em></h3><p>The campaign left the feed and went outdoors. <b>Hover the hoarding to walk around it.</b></p></header>'
  +'<div class="jx-scene hz-r"><div class="jx-sky"><i class="jx-sun"></i><i class="jx-cloud c1"></i><i class="jx-cloud c2"></i><i class="jx-cloud c3"></i></div>'
  +'<svg class="jx-city" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V26h14V18h10v8h8V12h12v28h6V22h16v18h8V8h10v32h10V20h18v20h6V14h12v26h10V24h14v16h8V10h8v30h12V18h16v22h8V26h20v14h10V16h12v24h8V22h16v18h12V12h10v28h14V20h14v20h10V28h20v12z"/></svg>'
  +'<div class="jx-ground"></div>'
  +'<svg class="jx-road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="tarmac" d="M58.5 0 L61.5 0 L104 100 L22 100Z"/><path class="edge" d="M58.5 0 L22 100"/><path class="edge" d="M61.5 0 L104 100"/><path class="mid" d="M60 0 L63 100"/></svg>'
  +'<div class="jx-far"><div class="jx-far-board"><img src="./assets/j9/hoarding-hold-my-j9.webp" alt="Hold my J9 hoarding" loading="lazy"></div><i class="jx-far-pole"></i></div>'
  +'<div class="jx-cars">'+j9Car('out','#0a5bb5',0,7.5,-1)+j9Car('in','#f2c14e',1,6.5,-2.5)+j9Van()+j9Car('in','#f4f1e6',3,7,-5.5)+j9Car('out','#2b2b2b',4,8,-6)+j9Car('in','#d7141c',5,6,-.5)+'</div>'
  +'<i class="jx-pole"></i>'
  +'<div class="jx-bb" id="jxBB"><div class="jx-bb-3d"><span class="jx-lamp l1"></span><span class="jx-lamp l2"></span>'
  +'<div class="jx-face"><img src="./assets/j9/hoarding-green-tea.webp" alt="Jivraj9 Green Tea Combo hoarding featuring Neena Gupta — Just detox, no drama" loading="lazy"><i class="jx-glare"></i></div>'
  +'<div class="jx-side"></div><div class="jx-back"></div><div class="jx-walk"></div></div></div>'
  +'<span class="jx-tag t1">Hoarding · Green Tea Combo</span><span class="jx-tag t2">Hoarding · Hold my J9</span>'
  +'</div></section>';
 // 03 chai shelf
 const rows=[6,6,5,6,5], deco=[J9_CUP,J9_POT,J9_KULHAD,J9_GLASS,J9_CUP];
 let k=0;
 h+='<section class="jx-sec" id="jxShelf"><header class="jx-head hz-r"><span class="jx-num">03 — The chai shelf</span><h3>Stocked<br><em>with stories.</em></h3><p>'+J9_WALL.length+' posts from the feed, shelved like the good tea. <b>Click any one to see it full size.</b></p></header>'
  +'<div class="jx-stall"><div class="jx-sign hz-r"><span>J9</span><b>Chai Shelf</b><small>Kadak · Fresh · Every day</small></div>';
 rows.forEach((n,r)=>{
  h+='<div class="jx-shelf"><div class="jx-row">';
  for(let j=0;j<n;j++,k++){
   const w=J9_WALL[k], tilt=[-3,2,-1.5,3,-2.5,1.5,-1][(k)%7];
   if(j===Math.floor(n/2)) h+='<span class="jx-deco hz-r">'+deco[r]+'</span>';
   h+='<button class="jx-post hz-r" data-k="'+k+'" style="--t:'+tilt+'deg;--d:'+(j*.06)+'s"><img src="'+w.src+'" alt="'+w.t+'" loading="lazy" decoding="async"><span>'+pad(k+1)+' · '+w.t+'</span></button>';
  }
  h+='</div><i class="jx-plank"></i></div>';
 });
 h+='</div></section>';
 return h;
}

let j9IO=null;
let j9YTState=0, j9YTQueue=[];
function j9YTReady(ok,bad){
 if(window.YT&&YT.Player){ok();return}
 j9YTQueue.push([ok,bad]);
 if(j9YTState)return; j9YTState=1;
 const prev=window.onYouTubeIframeAPIReady;
 window.onYouTubeIframeAPIReady=()=>{if(prev)prev();j9YTState=2;j9YTQueue.splice(0).forEach(q=>q[0]())};
 const sc=document.createElement('script'); sc.src='https://www.youtube.com/iframe_api'; sc.async=true;
 sc.onerror=()=>{j9YTState=0;j9YTQueue.splice(0).forEach(q=>q[1]())};
 document.head.appendChild(sc);
 setTimeout(()=>{if(j9YTState===1){j9YTState=0;j9YTQueue.splice(0).forEach(q=>q[1]())}},8000);
}
function j9Init(root){
 const go=id=>{const t=root.querySelector('#'+id)||document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 root.querySelectorAll('.jx-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
 root.querySelectorAll('.jx-post').forEach(b=>b.addEventListener('click',()=>hxLB.open(J9_WALL,+b.dataset.k)));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 // hoarding tilt
 const scene=root.querySelector('.jx-scene'), bb=root.querySelector('.jx-bb-3d');
 if(scene&&bb){
  scene.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;bb.style.transform='rotateY('+(22+x*34)+'deg) rotateX('+(-3-y*8)+'deg)'});
  scene.addEventListener('pointerleave',()=>bb.style.transform='');
 }
 // films
 const player=root.querySelector('#jxPlayer'), now=root.querySelector('#jxNow'), yt=root.querySelector('#jxYT'), films=[...root.querySelectorAll('.jx-film')];
 let ytp=null;
 const fail=(i,code)=>{
  const id=J9_FILMS[i];
  const why=location.protocol==='file:'
   ?'Films can’t play while the page is opened as a file on your computer. They play once the site is online (or opened through a local server).'
   :(code===101||code===150)?'The owner of this video has turned off playing it on other websites. Turn on “Allow embedding” for it in YouTube Studio and it will play here.'
   :'This film couldn’t be played here right now.';
  player.innerHTML='<div class="jx-err"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt=""><div><b>Film '+pad2(i+1)+'</b><p>'+why+'</p><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>';
 };
 const cue=(i,play)=>{
  const id=J9_FILMS[i];
  films.forEach((f,n)=>f.classList.toggle('on',n===i));
  now.textContent='Brand film '+pad2(i+1); yt.href='https://www.youtube.com/watch?v='+id;
  if(ytp&&ytp.destroy){try{ytp.destroy()}catch(e){} ytp=null}
  if(!play){
   player.innerHTML='<button class="jx-poster" type="button" aria-label="Play brand film '+(i+1)+'"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt=""><span class="jx-play"><i>▶</i><b>Play film</b></span></button>';
   player.querySelector('.jx-poster').addEventListener('click',()=>cue(i,true));
   return;
  }
  if(location.protocol==='file:'){fail(i,153);return}
  if(!music.paused)music.pause();
  player.innerHTML='<div id="jxYTP"></div>';
  j9YTReady(()=>{
   ytp=new YT.Player('jxYTP',{host:'https://www.youtube.com',videoId:id,width:'100%',height:'100%',
    playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},
    events:{onError:e=>fail(i,e.data),onReady:e=>{e.target.playVideo()}}});
  },()=>{ // API blocked: fall back to a plain embed with a referrer
   player.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="Jivraj9 brand film '+(i+1)+'" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });
 };
 const pad2=n=>String(n).padStart(2,'0');
 films.forEach((f,i)=>f.addEventListener('click',()=>cue(i,true)));
 if(player)cue(0,false);
 // reveal
 if(j9IO)j9IO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 j9IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');j9IO.unobserve(e.target)}}),{root:modal,threshold:.12});
 bits.forEach(b=>j9IO.observe(b));
}

(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){
  _open(id);
  if(id==='05'){extra.hidden=false;extra.classList.add('is-j9');extra.innerHTML=j9Extra();j9Init(extra)}
  else extra.classList.remove('is-j9');
 };
 // stop films when the case study closes
 new MutationObserver(()=>{if(!modal.classList.contains('open')){const p=extra.querySelector('#jxPlayer iframe');if(p)p.remove()}}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* ================================================================
   V34 — LEXPURE: brand summary · brand film · the rollout · the feed
   ================================================================ */
const LX_FILM='Ya8jXcGhWhk';
function lxFeature(p,f){
 const stats=f.stats.map((s,i)=>'<div class="lz-stat" data-x="'+[.08,.29,.5,.71,.92][i]+'"><i></i><b data-to="'+(s.to||'')+'">'+s.v+'</b><span>'+s.l+'</span></div>').join('');
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i></i>').join('');
 let h='<section class="lz"><div class="lz-hero"><span class="lz-ripple r1"></span><span class="lz-ripple r2"></span><span class="lz-ripple r3"></span>'
  +'<div class="lz-top hz-r"><span class="lz-logo">'+(p.logo||'')+'</span><span>'+f.tagline+'</span><span class="lz-feat">'+f.origin+'</span></div>'
  +'<h2 class="lz-title hz-r" aria-label="Lexpure"><span>Le</span><span class="lz-x">x</span><span>pure</span><i class="lz-drop"></i></h2>'
  +'<div class="lz-lead hz-r"><span class="lz-q">The question that started it</span><p>'+f.question+'</p></div></div>'
  +'<div class="lz-body"><div class="lz-grid">'
  +'<figure class="lz-photo hz-r"><img src="'+(f.photo||p.photo)+'" alt="'+(f.photoAlt||'')+'" loading="lazy" decoding="async"><figcaption><small>Brand ambassador</small>Kareena Kapoor Khan</figcaption></figure><div class="lz-chapters"><span class="lz-story-k">The story, in three parts</span>';
 f.chapters.forEach((c,i)=>{
  h+='<article class="lz-ch hz-r" style="--d:'+(i*.08)+'s"><header><b>0'+(i+1)+'</b><span><small>'+c.kicker+'</small>'+c.k+'</span></header><p>'+c.p+'</p>'
   +(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>';
 });
 h+='</div></div></div><div class="lz-deep">'
  +'<div class="lz-stats hz-r"><div class="lz-stats-head"><span class="lz-stats-k">The numbers</span><h4>Eight months, <em>one curve:</em> up.</h4></div>'
  +'<div class="lz-curvebox"><svg class="lz-curve" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lzGold" x1="0" x2="1"><stop offset="0" stop-color="#b8862f"/><stop offset=".5" stop-color="#f6d58e"/><stop offset="1" stop-color="#e2a83d"/></linearGradient></defs><path class="glow" d="M0 285 C220 285 320 250 430 190 S680 70 1000 22"/><path class="ln" d="M0 285 C220 285 320 250 430 190 S680 70 1000 22"/></svg>'+stats+'</div></div>'
  +'<blockquote class="lz-pull hz-r"><small>The line everyone remembered</small><span>RO koi bhi ho,</span><b>components sirf <em>Lexpure</em> ke.</b></blockquote>'
  +'<div class="lz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div>'
  +'</div><div class="lz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}
projectData['01'].feature={
 theme:'lx',
 tagline:'Pure Rahi, Lexpure!',
 origin:'Featuring Kareena Kapoor Khan',
 photo:'./assets/lx/feed/kareena-chose-lexpure.webp',photoAlt:'Kareena Kapoor Khan chose Lexpure for her home',
 question:'How do you make people remember <em>what’s inside an RO?</em>',
 chapters:[
  {kicker:'The idea',k:'Put the components in the spotlight',go:'lxFilm',goLabel:'Watch the brand film',
   p:'That was the thought behind building Lexpure’s brand communication. I wanted to put <mark>the spotlight on the components that do the real work</mark>, with <mark>Kareena Kapoor Khan</mark> bringing the idea to life. I worked on shaping the campaign thought, communication and creative direction, taking it from an idea to a larger brand campaign.'},
  {kicker:'The launch',k:'Digital first',go:'lxRoll',goLabel:'Follow the rollout',
   p:'We built the brand film with Kareena around one line — <mark>RO koi bhi ho, components sirf Lexpure ke</mark> — and launched it <mark>digital first</mark>: teasers, the big reveal and the film across YouTube, Facebook and Instagram.'},
  {kicker:'Campaign extensions',k:'Then it went everywhere',go:'lxFeed',goLabel:'See the feed',
   p:'And it didn’t stay on Instagram. I took the idea offline with a <mark>cricket activation</mark>, <mark>TV ads across 10+ channels</mark>, <mark>100+ influencers</mark> and finally a <mark>theatre roll-out on 150+ cinema screens</mark>, alongside OTT and technician communication. And the brand grew along the way.'}
 ],
 stats:[{v:'8K → 1L',l:'Instagram followers'},{v:'50M+',to:50,l:'Media reach'},{v:'150+',to:150,l:'Cinema screens'},{v:'10+',to:10,l:'TV channels'},{v:'100+',to:100,l:'Influencers'}],
 role:['Campaign thought','Communication','Creative direction','Rollout planning'],
 ticker:['RO koi bhi ho, components sirf Lexpure ke','Pure Rahi, Lexpure!','Clean. Pure. Safe.','Kya aapke RO mein Lexpure hai?']
};

const LX_FEED=[
 ['dvc-kareena','RO koi bhi ho, components sirf Lexpure ke'],['coming-soon','Coming soon — live on YouTube, Facebook & Instagram'],['buzz-is-real','The buzz is real'],
 ['pure-drop-membrane','A hidden layer behind every pure drop'],['booster-pump','Pure flow needs powerful support'],['clean-pure-safe','Clean. Pure. Safe.'],
 ['kareena-chose-lexpure','Kareena chose Lexpure for her home'],['pressure-problems','Pressure problems? Not here.'],['subah-ka-pehla-glass','Subah ka pehla glass'],
 ['kis-brand-ke-components','Kis brand ke components hain?'],['kya-aapke-ro-mein-lexpure','Kya aapke RO mein Lexpure hai?'],['now-on-television','Lexpure is now on television']
].map(([f,t])=>({src:'./assets/lx/feed/'+f+'.webp',t}));

function lxVid(f,t,kicker,cls){
 return '<figure class="hx-video lx-vid '+(cls||'')+'"><video muted loop playsinline preload="none" poster="./assets/lx/video/'+f+'.webp"><source src="./assets/lx/video/'+f+'.mp4" type="video/mp4"></video>'
  +'<button class="hx-sound" type="button" aria-label="Turn sound on"><span class="hx-eq"><i></i><i></i><i></i></span><b>Sound off</b></button>'
  +'<figcaption><span>'+kicker+'</span>'+t+'</figcaption></figure>';
}
function lxPost(i,cls){const p=LX_FEED[i];return '<button class="lx-post '+(cls||'')+'" data-k="'+i+'"><img src="'+p.src+'" alt="'+p.t+'" loading="lazy" decoding="async"></button>'}

function lxExtra(){
 let h='<nav class="hx-nav lx-nav"><button data-go="lxFilm"><i>01</i>The brand film</button><button data-go="lxRoll"><i>02</i>The rollout</button><button data-go="lxFeed"><i>03</i>The feed</button></nav>';
 // 01 film
 h+='<section class="lx-sec" id="lxFilm"><header class="lx-head hz-r"><span class="lx-num">01 — The brand film</span><h3>Starring <em>Kareena<br>Kapoor Khan.</em></h3><dl class="lx-credits"><div><dt>Starring</dt><dd>Kareena Kapoor Khan</dd></div><div><dt>The line</dt><dd>RO koi bhi ho, components sirf Lexpure ke</dd></div><div><dt>Format</dt><dd>Brand film · DVC</dd></div><div><dt>Launch</dt><dd>Digital first</dd></div></dl><p>One line, one icon, every component in the spotlight. <b>Press play — the film runs right here.</b></p></header>'
  +'<div class="lx-cinema hz-r"><div class="lx-screen"><div class="jx-player lx-player" id="lxPlayer"></div></div>'
  +'<div class="lx-cinema-foot"><span>Brand film · DVC</span><b>RO koi bhi ho, components sirf Lexpure ke.</b><a href="https://www.youtube.com/watch?v='+LX_FILM+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div></section>';
 // 02 rollout
 h+='<section class="lx-sec lx-roll" id="lxRoll"><header class="lx-head hz-r"><span class="lx-num">02 — The rollout</span><h3>Digital first.<br><em>Then everywhere.</em></h3><p>Like water through an RO, the idea moved stage by stage. <b>Scroll through the five stages.</b></p></header>'
  +'<div class="lx-pipe" aria-hidden="true"><i></i></div>';
 // stage 1 — digital
 h+='<article class="lx-stage hz-r" data-s="1"><div class="lx-stage-meta"><span class="lx-node">01</span><div class="lx-meta-t"><small>Stage 01</small><h4>Digital first</h4></div><p>Teasers built the suspense, the reveal landed on YouTube, Facebook and Instagram, and the feed kept the conversation going.</p><div class="lx-bigstat"><b>8K → 1L</b><span>Instagram followers in eight months</span></div></div>'
  +'<div class="lx-stage-media lx-digital">'+lxVid('teaser-quiet-on-set','Quiet on set','Teaser 01','v-a')+lxVid('teaser-icon-arrives','The icon has arrived','Teaser 02','v-b')+lxPost(1,'p-a')+lxPost(2,'p-b')+'</div></article>';
 // stage 2 — cricket
 h+='<article class="lx-stage lx-stage-wide hz-r" data-s="2"><div class="lx-stage-meta"><span class="lx-node">02</span><div class="lx-meta-t"><small>Stage 02</small><h4>On the cricket field</h4></div><p>The campaign line went up on the LED boards at the India match, and dealers got a night of their own at the stadium.</p></div>'
  +'<div class="lx-stadium"><div class="lx-night"><i class="lx-flood f1"></i><i class="lx-flood f2"></i><i class="lx-flood f3"></i><i class="lx-flood f4"></i><span class="lx-crowd"></span></div><div class="lx-field"></div>'
  +'<div class="lx-stadium-media"><div class="lx-jumbo"><span class="lx-jumbo-k">Live · Stadium LED</span>'+lxVid('cricket-look-closer','Look closer — Lexpure on the boards','Cricket activation','v-wide')+'</div>'
  +'<div class="lx-tower">'+lxVid('cricket-dealer-night','One unforgettable night with our dealers','Dealer night','')+'</div></div>'
  +'<div class="lx-led" aria-hidden="true"><div>'+'<span>RO koi bhi ho,</span><b>components sirf Lexpure ke</b><i>Lexpure</i>'.repeat(6)+'</div></div></div></article>';
 // stage 3 — TV
 h+='<article class="lx-stage hz-r" data-s="3"><div class="lx-stage-meta"><span class="lx-node">03</span><div class="lx-meta-t"><small>Stage 03</small><h4>On television</h4></div><p>The film moved to the living room, running across national and regional channels.</p><div class="lx-bigstat"><b>10+</b><span>TV channels</span></div></div>'
  +'<div class="lx-stage-media lx-tvroom"><div class="lx-tv"><div class="lx-tv-screen"><img src="./assets/lx/theatre-still.webp" alt="Lexpure TV commercial featuring Kareena Kapoor Khan" loading="lazy"><span class="lx-tv-ch">CH <b>01</b></span><i class="lx-tv-scan"></i></div><span class="lx-tv-stand"></span></div>'
  +lxPost(11,'p-tv1')+lxPost(10,'p-tv2')+'</div></article>';
 // stage 4 — influencers
 h+='<article class="lx-stage hz-r" data-s="4"><div class="lx-stage-meta"><span class="lx-node">04</span><div class="lx-meta-t"><small>Stage 04</small><h4>Through creators</h4></div><p>Creators explained what actually sits inside an RO in their own words, and why the components matter.</p><div class="lx-bigstat"><b>100+</b><span>Influencers</span></div></div>'
  +'<div class="lx-stage-media lx-creators"><div class="lx-phone">'+lxVid('influencer-explainer','“Isiliye components sirf Lexpure ke”','Creator explainer','')+'</div><div class="lx-bubbles" aria-hidden="true">'
  +['Getting RO service done is confusing','Hence the inner components','Components sirf Lexpure ke','#LexpureKe'].map((t,i)=>'<span style="--i:'+i+'">'+t+'</span>').join('')+'</div></div></article>';
 // stage 5 — theatres
 h+='<article class="lx-stage lx-stage-wide hz-r" data-s="5"><div class="lx-stage-meta"><span class="lx-node">05</span><div class="lx-meta-t"><small>Stage 05</small><h4>On the big screen</h4></div><p>And finally, the film rolled out in theatres before the main feature.</p><div class="lx-bigstat"><b>150+</b><span>Cinema screens · 50M+ media reach</span></div></div>'
  +'<div class="lx-theatre"><i class="lx-beam"></i><div class="lx-big"><img src="./assets/lx/theatre-still.webp" alt="Lexpure brand film on a cinema screen" loading="lazy"></div><div class="lx-seats">'+'<i></i>'.repeat(48)+'</div></div></article>';
 h+='</section>';
 // 03 feed
 h+='<section class="lx-sec" id="lxFeed"><header class="lx-head hz-r"><span class="lx-num">03 — The feed</span><h3>Every component,<br><em>its own post.</em></h3><p>'+LX_FEED.length+' posts from the launch feed. <b>Click any one to see it full size.</b></p></header>'
  +'<div class="lx-feed">'+LX_FEED.map((p,i)=>'<button class="lx-card hz-r" data-k="'+i+'" style="--d:'+((i%4)*.07)+'s"><span class="lx-card-n">'+String(i+1).padStart(2,'0')+'</span><img src="'+p.src+'" alt="'+p.t+'" loading="lazy" decoding="async"><span class="lx-card-t">'+p.t+'</span></button>').join('')+'</div></section>';
 return h;
}

let lxIO=null, lxVidIO=null, lxMusicWas=false;
function lxInit(root){
 const pad2=n=>String(n).padStart(2,'0');
 const go=id=>{const t=document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 root.querySelectorAll('.lx-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
 root.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>hxLB.open(LX_FEED,+b.dataset.k)));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 // brand film (YouTube)
 const player=root.querySelector('#lxPlayer');
 const fail=code=>{
  const why=location.protocol==='file:'?'The film can’t play while the page is opened as a file on your computer. It plays once the site is online, or through “Preview site.bat”.'
   :(code===101||code===150)?'Embedding is turned off for this video. Turn on “Allow embedding” in YouTube Studio and it will play here.':'The film couldn’t be played here right now.';
  player.innerHTML='<div class="jx-err"><img src="https://i.ytimg.com/vi/'+LX_FILM+'/hqdefault.jpg" alt=""><div><b>Brand film</b><p>'+why+'</p><a href="https://www.youtube.com/watch?v='+LX_FILM+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>';
 };
 player.innerHTML='<button class="jx-poster" type="button" aria-label="Play the Lexpure brand film"><img src="https://i.ytimg.com/vi/'+LX_FILM+'/hqdefault.jpg" alt="" onerror="this.src=\'./assets/lx/theatre-still.webp\'"><span class="jx-play lx-play"><i>▶</i><b>Play the film</b></span></button>';
 player.querySelector('.jx-poster').addEventListener('click',()=>{
  if(location.protocol==='file:'){fail(153);return}
  if(!music.paused)music.pause();
  player.innerHTML='<div id="lxYTP"></div>';
  j9YTReady(()=>{new YT.Player('lxYTP',{host:'https://www.youtube.com',videoId:LX_FILM,width:'100%',height:'100%',playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},events:{onError:e=>fail(e.data),onReady:e=>e.target.playVideo()}})},
   ()=>{player.innerHTML='<iframe src="https://www.youtube.com/embed/'+LX_FILM+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="Lexpure brand film" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'});
 });
 // local videos
 const vids=[...root.querySelectorAll('.lx-vid')];
 const muteAll=ex=>vids.forEach(f=>{if(f!==ex){f.querySelector('video').muted=true;f.classList.remove('loud');f.querySelector('.hx-sound b').textContent='Sound off'}});
 vids.forEach(f=>{const v=f.querySelector('video');f.querySelector('.hx-sound').addEventListener('click',e=>{e.stopPropagation();const on=v.muted;muteAll(f);v.muted=!on;f.classList.toggle('loud',on);f.querySelector('.hx-sound b').textContent=on?'Sound on':'Sound off';if(on){lxMusicWas=!music.paused;music.pause();v.play().catch(()=>{})}else if(lxMusicWas){music.play().catch(()=>{});lxMusicWas=false}})});
 if(lxVidIO)lxVidIO.disconnect();
 lxVidIO=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{root:modal,threshold:.4});
 vids.forEach(f=>lxVidIO.observe(f));
 // TV channel flicker
 const ch=root.querySelector('.lx-tv-ch b'); let n=1;
 if(ch){clearInterval(lxInit._t);lxInit._t=setInterval(()=>{if(!modal.classList.contains('open'))return;n=n%10+1;ch.textContent=pad2(n)},1600)}
 // count-up stats in the summary
 const feat=document.querySelector('#modalFeature');
 const curve=feat.querySelector('.lz-curve .ln');
 if(curve){const L=curve.getTotalLength(),pts=[];for(let i=0;i<=200;i++)pts.push(curve.getPointAtLength(L*i/200));
  feat.querySelectorAll('.lz-stat[data-x]').forEach(st=>{const x=+st.dataset.x*1000;let best=pts[0];pts.forEach(p=>{if(Math.abs(p.x-x)<Math.abs(best.x-x))best=p});st.style.left=(best.x/10)+'%';st.style.top=(best.y/3)+'%'})}
 // reveal
 if(lxIO)lxIO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')], stats=[...feat.querySelectorAll('.lz-stat b[data-to]')].filter(b=>b.dataset.to);
 const count=b=>{const to=+b.dataset.to,suf=b.textContent.replace(/[0-9]/g,''),t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);b.textContent=Math.round(to*e)+suf;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 lxIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('lz-stats'))stats.forEach(count);lxIO.unobserve(e.target)}}),{root:modal,threshold:.12});
 bits.forEach(b=>lxIO.observe(b));
 const st=feat.querySelector('.lz-stats'); if(st)lxIO.observe(st);
}

(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){
  _open(id);
  if(id==='01'){extra.hidden=false;extra.classList.add('is-lx');extra.innerHTML=lxExtra();lxInit(extra)}
  else extra.classList.remove('is-lx');
 };
 new MutationObserver(()=>{if(!modal.classList.contains('open')){extra.querySelectorAll('#lxPlayer iframe').forEach(f=>f.remove());extra.querySelectorAll('.lx-vid video').forEach(v=>{v.pause();v.muted=true})}}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* ================================================================
   V37 — KALLISTO MIORAH: mirror-luxe summary · brand film · three acts · the atelier
   ================================================================ */
const KM_FILM='XlC80OQG-S8', KM_IG='DXQ2CCUiCFq';
const KM_IG_LAUNCH=['DXQ2CCUiCFq','DXedNoPz2m6','DYZUWI_ClaD'], KM_IG_VOICES=['DYZSs32JVNR','DYM634Hv46c','DYo5W7Gonj8'];
const kmIG=(id,label)=>'<figure class="km-igcard"><div class="km-igframe">'+igQuote(id)+'</div><figcaption><span>'+label+'</span><a href="https://www.instagram.com/p/'+id+'/" target="_blank" rel="noopener">Open on Instagram ↗</a></figcaption></figure>';
const kmImg=n=>'./assets/km/img/'+String(n).padStart(2,'0')+'.webp';
function kmStats(){
 const tile=(cls,imgs,num,script,label)=>'<figure class="kz-tile '+cls+'"><span class="kz-tile-img">'+imgs.map(i=>'<img src="'+i+'" alt="" loading="lazy" decoding="async">').join('')+'</span><figcaption><b>'+num+'</b><em>'+script+'</em><span>'+label+'</span></figcaption></figure>';
 return '<div class="kz-wall"><span class="kz-spot" aria-hidden="true"></span><div class="kz-tiles">'
  +tile('t-follow',['./assets/km/video/25.webp'],'30K','followers','In the first three months of launch')
  +tile('t-voices',[kmImg(33)],'200+','voices','Influencers who carried the launch')
  +tile('t-faces',['./assets/km/img/tara-hero.webp',kmImg(31)],'02','faces','Tara Sutaria &amp; Anya Singh')
  +'</div><span class="kz-wall-sign">Kallisto Miorah</span></div>';
}
function kmFeature(p,f){
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i>✦</i>').join('');
 let h='<section class="kz"><div class="kz-hero"><img class="kz-hero-bg" src="'+kmImg(18)+'" alt="" aria-hidden="true"><span class="kz-panel a"></span><span class="kz-panel b"></span><span class="kz-panel c"></span>'
  +'<div class="kz-top hz-r"><span class="kz-logo">'+(p.logo||'')+'</span><span>'+f.tagline+'</span><span class="kz-feat">'+f.origin+'</span></div>'
  +'<h2 class="kz-title hz-r" aria-label="Kallisto Miorah"><span class="l1">Kallisto</span><span class="l2">Miorah<span class="kz-refl" aria-hidden="true">Miorah</span></span></h2>'
  +'<div class="kz-lead hz-r"><span class="kz-q">The brief</span><p>'+f.question+'</p></div></div>'
  +'<div class="kz-body"><span class="kz-vert" aria-hidden="true">Issue 01 — The Launch Edit</span><div class="kz-mast hz-r"><span>The Kallisto Miorah Story</span><span>From zero · 2025</span><span>Vol. I</span></div><div class="kz-path hz-r">'+f.path.map((t,i)=>'<span style="--i:'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+t+'</span>').join('<i></i>')+'</div>'
  +'<div class="kz-grid"><figure class="kz-photo hz-r"><span class="kz-mirror"><img src="'+f.photo+'" alt="'+f.photoAlt+'" loading="lazy" decoding="async"></span><span class="kz-tag t1">The face</span><span class="kz-tag t2">Power dressing</span><figcaption><small>The face of the brand</small>Tara Sutaria</figcaption></figure><div class="kz-chapters">';
 f.chapters.forEach((c,i)=>{
  h+='<article class="kz-ch hz-r" style="--d:'+(i*.08)+'s"><header><b>'+['I','II','III'][i]+'</b><span><small>'+c.kicker+'</small>'+c.k+'</span></header><p>'+c.p+'</p>'
   +(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>';
 });
 h+='</div></div></div><div class="kz-noir"><div class="kz-stats hz-r"><div class="kz-stats-head"><span>The numbers</span><h4>Quiet brand, <em>loud results</em></h4></div>'+kmStats()+'</div>'
  +'<blockquote class="kz-pull hz-r"><span>Power isn’t loud.</span><em>It’s defined by presence.</em></blockquote>'
  +'<div class="kz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div>'
  +'</div><div class="kz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}
projectData['06'].feature={
 theme:'km',
 tagline:'Shift the power play',
 origin:'Contemporary women’s fashion',
 photo:'./assets/km/img/tara-hero.webp',photoAlt:'Tara Sutaria for Kallisto Miorah — The power play begins. Are you ready?',
 question:'From a brand name to a <em>distinct identity.</em>',
 path:['The name','The logo','The identity','The faces','The launch'],
 chapters:[
  {kicker:'From zero',k:'Building the brand',go:'kmActs',goLabel:'See how it was teased',
   p:'Kallisto Miorah was a brand-building journey <mark>from the ground up</mark> — from the name, to the logo, to the face of the brand. I worked on shaping its <mark>identity, positioning, personality and tone of voice</mark>, giving the label a distinct space in contemporary women’s fashion.'},
  {kicker:'The faces',k:'Shift the power play',go:'kmFilm',goLabel:'Watch the brand film',
   p:'With <mark>Tara Sutaria as the brand ambassador</mark>, I helped conceptualise and develop the campaign around a simple thought: <mark>power doesn’t always have to be loud</mark>; confidence can be quiet, assured and effortless. Then we added another layer, with <mark>Anya Singh</mark> joining the power-play shift.'},
  {kicker:'The launch',k:'The first big statement',go:'kmAtelier',goLabel:'Walk the atelier',
   p:'From the campaign idea and creative direction to its digital rollout, I brought this positioning to life — launching the label and activating it across platforms with <mark>200+ influencers</mark>. Within <mark>three months of launch, the brand grew to almost 30K followers</mark>. Building the identity. Defining the voice. Giving the brand its first big statement.'}
 ],
 stats:[{v:'30K',l:'Followers within 3 months of launch'},{v:'200+',l:'Influencers on the launch'},{v:'2',l:'Brand faces'}],
 role:['Naming & identity','Positioning','Tone of voice','Campaign','Launch & rollout'],
 ticker:['Reflect. Revive. Reign.','Shift the power play','Prepare for quiet luxury','Elegance is strength','Silhouettes of power']
};

function kmVid(n,t,kicker,cls){
 const f=String(n).padStart(2,'0');
 return '<figure class="hx-video km-vid '+(cls||'')+'"><video muted loop playsinline preload="none" poster="./assets/km/video/'+f+'.webp"><source src="./assets/km/video/'+f+'.mp4" type="video/mp4"></video>'
  +'<button class="hx-sound" type="button" aria-label="Turn sound on"><span class="hx-eq"><i></i><i></i><i></i></span><b>Sound off</b></button>'
  +'<figcaption><span>'+kicker+'</span>'+t+'</figcaption></figure>';
}
const KM_ALL=[1,2,3,4,5,6,7,8,12,13,15,16,17,18,19,20,21,22,23,24,26,28,29,31,33];
const KM_T={1:'Reflections',2:'Reflect. Revive. Reign.',3:'Reflect your ambition',4:'Reflection of command',5:'Behind the glass',6:'Watch the power shift',7:'Self-possessed',8:'The glass room',12:'In the edit',13:'Lights, set',15:'Shift the power play',16:'On set',17:'Power isn’t loud',18:'The silhouette',19:'Elegance is strength',20:'Prepare for quiet luxury',21:'A new era of elegance',22:'Refined. Intentional. Timeless.',23:'Tara Sutaria × Kallisto Miorah',24:'The power play begins',26:'Look in the mirror & stop shrinking',28:'Anya Singh joins the power-play shift',29:'She has the vision',31:'Anya Singh',33:'Silhouettes of power'};
const KM_LIST=KM_ALL.map(n=>({src:kmImg(n),t:KM_T[n],n}));
const kmPost=(n,cls)=>'<button class="km-post '+(cls||'')+'" data-n="'+n+'"><img src="'+kmImg(n)+'" alt="'+KM_T[n]+'" loading="lazy" decoding="async"></button>';

function kmExtra(){
 let h='<nav class="hx-nav km-nav"><button data-go="kmFilm"><i>01</i>The brand film</button><button data-go="kmActs"><i>02</i>The launch, in three acts</button><button data-go="kmVoices"><i>03</i>200+ influencers</button><button data-go="kmAtelier"><i>04</i>The atelier</button></nav>';
 // 01 film + instagram
 h+='<section class="km-sec" id="kmFilm"><header class="km-head hz-r"><span class="km-num">01 — The brand film</span><h3>Quiet power, <br><em>on screen.</em></h3><p>The film that introduced the label to the world. <b>Press play — it runs right here.</b></p></header>'
  +'<div class="km-film hz-r"><div class="km-frame"><div class="jx-player km-player" id="kmPlayer"></div><span class="km-frame-cap"><b>Kallisto Miorah</b> · Brand film</span></div>'
  +'<aside class="km-film-side"><span class="km-ig-k">The film</span><p>Mirrors, silhouettes and quiet confidence — the campaign thought, told in one film.</p><dl><div><dt>Starring</dt><dd>Tara Sutaria</dd></div><div><dt>Thought</dt><dd>Shift the power play</dd></div><div><dt>Platform</dt><dd>YouTube · Instagram</dd></div></dl></aside></div>'
  +'<div class="km-igrow hz-r"><div class="km-igrow-head"><span class="km-ig-k">The launch, on Instagram</span><h4>As it went <em>live.</em></h4></div><div class="km-igrow-list">'+KM_IG_LAUNCH.map((id,i)=>kmIG(id,'Launch post '+String(i+1).padStart(2,'0'))).join('')+'</div></div></section>';
 // 02 acts
 h+='<section class="km-sec" id="kmActs"><header class="km-head hz-r"><span class="km-num">02 — The launch, in three acts</span><h3>Tease. Reveal. <br><em>Reign.</em></h3><p>A label built from nothing, revealed one layer at a time. <b>Scroll through the three acts.</b></p></header>'
  +'<article class="km-act act1 hz-r"><div class="km-act-meta"><span class="km-roman">I</span><small>Act one · Pre-launch</small><h4>Before the name</h4><p>No product, no face — just reflections, mirrors and a promise. The teasers built curiosity around a brand nobody had seen yet, ending on the logo reveal.</p><span class="km-act-line">“Reflect. Revive. Reign.”</span></div>'
  +'<div class="km-act-media a1">'+kmVid(9,'The logo reveal','Teaser · the mark')+kmPost(2,'p1')+kmPost(4,'p2')+kmPost(6,'p3')+kmPost(3,'p4')+'</div></article>'
  +'<article class="km-act act2 hz-r"><div class="km-act-meta"><span class="km-roman">II</span><small>Act two · Pre-buzz</small><h4>The faces</h4><p>Behind the scenes of the campaign shoot, then the reveal: Tara Sutaria as the face of the brand, followed by Anya Singh joining the power-play shift.</p><span class="km-act-line">“Power isn’t loud. It’s defined by presence.”</span></div>'
  +'<div class="km-act-media a2">'+kmVid(14,'On set — the campaign shoot','Behind the scenes')+kmPost(23,'p1')+kmPost(28,'p2')+kmPost(17,'p3')+kmPost(20,'p4')+kmPost(24,'p5')+'</div></article>'
  +'<article class="km-act act3 hz-r"><div class="km-act-meta"><span class="km-roman">III</span><small>Act three · Launch</small><h4>The power play begins</h4><p>The collection went live with power dressing built to shift the power play, then rolled out across platforms with both faces.</p><div class="km-act-stat"><b>30K</b><span>followers within three months of launch</span></div></div>'
  +'<div class="km-act-media a3">'+kmVid(25,'Power dressing, built to shift the power play','Launch · Tara Sutaria','v1')+kmVid(27,'The collection','Launch · lookbook','v2')+kmVid(32,'Every detail','Launch · Anya Singh','v3')+kmPost(33,'p1')+kmPost(26,'p2')+kmPost(29,'p3')+'</div></article></section>';
 // 03 atelier — arched boutique mirrors
 const rest=[1,5,7,8,12,13,15,18,19,21,22,31];
 h+='<section class="km-sec km-voices" id="kmVoices"><header class="km-head hz-r"><span class="km-num">03 — 200+ influencers</span><h3>Two hundred voices, <br><em>one power play.</em></h3><p>The launch travelled through more than 200 creators, each styling the collection their way. <b>Three of them, playing right here.</b></p></header>'
  +'<div class="km-stage hz-r"><span class="km-stage-big" aria-hidden="true">200+</span><div class="km-phones">'+KM_IG_VOICES.map((id,i)=>'<div class="km-phone p'+(i+1)+'">'+kmIG(id,'Creator '+String(i+1).padStart(2,'0'))+'</div>').join('')+'</div>'
  +'<div class="km-stage-foot"><b>200+</b><span>influencers activated across the launch</span></div></div></section>';
 h+='<section class="km-sec" id="kmAtelier"><header class="km-head hz-r"><span class="km-num">04 — The atelier</span><h3>A hall of <br><em>mirrors.</em></h3><p>More from the campaign, framed like a boutique. <b>Click any mirror to see it full size.</b></p></header>'
  +'<div class="km-hall"><span class="km-lights" aria-hidden="true">'+'<i></i>'.repeat(6)+'</span><div class="km-arches">'
  +rest.map((n,i)=>'<button class="km-arch hz-r '+(i%3===1?'tall':'')+'" data-n="'+n+'" style="--d:'+((i%6)*.08)+'s"><span class="km-glass"><img src="'+kmImg(n)+'" alt="'+KM_T[n]+'" loading="lazy" decoding="async"><i class="km-sheen"></i></span><span class="km-plate">'+KM_T[n]+'</span></button>').join('')
  +'</div><span class="km-floor" aria-hidden="true"></span></div></section>';
 return h;
}

let kmIO=null,kmVidIO=null,kmMusicWas=false;
function kmInit(root){
 const go=id=>{const t=document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 root.querySelectorAll('.km-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
 root.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>hxLB.open(KM_LIST,KM_LIST.findIndex(x=>x.n===+b.dataset.n))));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 // brand film
 const player=root.querySelector('#kmPlayer');
 const fail=code=>{
  const why=location.protocol==='file:'?'The film can’t play while the page is opened as a file on your computer. It plays once the site is online, or through “Preview site.bat”.'
   :(code===101||code===150)?'Embedding is turned off for this video. Turn on “Allow embedding” in YouTube Studio and it will play here.':'The film couldn’t be played here right now.';
  player.innerHTML='<div class="jx-err"><img src="https://i.ytimg.com/vi/'+KM_FILM+'/hqdefault.jpg" alt=""><div><b>Brand film</b><p>'+why+'</p><a href="https://www.youtube.com/watch?v='+KM_FILM+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>';
 };
 player.innerHTML='<button class="jx-poster" type="button" aria-label="Play the Kallisto Miorah brand film"><img src="https://i.ytimg.com/vi/'+KM_FILM+'/hqdefault.jpg" alt="" onerror="this.src=\''+kmImg(33)+'\'"><span class="jx-play km-play"><i>▶</i><b>Play the film</b></span></button>';
 player.querySelector('.jx-poster').addEventListener('click',()=>{
  if(location.protocol==='file:'){fail(153);return}
  if(!music.paused)music.pause();
  player.innerHTML='<div id="kmYTP"></div>';
  j9YTReady(()=>{new YT.Player('kmYTP',{host:'https://www.youtube.com',videoId:KM_FILM,width:'100%',height:'100%',playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},events:{onError:e=>fail(e.data),onReady:e=>e.target.playVideo()}})},
   ()=>{player.innerHTML='<iframe src="https://www.youtube.com/embed/'+KM_FILM+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="Kallisto Miorah brand film" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'});
 });
 // local videos
 const vids=[...root.querySelectorAll('.km-vid')];
 const muteAll=ex=>vids.forEach(f=>{if(f!==ex){f.querySelector('video').muted=true;f.classList.remove('loud');f.querySelector('.hx-sound b').textContent='Sound off'}});
 vids.forEach(f=>{const v=f.querySelector('video');f.querySelector('.hx-sound').addEventListener('click',e=>{e.stopPropagation();const on=v.muted;muteAll(f);v.muted=!on;f.classList.toggle('loud',on);f.querySelector('.hx-sound b').textContent=on?'Sound on':'Sound off';if(on){kmMusicWas=!music.paused;music.pause();v.play().catch(()=>{})}else if(kmMusicWas){music.play().catch(()=>{});kmMusicWas=false}})});
 if(kmVidIO)kmVidIO.disconnect();
 kmVidIO=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{root:modal,threshold:.4});
 vids.forEach(f=>kmVidIO.observe(f));
 // reveal
 if(kmIO)kmIO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 kmIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');kmIO.unobserve(e.target)}}),{root:modal,threshold:.1});
 bits.forEach(b=>kmIO.observe(b));
}
(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){
  _open(id);
  if(id==='06'){extra.hidden=false;extra.classList.add('is-km');extra.innerHTML=kmExtra();kmInit(extra);igProcess()}
  else extra.classList.remove('is-km');
 };
 new MutationObserver(()=>{if(!modal.classList.contains('open')){extra.querySelectorAll('#kmPlayer iframe').forEach(f=>f.remove());extra.querySelectorAll('.km-vid video').forEach(v=>{v.pause();v.muted=true})}}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* ================================================================
   V43 — PARKSYDE: blueprint summary · films & Instagram · the building wall
   ================================================================ */
const pkImg=n=>'./assets/pk/img/'+String(n).padStart(2,'0')+'.webp';
const PK_IG=['DdNmYDuIYBB','DfZGTHKos61'];
function igFallback(id){return location.protocol==='file:'?'<a class="ig-card" href="https://www.instagram.com/p/'+id+'/" target="_blank" rel="noopener"><span class="ig-card-play">▶</span><b>Watch the reel</b><small>Add '+id+'.mp4 to assets/reels to play it here</small></a>':'<iframe class="ig-embed" src="https://www.instagram.com/p/'+id+'/embed/" title="Instagram post" loading="lazy" allowtransparency="true" allowfullscreen="true" scrolling="no" frameborder="0" height="760"></iframe>'}
function igQuote(id){return '<div class="ig-local" data-ig="'+id+'"><video controls playsinline preload="metadata" src="./assets/reels/'+id+'.mp4" onerror="igSwap(this)"></video></div>'}
function igSwap(v){const box=v.closest('.ig-local');if(box&&!box.dataset.done){box.dataset.done=1;box.innerHTML=igFallback(box.dataset.ig)}}
document.addEventListener('play',e=>{if(e.target.matches&&e.target.matches('.ig-local video')){if(!music.paused)music.pause();document.querySelectorAll('.ig-local video').forEach(v=>{if(v!==e.target)v.pause()})}},true);
window.addEventListener('message',e=>{
 if(!/instagram\.com$/.test((e.origin||'').replace(/^https?:\/\//,'')))return;
 let d=e.data; try{if(typeof d==='string')d=JSON.parse(d)}catch(err){return}
 if(!d||d.type!=='MEASURE'||!d.details||!d.details.height)return;
 document.querySelectorAll('iframe.ig-embed').forEach(f=>{if(f.contentWindow===e.source)f.style.height=Math.ceil(d.details.height)+'px'});
});
function igProcess(){return;
 if(location.protocol==='file:')return;
 if(window.instgrm&&instgrm.Embeds){instgrm.Embeds.process();return}
 if(document.getElementById('igEmbedJs'))return;
 const sc=document.createElement('script');sc.id='igEmbedJs';sc.async=true;sc.src='https://www.instagram.com/embed.js';
 sc.onload=()=>{if(window.instgrm)instgrm.Embeds.process()};document.body.appendChild(sc);
}
const PK_T={0:'We don’t build projects. We build ecosystems.',1:'We think beyond construction.',4:'This is how we build.',6:'We begin with intent.',7:'Good design is something you experience daily.',8:'Retail works where visibility meets access.',9:'Ecosystems designed to grow over time.',10:'Enduring.',11:'The beauty of everyday life.',12:'Where every morning begins better.',13:'Every home holds a story.',14:'Some places appreciate in value.',15:'The Grand — in the Nashik you know & love.',16:'A morning overlooking the Godavari.',17:'A little shopping. A movie. Dinner together.'};
const PK_ORDER=[17,16,11,15,12,10,13,14,7,9,8,0,6,1,4];
const PK_LIST=PK_ORDER.map(n=>({src:pkImg(n),t:PK_T[n],n}));

function pkFeature(p,f){
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i></i>').join('');
 const tower=(s,i)=>'<div class="pz-tower" style="--h:'+s.h+';--i:'+i+'"><span class="pz-dim"><b>'+s.v+'</b></span><span class="pz-bld">'+'<i></i>'.repeat(s.floors*3)+'</span><span class="pz-lbl">'+s.l+'</span></div>';
 let h='<section class="pz"><div class="pz-hero"><span class="pz-grid" aria-hidden="true"></span>'
  +'<div class="pz-top hz-r"><span class="pz-logo">'+(p.logo||'')+'</span><span>'+f.tagline+'</span><span class="pz-feat">'+f.origin+'</span></div>'
  +'<div class="pz-badge hz-r"><span>Nashik’s</span><b>Premium Real Estate Builder</b></div>'
  +'<h2 class="pz-title hz-r" aria-label="Parksyde">PARKSYDE</h2>'
  +'<svg class="pz-skyline hz-r" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 V92 H60 V60 H110 V92 H150 V40 H230 V92 H260 V70 H320 V20 H400 V92 H440 V56 H500 V92 H540 V34 H620 V92 H660 V64 H720 V8 H800 V92 H840 V50 H910 V92 H950 V30 H1030 V92 H1070 V62 H1130 V92 H1200 V120 Z"/></svg>'
  +'<div class="pz-lead hz-r"><span class="pz-q">The thought</span><p>'+f.question+'</p></div></div>'
  +'<div class="pz-body"><div class="pz-grid2"><figure class="pz-photo hz-r"><span class="pz-mark tl"></span><span class="pz-mark br"></span><img src="'+f.photo+'" alt="'+f.photoAlt+'" loading="lazy" decoding="async"><figcaption><small>Parksyde · Nashik</small>A morning overlooking the Godavari</figcaption></figure><div class="pz-chapters">';
 f.chapters.forEach((c,i)=>{h+='<article class="pz-ch hz-r" style="--d:'+(i*.08)+'s"><header><b>'+String(i+1).padStart(2,'0')+'</b><span><small>'+c.kicker+'</small>'+c.k+'</span></header><p>'+c.p+'</p>'+(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>'});
 h+='</div></div></div><div class="pz-results"><div class="pz-res-head hz-r"><span>The results</span><h4>And the growth <em>followed.</em></h4></div><div class="pz-towers hz-r">'+f.stats.map(tower).join('')+'<span class="pz-ground"></span></div>'
  +'<blockquote class="pz-pull hz-r">We don’t build projects. <em>We build ecosystems.</em></blockquote>'
  +'<div class="pz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div></div>'
  +'<div class="pz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}
projectData['04'].feature={
 theme:'pk',
 tagline:'Trust in every detail',
 origin:'Real estate · Nashik',
 photo:pkImg(16),photoAlt:'Parksyde — a morning overlooking the Godavari',
 question:'Selling spaces is one thing. Making people <em>imagine a life there</em> is another.',
 chapters:[
  {kicker:'The brand',k:'Making projects worth noticing',go:'pkFilms',goLabel:'Watch the films',
   p:'Working with <mark>Parksyde, Nashik’s premium real estate builder</mark>, I focused on making its projects stand out through <mark>sharper positioning, fresh campaign ideas</mark> and engaging brand communication. From project launches and property promotions to social media content, I developed campaign concepts and creative directions around what made each project worth noticing.'},
  {kicker:'The approach',k:'Different projects. Fresh perspectives.',go:'pkTower',goLabel:'Walk up the building',
   p:'I worked across the brand’s marketing, shaping its social media presence and developing campaigns for different project requirements — <mark>bringing consistency to the brand without making every communication look the same</mark>. And the growth followed.'}
 ],
 stats:[{v:'+200%',l:'Social media presence',h:1,floors:10},{v:'+100%',l:'Reach',h:.6,floors:6},{v:'+120%',l:'Brand visibility · online & offline',h:.72,floors:7}],
 role:['Positioning','Campaign concepts','Creative direction','Social media'],
 ticker:['We build ecosystems','Connected by design','Where every morning begins better','Every home holds a story','The Grand by Parksyde']
};

function pkVid(n,t,k){const f=String(n).padStart(2,'0');return '<figure class="hx-video pk-vid"><video muted loop playsinline preload="none" poster="./assets/pk/video/'+f+'.webp"><source src="./assets/pk/video/'+f+'.mp4" type="video/mp4"></video><button class="hx-sound" type="button" aria-label="Turn sound on"><span class="hx-eq"><i></i><i></i><i></i></span><b>Sound off</b></button><figcaption><span>'+k+'</span>'+t+'</figcaption></figure>'}
const pkIG=(id,label)=>'<figure class="pk-igcard"><div class="pk-igframe">'+igQuote(id)+'</div><figcaption><span>'+label+'</span><a href="https://www.instagram.com/p/'+id+'/" target="_blank" rel="noopener">Open on Instagram ↗</a></figcaption></figure>';

function pkExtra(){
 let h='<nav class="hx-nav pk-nav"><button data-go="pkFilms"><i>01</i>The films</button><button data-go="pkTower"><i>02</i>The building</button></nav>';
 h+='<section class="pk-sec" id="pkFilms"><header class="pk-head hz-r"><span class="pk-num">01 — The films</span><h3>Drawn first, <em>lived later.</em></h3><p>Architectural sketch films that turned blueprints into places people could picture themselves in. <b>They play right here.</b></p></header>'
  +'<div class="pk-drawing hz-r"><span class="pk-sheet" aria-hidden="true">Sheet A-01 · Parksyde · Nashik</span><div class="pk-vids">'+pkVid(2,'Connected by design','Sketch film 01')+pkVid(5,'Parksyde isn’t just building structures','Sketch film 02')+pkVid(3,'We design for people before walls','Sketch film 03')+'</div></div>'
  +'<div class="pk-igrow hz-r"><div class="pk-igrow-head"><span class="pk-num">On Instagram</span><h4>From the <em>feed.</em></h4></div><div class="pk-iglist">'+PK_IG.map((id,i)=>pkIG(id,'Reel '+String(i+1).padStart(2,'0'))).join('')+'</div></div></section>';
 // the building
 const floors=[];for(let f=0;f<3;f++)floors.push(PK_ORDER.slice(f*5,f*5+5));
 h+='<section class="pk-sec" id="pkTower"><header class="pk-head hz-r"><span class="pk-num">02 — The building</span><h3>Every window, <em>a story.</em></h3><p>Fifteen posts, one address. Each window opens onto a different side of Parksyde. <b>Hover to light it up, click to step inside.</b></p></header>'
  +'<div class="pk-city"><span class="pk-stars" aria-hidden="true"></span><span class="pk-moon" aria-hidden="true"></span><svg class="pk-bgsky" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V120h70V80h50v40h40V60h90v60h40V96h60V40h80v80h50V70h60v50h40V30h90v90h40V84h60v36h50V50h80v70h40V90h60v30h50V64h80v56h40v80z"/></svg>'
  +'<div class="pk-bld"><div class="pk-roof"><span class="pk-roof-line">Trust in every detail</span><span class="pk-sign"><img src="./assets/logos/parksyde.webp" alt="Parksyde"></span><span class="pk-roof-line">Nashik</span><i class="pk-crane" aria-hidden="true"></i></div>';
 floors.reverse().forEach((row,fi)=>{
  h+='<div class="pk-floor"><span class="pk-lvl">'+String(3-fi).padStart(2,'0')+'</span>';
  row.forEach((n,j)=>{h+='<button class="pk-win hz-r" data-n="'+n+'" style="--d:'+((fi*5+j)*.05)+'s"><span class="pk-pane"><img src="'+pkImg(n)+'" alt="'+PK_T[n]+'" loading="lazy" decoding="async"><i class="pk-glass"></i><i class="pk-mullion"></i></span><span class="pk-sill"></span><span class="pk-cap">'+PK_T[n]+'</span></button>'});
  h+='<span class="pk-balcony" aria-hidden="true"></span></div>';
 });
 h+='<div class="pk-lobby"><span class="pk-door"></span></div></div>'
  +'<div class="pk-trees" aria-hidden="true">'+'<i></i>'.repeat(9)+'</div><span class="pk-road" aria-hidden="true"></span></div></section>';
 return h;
}
let pkIO=null,pkVidIO=null,pkMusicWas=false;
function pkInit(root){
 const go=id=>{const t=document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 root.querySelectorAll('.pk-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
 root.querySelectorAll('.pk-win').forEach(b=>b.addEventListener('click',()=>hxLB.open(PK_LIST,PK_LIST.findIndex(x=>x.n===+b.dataset.n))));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 const vids=[...root.querySelectorAll('.pk-vid')];
 const muteAll=ex=>vids.forEach(f=>{if(f!==ex){f.querySelector('video').muted=true;f.classList.remove('loud');f.querySelector('.hx-sound b').textContent='Sound off'}});
 vids.forEach(f=>{const v=f.querySelector('video');f.querySelector('.hx-sound').addEventListener('click',e=>{e.stopPropagation();const on=v.muted;muteAll(f);v.muted=!on;f.classList.toggle('loud',on);f.querySelector('.hx-sound b').textContent=on?'Sound on':'Sound off';if(on){pkMusicWas=!music.paused;music.pause();v.play().catch(()=>{})}else if(pkMusicWas){music.play().catch(()=>{});pkMusicWas=false}})});
 if(pkVidIO)pkVidIO.disconnect();
 pkVidIO=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{root:modal,threshold:.4});
 vids.forEach(f=>pkVidIO.observe(f));
 if(pkIO)pkIO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 pkIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pkIO.unobserve(e.target)}}),{root:modal,threshold:.1});
 bits.forEach(b=>pkIO.observe(b));
}
(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){_open(id);
  if(id==='04'){extra.hidden=false;extra.classList.add('is-pk');extra.innerHTML=pkExtra();pkInit(extra);igProcess()} else extra.classList.remove('is-pk')};
 new MutationObserver(()=>{if(!modal.classList.contains('open'))extra.querySelectorAll('.pk-vid video').forEach(v=>{v.pause();v.muted=true})}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* ================================================================
   V46 — RANJIT SMART: studio summary · three films · reels · the rack
   ================================================================ */
const rjImg=n=>'./assets/rj/'+n+'.webp';
const RJ_FILMS=[{id:'Y_GdmhsLi7E',t:'Janhit Mein Ranjit',k:'Brand film 01'},{id:'NT-qYWr-vdw',t:'Top-to-bottom innerwear',k:'Brand film 02'},{id:'5wcAIZWX9JU',t:'Comfort mein rahiye',k:'Brand film 03'}];
const RJ_IG=['Dfd1JIzFGF4','DennSeciRXR','Da7u2GbgWwP','DaVQrkgiYpY'];
const RJ_RACK=[['g2','Comfort में रहिये — top-to-bottom innerwear'],['c2','100% cotton. Checked.'],['g4','Wear top to bottom, Ranjit comfort'],['c3','Comfort that stays'],['g9','जनहित में Ranjit'],['c4','No sweat. No stress.'],['g7','Confidence आधा नहीं, पूरा होना चाहिए'],['when','When comfort goes top to bottom'],['g6','Style बहार, comfort top-to-bottom'],['n5','बस पहनो, और भूल जाओ'],['imagine','Imagine comfort only halfway'],['g1','100% cotton? Checked.'],['n7','Made to move. Made for you.'],['c1','Looks sorted. Feel sorted?'],['g3','अब पूरा comfort पहनो']].map(([f,t])=>({src:rjImg(f),t}));

function rjFeature(p,f){
 const tag=(s,i)=>'<div class="rz-tag" style="--i:'+i+';--r:'+[-4,3,-2,4][i]+'deg"><i class="rz-hole"></i><span class="rz-size">'+s.size+'</span><b>'+s.v+'</b><span class="rz-lbl">'+s.l+'</span><span class="rz-care">100% Cotton · Sweat absorbent</span></div>';
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i></i>').join('');
 let h='<section class="rz"><div class="rz-hero"><span class="rz-spot" aria-hidden="true"></span><img class="rz-hero-img" src="'+rjImg('n5')+'" alt="Ayushmann Khurrana for Ranjit Smart" loading="lazy">'
  +'<div class="rz-top hz-r"><span class="rz-logo">'+(p.logo||'')+'</span><span>'+f.tagline+'</span></div>'
  +'<div class="rz-titles"><span class="rz-kick hz-r">Ranjit Smart · Premium innerwear</span><h2 class="rz-title hz-r" aria-label="Top to bottom"><span>Top-to-</span><span>bottom.</span></h2>'
  +'<p class="rz-hindi hz-r">Comfort में रहिये</p><span class="rz-feat hz-r">Featuring <b>Ayushmann Khurrana</b></span></div></div>'
  +'<div class="rz-q hz-r"><span>The question</span><p>'+f.question+'</p></div>'
  +'<div class="rz-body"><div class="rz-grid"><figure class="rz-photo hz-r"><img src="'+rjImg('g8')+'" alt="Comfort में रहिये — top-to-bottom innerwear, featuring Ayushmann Khurrana" loading="lazy"><figcaption><small>The face</small>Ayushmann Khurrana</figcaption></figure><div class="rz-chapters">';
 f.chapters.forEach((c,i)=>{h+='<article class="rz-ch hz-r" style="--d:'+(i*.08)+'s"><header><b>'+String(i+1).padStart(2,'0')+'</b><span><small>'+c.kicker+'</small>'+c.k+'</span></header><p>'+c.p+'</p>'+(c.go?'<button class="hz-go" type="button" data-go="'+c.go+'">'+c.goLabel+' <i>↓</i></button>':'')+'</article>'});
 h+='</div></div></div><div class="rz-results"><div class="rz-res-head hz-r"><span>The results</span><h4>And the campaign <em>made its presence felt.</em></h4></div><div class="rz-tags hz-r">'+f.stats.map(tag).join('')+'</div>'
  +'<div class="rz-pull hz-r"><img src="'+rjImg('g9')+'" alt="Janhit mein Ranjit" loading="lazy"><div><small>The campaign line</small><b>जनहित में Ranjit.</b><span>Janhit Mein Ranjit</span></div></div>'
  +'<div class="rz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div></div>'
  +'<div class="rz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}
projectData['02'].feature={
 theme:'rj',tagline:'Janhit Mein Ranjit',
 question:'How do you make people see Ranjit <em>beyond vests?</em>',
 chapters:[
  {kicker:'The challenge',k:'A legacy known for one thing',go:'rjFilms',goLabel:'Watch the films',
   p:'Ranjit had <mark>strong legacy recognition</mark>, but people largely associated the brand with one product category. The idea was to introduce its <mark>complete innerwear range</mark> without losing that familiarity.'},
  {kicker:'The campaign · featuring Ayushmann Khurrana',k:'Janhit Mein Ranjit',go:'rjReels',goLabel:'See it on social',
   p:'I shaped the campaign thought <mark>“Janhit Mein Ranjit”</mark> and led its creative development — from campaign ideation and scripting to <mark>DVCs and social media communication</mark>.'},
  {kicker:'Campaign extensions',k:'Everywhere, top to bottom',go:'rjRack',goLabel:'Browse the rack',
   p:'From the brand film to <mark>social media, television, OTT and outdoor</mark> — I took the campaign across multiple touchpoints to make Ranjit’s bigger story visible. And the campaign made its presence felt.'}
 ],
 stats:[{v:'25M+',l:'Social media reach',size:'XL'},{v:'30M',l:'OTT reach',size:'XXL'},{v:'100+',l:'Outdoor hoardings',size:'L'},{v:'10+',l:'TV channels · DVC rollout',size:'M'}],
 role:['Campaign ideation','Scripting','DVCs','Social media'],
 ticker:['Comfort में रहिये','Top-to-bottom innerwear','No sweat. No stress.','100% cotton. Checked.','Made to move. Made for you.','जनहित में Ranjit']
};

function rjExtra(){
 let h='<nav class="hx-nav rj-nav"><button data-go="rjFilms"><i>01</i>The films</button><button data-go="rjReels"><i>02</i>On Instagram</button><button data-go="rjRack"><i>03</i>The rack</button></nav>';
 // films
 h+='<section class="rj-sec" id="rjFilms"><header class="rj-head hz-r"><span class="rj-num">01 — The films</span><h3>Three films. <em>One comfort story.</em></h3><p>The DVCs with Ayushmann Khurrana that took Ranjit beyond vests. <b>Pick a film — it plays right here.</b></p></header>'
  +'<div class="rj-cinema hz-r"><div class="rj-screen"><div class="jx-player rj-player" id="rjPlayer"></div><div class="rj-now"><span id="rjNowK">Brand film 01</span><b id="rjNowT">'+RJ_FILMS[0].t+'</b><a id="rjYT" href="https://www.youtube.com/watch?v='+RJ_FILMS[0].id+'" target="_blank" rel="noopener">YouTube ↗</a></div></div>'
  +'<div class="rj-list">'+RJ_FILMS.map((f,i)=>'<button class="rj-film'+(i?'':' on')+'" data-i="'+i+'"><span class="rj-thumb"><img src="https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.src=\''+rjImg(['g8','g2','n1'][i])+'\'"><i>▶</i></span><span class="rj-film-t"><small>'+f.k+'</small>'+f.t+'</span><span class="rj-film-n">0'+(i+1)+'</span></button>').join('')+'</div></div></section>';
 // reels
 h+='<section class="rj-sec" id="rjReels"><header class="rj-head hz-r"><span class="rj-num">02 — On Instagram</span><h3>The reels. <em>Top to bottom.</em></h3><p>The campaign as it lived on the feed. <b>Four reels from the launch.</b></p></header>'
  +'<div class="rj-reels hz-r"><span class="rj-reels-word" aria-hidden="true">COMFORT</span><div class="rj-reels-row">'+RJ_IG.map((id,i)=>'<figure class="rj-reel"><div class="rj-reel-frame">'+igQuote(id)+'</div><figcaption><span>Reel 0'+(i+1)+'</span><a href="https://www.instagram.com/p/'+id+'/" target="_blank" rel="noopener">Instagram ↗</a></figcaption></figure>').join('')+'</div></div>'
  +'<div class="rj-swipe hz-r"><div class="rj-swipe-head"><span class="rj-num">The carousel</span><b>Swipe through the story →</b></div><div class="rj-swipe-track"><img src="'+rjImg('wide')+'" alt="Ranjit Smart carousel — Looks sorted, 100% cotton, Comfort that stays, No sweat no stress" loading="lazy"></div></div></section>';
 // rack
 h+='<section class="rj-sec" id="rjRack"><header class="rj-head hz-r"><span class="rj-num">03 — The rack</span><h3>Fresh off <em>the rack.</em></h3><p>'+RJ_RACK.length+' posts from the campaign, hung like the range itself. <b>Click any hanger to see it full size.</b></p></header>'
  +'<div class="rj-store">';
 for(let r=0;r<3;r++){
  h+='<div class="rj-rail"><span class="rj-bar"></span><div class="rj-hangers">';
  RJ_RACK.slice(r*5,r*5+5).forEach((x,j)=>{const k=r*5+j;h+='<button class="rj-hang hz-r" data-k="'+k+'" style="--d:'+(j*.07)+'s;--sw:'+(j%2?1:-1)+'"><svg class="rj-hanger" viewBox="0 0 120 50" aria-hidden="true"><path d="M60 14c0-6 7-6 7-11s-5-3-6-1" fill="none"/><path d="M60 14 L6 44 H114 Z" fill="none"/></svg><span class="rj-garment"><img src="'+x.src+'" alt="'+x.t+'" loading="lazy" decoding="async"><span class="rj-price"><i>Ranjit</i>'+String(k+1).padStart(2,'0')+'</span></span><span class="rj-cap">'+x.t+'</span></button>'});
  h+='</div></div>';
 }
 h+='<span class="rj-floor" aria-hidden="true"></span></div></section>';
 return h;
}
let rjIO=null;
function rjInit(root){
 const go=id=>{const t=document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 root.querySelectorAll('.rj-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
 root.querySelectorAll('.rj-hang').forEach(b=>b.addEventListener('click',()=>hxLB.open(RJ_RACK,+b.dataset.k)));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 // films
 const player=root.querySelector('#rjPlayer'),films=[...root.querySelectorAll('.rj-film')];
 const fail=(i,code)=>{const id=RJ_FILMS[i].id;const why=location.protocol==='file:'?'Films can’t play while the page is opened as a file. They play once the site is online, or through “Preview site.bat”.':(code===101||code===150)?'Embedding is turned off for this video. Turn on “Allow embedding” in YouTube Studio and it will play here.':'This film couldn’t be played here right now.';player.innerHTML='<div class="jx-err"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt=""><div><b>'+RJ_FILMS[i].t+'</b><p>'+why+'</p><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>'};
 const cue=(i,play)=>{const f=RJ_FILMS[i];films.forEach((b,n)=>b.classList.toggle('on',n===i));root.querySelector('#rjNowK').textContent=f.k;root.querySelector('#rjNowT').textContent=f.t;root.querySelector('#rjYT').href='https://www.youtube.com/watch?v='+f.id;
  if(!play){player.innerHTML='<button class="jx-poster" type="button" aria-label="Play '+f.t+'"><img src="https://i.ytimg.com/vi/'+f.id+'/maxresdefault.jpg" alt="" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg\'"><span class="jx-play rj-play"><i>▶</i><b>Play the film</b></span></button>';player.querySelector('.jx-poster').addEventListener('click',()=>cue(i,true));return}
  if(location.protocol==='file:'){fail(i,153);return}
  if(!music.paused)music.pause();
  player.innerHTML='<div id="rjYTP"></div>';
  j9YTReady(()=>{new YT.Player('rjYTP',{host:'https://www.youtube.com',videoId:f.id,width:'100%',height:'100%',playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},events:{onError:e=>fail(i,e.data),onReady:e=>e.target.playVideo()}})},
   ()=>{player.innerHTML='<iframe src="https://www.youtube.com/embed/'+f.id+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="'+f.t+'" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'});
 };
 films.forEach((b,i)=>b.addEventListener('click',()=>cue(i,true)));
 cue(0,false);
 if(rjIO)rjIO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 rjIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rjIO.unobserve(e.target)}}),{root:modal,threshold:.1});
 bits.forEach(b=>rjIO.observe(b));
}
(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){_open(id);
  if(id==='02'){extra.hidden=false;extra.classList.add('is-rj');extra.innerHTML=rjExtra();rjInit(extra)} else extra.classList.remove('is-rj')};
 new MutationObserver(()=>{if(!modal.classList.contains('open')){extra.querySelectorAll('#rjPlayer iframe').forEach(f=>f.remove());extra.querySelectorAll('.ig-local video').forEach(v=>v.pause())}}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* ================================================================
   V47 — JADEBLUE: tailored summary · JB×JB (navy & gold) · ×Outstation (retro vinyl)
   ================================================================ */
const jbImg=n=>'./assets/jb/'+n+'.webp';
const JB_FILMS=[{id:'YH9GhvCaxV4',t:'JB × JB — Film 01',k:'Jasprit Bumrah & JadeBlue'},{id:'IDEqlmLxaeM',t:'JB × JB — Film 02',k:'Har avsar ko banaye yaadgaar'}];
const OS_FILM='nL1V1xxV8H8';
const JB_PIN=[['jb-olive','What legends are made of'],['jb-sofa','JB × JB — the campaign'],['jb-polaroid','The polaroid'],['jb-ball','On the field'],['jb-buttons','JB × JB'],['jb-tailor','Made to measure'],['jb-balls','Red ball, white ball'],['jb-polaroids','Every frame'],['jb-reel','Behind the film']].map(([f,t])=>({src:jbImg(f),t}));
const OS_CRATE=[['os-collab','JadeBlue × Outstation'],['os-ready','Are you ready?'],['os-keep','Keep your tickets ready'],['os-rhythm','A new rhythm in menswear'],['os-vinyl','Wear the blue, feel the beat'],['os-beat','The beat is live'],['os-feel','Feel the beat'],['os-record','On repeat'],['os-wear','Wear the blue'],['os-tickets','This collection has tickets to Sun & Music'],['os-passengers','Dear passengers'],['os-band','The line-up']].map(([f,t])=>({src:jbImg(f),t}));
const OS_BAND=[['os-mashaal','Mashaal'],['os-shayan','Shayan'],['os-bhuvan','Bhuvan'],['os-hemaang','Hemaang'],['os-kurien','Kurien']];

function jbFeature(p,f){
 const tick=(f.ticker.concat(f.ticker)).map(t=>'<span>'+t+'</span><i>∞</i>').join('');
 let h='<section class="bz"><div class="bz-hero"><span class="bz-stripe" aria-hidden="true"></span>'
  +'<div class="bz-top hz-r"><span class="bz-logo">'+(p.logo||'')+'</span><span>'+f.tagline+'</span><span class="bz-feat">'+f.origin+'</span></div>'
  +'<div class="bz-split"><div class="bz-left"><h2 class="bz-title hz-r" aria-label="JadeBlue"><span>JADE</span><span>BLUE</span></h2><p class="bz-wywm hz-r">What you wear <em>matters.</em></p>'
  +'<div class="bz-lead hz-r"><span>The brief</span><p>'+f.question+'</p></div></div>'
  +'<figure class="bz-hero-photo hz-r"><img src="'+jbImg('jb-olive')+'" alt="Jasprit Bumrah for JadeBlue" loading="lazy"><figcaption>Jasprit Bumrah · JB × JB</figcaption></figure></div></div>'
  +'<div class="bz-two">'
  +'<article class="bz-camp c-jb hz-r"><span class="bz-camp-n">I</span><small>Campaign one</small><h3>JB × JB</h3><p class="bz-line">Har avsar ko banaye yaadgaar.</p><p>'+f.camps[0]+'</p><img src="'+jbImg('jb-ethnic')+'" alt="JB × JB — JadeBlue ethnic" loading="lazy"><button class="hz-go" type="button" data-go="jbJB">Enter JB × JB <i>↓</i></button></article>'
  +'<article class="bz-camp c-os hz-r"><span class="bz-camp-n">II</span><small>Campaign two</small><h3>× Outstation</h3><p class="bz-line">Wear the blue, feel the beat.</p><p>'+f.camps[1]+'</p><img src="'+jbImg('os-group')+'" alt="JadeBlue × Outstation" loading="lazy"><button class="hz-go" type="button" data-go="jbOS">Enter Outstation <i>↓</i></button></article>'
  +'</div><div class="bz-close"><blockquote class="bz-pull hz-r">Two JBs. <em>One memorable association.</em></blockquote>'
  +'<div class="bz-role hz-r"><span>Role</span>'+f.role.map(r=>'<b>'+r+'</b>').join('')+'</div></div>'
  +'<div class="bz-ticker" aria-hidden="true"><div>'+tick+'</div></div></section>';
 return h;
}
projectData['07'].feature={
 theme:'jb',tagline:'What you wear matters',origin:'Two campaigns · one brand',
 question:'Two campaigns. Two different ways to make <em>JadeBlue stand out.</em>',
 camps:[
  'Bringing JadeBlue and <mark>Jasprit Bumrah</mark> together, I developed the campaign thought and led the creative journey from the core idea and <mark>full film script</mark> to the campaign extensions — across digital, social media and outdoor hoardings, so the same thought connected every touchpoint.',
  'The idea was to bring JadeBlue closer to <mark>a younger audience</mark> by connecting fashion with <mark>music and youth culture</mark>. I conceptualised the campaign and led its creative development, including the film script, and planned its extensions across digital, social, outdoor and print.'
 ],
 role:['Campaign ideation','Film scripting','Creative direction','Integrated communication'],
 ticker:['What you wear matters','JB × JB','Har avsar ko banaye yaadgaar','Wear the blue, feel the beat','On the field, I am blue. Off the field, I am JadeBlue']
};

function jbPlayerHTML(pid){return '<div class="jx-player" id="'+pid+'"></div>'}
function jbExtra(){
 let h='<nav class="hx-nav jbx-nav"><button data-go="jbJB"><i>I</i>JB × JB</button><button data-go="jbOS"><i>II</i>× Outstation</button></nav>';
 /* ---------- JB × JB : navy & gold ---------- */
 h+='<section class="jbx" id="jbJB"><div class="jbx-head hz-r"><span class="jbx-k">Campaign I · Jasprit Bumrah × JadeBlue</span><h3>JB <i>×</i> JB</h3><p class="jbx-quote">On the field, I am blue.<br><em>Off the field, I am JadeBlue.</em></p></div>'
  +'<div class="jbx-films hz-r"><div class="jbx-screen">'+jbPlayerHTML('jbPlayer')+'<div class="jbx-now"><span id="jbNowK">'+JB_FILMS[0].k+'</span><b id="jbNowT">'+JB_FILMS[0].t+'</b></div></div>'
  +'<div class="jbx-list"><span class="jbx-k">The films</span>'+JB_FILMS.map((f,i)=>'<button class="jbx-film'+(i?'':' on')+'" data-i="'+i+'"><span class="jbx-thumb"><img src="https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.src=\''+jbImg(['jb-sofa','jb-olive'][i])+'\'"><i>▶</i></span><span><small>Film 0'+(i+1)+'</small>'+f.k+'</span></button>').join('')+'</div></div>'
  +'<div class="jbx-out hz-r"><div class="jbx-out-head"><span class="jbx-k">On the road</span><h4>Har avsar ko <em>banaye yaadgaar.</em></h4></div>'
  +'<div class="jbx-hoards"><figure><img src="'+jbImg('jb-hoard1')+'" alt="JB × JB hoarding — ethnic" loading="lazy"><figcaption>Hoarding · 13ft 9in × 6ft 3in</figcaption></figure><figure><img src="'+jbImg('jb-hoard2')+'" alt="JB × JB hoarding — the family" loading="lazy"><figcaption>Hoarding · 13ft 9in × 6ft 3in</figcaption></figure></div>'
  +'<div class="jbx-banners"><img src="'+jbImg('jb-blazer')+'" alt="JB × JB — blazer" loading="lazy"><img src="'+jbImg('jb-ethnic')+'" alt="JB × JB — ethnic" loading="lazy"></div></div>'
  +'<div class="jbx-print hz-r"><div class="jbx-out-head"><span class="jbx-k">In print</span><h4>What legends <em>are made of.</em></h4></div><div class="jbx-papers"><img src="'+jbImg('jb-print1')+'" alt="JadeBlue full-page newspaper ad" loading="lazy"><img src="'+jbImg('jb-print2')+'" alt="JadeBlue print ad" loading="lazy"><img src="'+jbImg('jb-print3')+'" alt="JadeBlue print ad" loading="lazy"></div></div>'
  +'<div class="jbx-board"><div class="jbx-out-head hz-r"><span class="jbx-k">The tailor’s board</span><h4>Cut, pinned, <em>made to measure.</em></h4></div><div class="jbx-fabric"><span class="jbx-tape" aria-hidden="true"></span><div class="jbx-pins">'
  +JB_PIN.map((x,i)=>'<button class="jbx-pin hz-r" data-k="'+i+'" style="--r:'+[-3,2,-1.5,3,-2.5,1.5,-2,2.5,-1][i]+'deg;--d:'+(i*.05)+'s"><i class="jbx-tack"></i><img src="'+x.src+'" alt="'+x.t+'" loading="lazy"><span>'+x.t+'</span></button>').join('')+'</div></div></div></section>';
 /* ---------- JadeBlue × Outstation : retro vinyl ---------- */
 h+='<section class="osx" id="jbOS"><div class="osx-head hz-r"><span class="osx-k">Campaign II · JadeBlue × Outstation</span><h3>Wear the blue,<br><em>feel the beat.</em></h3><p>Fashion meets music and youth culture — a collection with tickets to <b>Sun &amp; Music</b>.</p><span class="osx-disc" aria-hidden="true"></span></div>'
  +'<div class="osx-tv hz-r"><div class="osx-tv-body"><div class="osx-tv-screen">'+jbPlayerHTML('osPlayer')+'</div><div class="osx-tv-side"><i></i><i></i><span></span><span></span><span></span></div></div><span class="osx-tv-legs"></span><p class="osx-tv-cap">The campaign film · JadeBlue × Outstation</p></div>'
  +'<div class="osx-band hz-r"><div class="osx-band-head"><span class="osx-k">The line-up</span><h4>Now <em>playing.</em></h4></div><ol class="osx-tracks">'+OS_BAND.map((b,i)=>'<li><img src="'+jbImg(b[0])+'" alt="'+b[1]+' in JadeBlue" loading="lazy"><span class="osx-tn">Track 0'+(i+1)+'</span><b>'+b[1]+'</b><small>in JadeBlue</small></li>').join('')+'</ol></div>'
  +'<figure class="osx-vm hz-r"><img src="'+jbImg('os-vm')+'" alt="JadeBlue × Outstation visual merchandising" loading="lazy"><figcaption><span class="osx-k">In store</span>The visual merchandising — the band, on stage, in the window.</figcaption></figure>'
  +'<div class="osx-crate-wrap"><div class="osx-band-head hz-r"><span class="osx-k">The record crate</span><h4>Flip through <em>the drop.</em></h4></div><div class="osx-crate">'
  +OS_CRATE.map((x,i)=>'<button class="osx-sleeve hz-r" data-k="'+i+'" style="--d:'+((i%6)*.05)+'s"><span class="osx-record" aria-hidden="true"></span><img src="'+x.src+'" alt="'+x.t+'" loading="lazy"><span class="osx-label">'+String(i+1).padStart(2,'0')+' · '+x.t+'</span></button>').join('')+'</div><span class="osx-crate-front" aria-hidden="true">JADEBLUE × OUTSTATION · SIDE A</span></div></section>';
 return h;
}
let jbIO=null;
function jbYT(player,id,title,fallbackImg){
 const fail=code=>{const why=location.protocol==='file:'?'Films can’t play while the page is opened as a file. They play once the site is online, or through “Preview site.bat”.':(code===101||code===150)?'Embedding is turned off for this video. Turn on “Allow embedding” in YouTube Studio and it will play here.':'This film couldn’t be played here right now.';player.innerHTML='<div class="jx-err"><img src="'+fallbackImg+'" alt=""><div><b>'+title+'</b><p>'+why+'</p><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>'};
 return play=>{
  if(!play){player.innerHTML='<button class="jx-poster" type="button" aria-label="Play '+title+'"><img src="https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg" alt="" onerror="this.onerror=null;this.src=\''+fallbackImg+'\'"><span class="jx-play jb-play"><i>▶</i><b>Play the film</b></span></button>';player.querySelector('.jx-poster').addEventListener('click',()=>jbYT(player,id,title,fallbackImg)(true));return}
  if(location.protocol==='file:'){fail(153);return}
  if(!music.paused)music.pause();
  const pid=player.id+'Y';player.innerHTML='<div id="'+pid+'"></div>';
  j9YTReady(()=>{new YT.Player(pid,{host:'https://www.youtube.com',videoId:id,width:'100%',height:'100%',playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},events:{onError:e=>fail(e.data),onReady:e=>e.target.playVideo()}})},
   ()=>{player.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="'+title+'" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'});
 };
}
function jbInit(root){
 const go=id=>{const t=document.getElementById(id); if(t)modal.scrollTo({top:modal.scrollTop+t.getBoundingClientRect().top-24,behavior:'smooth'})};
 document.querySelectorAll('.jbx-nav button,.bz .hz-go').forEach(b=>b.onclick=()=>go(b.dataset.go));
 root.querySelectorAll('.jbx-pin').forEach(b=>b.addEventListener('click',()=>hxLB.open(JB_PIN,+b.dataset.k)));
 root.querySelectorAll('.osx-sleeve').forEach(b=>b.addEventListener('click',()=>hxLB.open(OS_CRATE,+b.dataset.k)));
 root.querySelectorAll('button').forEach(b=>{b.addEventListener('mouseenter',()=>cursor.classList.add('hover'));b.addEventListener('mouseleave',()=>cursor.classList.remove('hover'))});
 const jp=root.querySelector('#jbPlayer'),films=[...root.querySelectorAll('.jbx-film')];
 const cue=(i,play)=>{const f=JB_FILMS[i];films.forEach((b,n)=>b.classList.toggle('on',n===i));root.querySelector('#jbNowK').textContent=f.k;root.querySelector('#jbNowT').textContent=f.t;jbYT(jp,f.id,f.t,jbImg('jb-sofa'))(play)};
 films.forEach((b,i)=>b.addEventListener('click',()=>cue(i,true)));cue(0,false);
 jbYT(root.querySelector('#osPlayer'),OS_FILM,'JadeBlue × Outstation',jbImg('os-group'))(false);
 if(jbIO)jbIO.disconnect();
 const bits=[...root.querySelectorAll('.hz-r,.hx-nav')];
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){bits.forEach(b=>b.classList.add('in'));return}
 jbIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');jbIO.unobserve(e.target)}}),{root:modal,threshold:.1});
 bits.forEach(b=>jbIO.observe(b));
}
(function(){
 const extra=document.querySelector('#modalExtra');
 const _open=openProject;
 openProject=function(id){_open(id);
  if(id==='07'){extra.hidden=false;extra.classList.add('is-jb');extra.innerHTML=jbExtra();jbInit(extra)} else extra.classList.remove('is-jb')};
 new MutationObserver(()=>{if(!modal.classList.contains('open'))extra.querySelectorAll('#jbPlayer iframe,#osPlayer iframe').forEach(f=>f.remove())}).observe(modal,{attributes:true,attributeFilter:['class']});
})();

/* V48 — wall side list, synced with the spotlight */
(function(){
 const list=document.querySelector('#wallList'), stage=document.querySelector('#wallStage'); if(!list||!stage)return;
 const frames=[...stage.querySelectorAll('.hw-p .wf-photo')], items=[...list.querySelectorAll('button')];
 const sync=()=>{const k=frames.findIndex(f=>f.classList.contains('lit'));items.forEach((b,i)=>b.classList.toggle('on',i===k))};
 new MutationObserver(sync).observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});
 items.forEach((b,i)=>{
  b.addEventListener('mouseenter',()=>{frames[i].dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));cursor.classList.add('hover')});
  b.addEventListener('mouseleave',()=>{frames[i].dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));cursor.classList.remove('hover')});
  b.addEventListener('click',()=>openProject(b.dataset.project));
 });
})();

/* V53 — box contents: real campaign posts fan out of each box */
(function(){
 const P={
  '01':['./assets/lx/feed/dvc-kareena.webp','./assets/lx/feed/kareena-chose-lexpure.webp','./assets/lx/feed/clean-pure-safe.webp'],
  '02':['./assets/rj/g2.webp','./assets/rj/g9.webp','./assets/rj/c3.webp'],
  '03':['./assets/wall/09-bhavnagari-gathiya.webp','./assets/wall/02-taste-ki-kahaani.webp','./assets/wall/14-ek-swad-har-subah.webp'],
  '04':['./assets/pk/img/16.webp','./assets/pk/img/15.webp','./assets/pk/img/13.webp'],
  '05':['./assets/j9/wall/12.webp','./assets/j9/wall/06.webp','./assets/j9/wall/17.webp'],
  '06':['./assets/km/img/tara-hero.webp','./assets/km/img/31.webp','./assets/km/img/02.webp'],
  '07':['./assets/jb/jb-olive.webp','./assets/jb/os-group.webp','./assets/jb/jb-sofa.webp']
 };
 document.querySelectorAll('.top-open-project').forEach(card=>{
  const imgs=P[card.dataset.project]; if(!imgs)return;
  card.querySelectorAll('.asset-card').forEach((a,i)=>{
   a.className=a.className.replace('campaign-art','').trim()+' photo-card';
   a.innerHTML='<img src="'+imgs[i]+'" alt="" loading="lazy" decoding="async">';
  });
 });
})();

/* V54 — full-bleed campaign covers on the case-study cards */
(function(){
 const C={'01':['./assets/cover/lexpure.webp','72% 30%','Lexpure'],'02':['./assets/cover/ranjit.webp','40% 42%','Ranjit Smart'],'03':['./assets/cover/hadvanis.webp','50% 40%','Hadvani’s'],'04':['./assets/pk/img/10.webp','50% 40%','Parksyde'],'05':['./assets/cover/jivraj9.webp','70% 30%','Jivraj9'],'06':['./assets/km/img/tara-hero.webp','50% 38%','Kallisto Miorah'],'07':['./assets/cover/jadeblue.webp','80% 30%','JadeBlue']};
 document.querySelectorAll('.case-card[data-project]').forEach(card=>{
  const c=C[card.dataset.project], v=card.querySelector('.case-visual'); if(!c||!v)return;
  const img=document.createElement('img'); img.className='case-cover'; img.src=c[0]; img.alt=c[2]+' campaign'; img.loading='lazy'; img.decoding='async'; img.style.objectPosition=c[1];
  v.prepend(img); v.classList.add('has-cover');
  const name=v.querySelector(':scope > span'); if(name)name.textContent=c[2];
 });
})();

/* V63 — 3D atom renderer (two canvases: behind and in front of the core) */
(function(){
 const eng=document.querySelector('.atom3d');if(!eng)return;
 const back=eng.querySelector('.atom-back'),front=eng.querySelector('.atom-front');
 const bx=back.getContext('2d'),fx=front.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=0,H=0,dpr=1;
 function size(){dpr=Math.min(devicePixelRatio||1,2);W=eng.clientWidth;H=eng.clientHeight;
  [back,front].forEach(c=>{c.width=W*dpr;c.height=H*dpr});bx.setTransform(dpr,0,0,dpr,0,0);fx.setTransform(dpr,0,0,dpr,0,0)}
 const D=Math.PI/180;
 const orbits=[
  {ax:72*D,az:0,       sp:1.15,col:'247,238,42', e:[0,Math.PI]},
  {ax:72*D,az:60*D,    sp:-.9, col:'238,90,143', e:[1.2]},
  {ax:72*D,az:-60*D,   sp:.75, col:'138,124,255',e:[2.4,5.5]}
 ];
 const trails=orbits.map(o=>o.e.map(()=>[]));
 function rot(p,ax,az,gy){let[x,y,z]=p,t;
  t=y*Math.cos(ax)-z*Math.sin(ax);z=y*Math.sin(ax)+z*Math.cos(ax);y=t;          // tilt X
  t=x*Math.cos(az)-y*Math.sin(az);y=x*Math.sin(az)+y*Math.cos(az);x=t;          // spin Z
  t=x*Math.cos(gy)+z*Math.sin(gy);z=-x*Math.sin(gy)+z*Math.cos(gy);x=t;         // whole atom Y
  t=y*Math.cos(.18)-z*Math.sin(.18);z=y*Math.sin(.18)+z*Math.cos(.18);y=t;      // slight camera pitch
  return[x,y,z]}
 function proj(p){const f=W*2.4,s=f/(f-p[2]);return[W/2+p[0]*s,H/2+p[1]*s,s,p[2]]}
 function frame(ms){
  const t=ms/1000,gy=t*.22,R=W*.40;
  bx.clearRect(0,0,W,H);fx.clearRect(0,0,W,H);
  // orbit rings, split front/back by depth
  orbits.forEach(o=>{const N=140;let prev=null;
   for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,q=proj(rot([R*Math.cos(a),R*Math.sin(a),0],o.ax,o.az,gy));
    if(prev){const z=(q[3]+prev[3])/2,c=z>0?fx:bx;c.strokeStyle=z>0?'rgba(239,237,231,.30)':'rgba(239,237,231,.10)';c.lineWidth=z>0?1.1:.8;
     c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(q[0],q[1]);c.stroke()}
    prev=q}});
  // electrons + trails
  orbits.forEach((o,oi)=>o.e.forEach((ph,ei)=>{
   const a=ph+t*o.sp*1.6,q=proj(rot([R*Math.cos(a),R*Math.sin(a),0],o.ax,o.az,gy)),tr=trails[oi][ei];
   tr.push(q);if(tr.length>16)tr.shift();
   for(let i=1;i<tr.length;i++){const p0=tr[i-1],p1=tr[i],c=p1[3]>0?fx:bx,k=i/tr.length;
    c.strokeStyle=`rgba(${o.col},${(p1[3]>0?.55:.22)*k})`;c.lineWidth=(p1[3]>0?3.2:2)*k*p1[2];c.lineCap='round';
    c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
   const c=q[3]>0?fx:bx,depth=(q[3]/R+1)/2,r=(4+depth*4)*q[2],al=.45+depth*.55;
   const g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r*4.5);
   g.addColorStop(0,`rgba(${o.col},${al*.6})`);g.addColorStop(1,`rgba(${o.col},0)`);
   c.fillStyle=g;c.beginPath();c.arc(q[0],q[1],r*4.5,0,7);c.fill();
   c.fillStyle=`rgba(${o.col},${al})`;c.beginPath();c.arc(q[0],q[1],r,0,7);c.fill();
   c.fillStyle=`rgba(255,255,255,${al*.85})`;c.beginPath();c.arc(q[0]-r*.3,q[1]-r*.3,r*.38,0,7);c.fill();
  }));
 }
 let on=false,raf=0;
 function loop(ms){frame(ms);if(on)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',()=>{size();if(!on)frame(performance.now())});
 if(reduce){frame(4000);return}
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!on){on=true;raf=requestAnimationFrame(loop)}else if(!e.isIntersecting){on=false;cancelAnimationFrame(raf)}})).observe(eng);
 frame(0);
})();


/* V71 — shelf planks: one per row, placed under that row's lowest box edge */
(function(){
 const stage=document.querySelector('.top-open-stage'); if(!stage)return;
 const cards=[...stage.querySelectorAll('.object-project')]; if(!cards.length)return;
 let planks=[];
 function fit(){
  const sr=stage.getBoundingClientRect(), sx=stage.scrollLeft, rows=new Map();
  cards.forEach(c=>{const r=c.getBoundingClientRect(), key=Math.round(r.top);
   const faces=c.querySelectorAll('.box-tray > div'); if(!faces.length)return;
   const low=Math.max(...[...faces].map(e=>e.getBoundingClientRect().bottom));
   const row=rows.get(key)||{l:1e9,r:-1e9,y:0}; row.l=Math.min(row.l,r.left); row.r=Math.max(row.r,r.right); row.y=Math.max(row.y,low); rows.set(key,row)});
  planks.forEach(p=>p.remove()); planks=[];
  rows.forEach(row=>{const p=document.createElement('div'); p.className='shelf-plank'; p.setAttribute('aria-hidden','true');
   p.style.left=(row.l-sr.left+sx)+'px'; p.style.width=(row.r-row.l)+'px'; p.style.top=(row.y-sr.top-12)+'px';
   stage.prepend(p); planks.push(p)});
 }
 let t; addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,150)});
 addEventListener('load',fit); setTimeout(fit,600); setTimeout(fit,2500);
 if(document.fonts) document.fonts.ready.then(fit);
})();

/* V72 — hide the bar while scrolling down, bring it back on scroll up.
   Main nav follows the page; the case-study CLOSE bar follows the case-study's own scroll. */
(function(){
 function autoHide(bar,getY,target){
  if(!bar)return; let last=getY(), acc=0;
  target.addEventListener('scroll',()=>{
   const y=getY(), d=y-last; last=y;
   if(y<80||document.querySelector('.menu-overlay.open')){bar.classList.remove('nav-hidden');acc=0;return}
   acc=(Math.sign(d)===Math.sign(acc))?acc+d:d;
   if(acc>12)bar.classList.add('nav-hidden'); else if(acc<-8)bar.classList.remove('nav-hidden');
  },{passive:true});
  return ()=>{bar.classList.remove('nav-hidden');last=getY();acc=0};
 }
 autoHide(document.querySelector('.nav'),()=>window.scrollY,window);
 const modal=document.querySelector('#projectModal');
 if(modal){const reset=autoHide(modal.querySelector('.modal-close'),()=>modal.scrollTop,modal);
  new MutationObserver(()=>reset&&reset()).observe(modal,{attributes:true,attributeFilter:['class']});}
})();

/* V72 — keep the Work/Time bottles clear of "Portfolio." :
   beside the title when there's room, otherwise sized to fit the gap above the CTA */
(function(){
 const hero=document.querySelector('.hero-v26'), title=hero&&hero.querySelector('.hv-portfolio'),
       bot=hero&&hero.querySelector('.hv-cheers'), script=hero&&hero.querySelector('.hv-script');
 if(!hero||!title||!bot||!script)return;
 const P=['position','left','top','right','margin','width'];
 const clear=()=>P.forEach(p=>bot.style.removeProperty(p));
 function place(){
  clear(); if(innerWidth<=900)return;
  const hr=hero.getBoundingClientRect(), tr=title.getBoundingClientRect(), sr=script.getBoundingClientRect();
  const GAP=28, W=Math.min(130,Math.max(90,innerWidth*.08)), H=W*520/460;
  const room=hr.right-30-(tr.right+GAP);
  if(room>=W){ // beside the dot, vertically centred on the title's lower half
   bot.style.setProperty('position','absolute','important');
   const or=(bot.offsetParent||hero).getBoundingClientRect();
   const x=tr.right+GAP+Math.min(room-W,40)-or.left, y=tr.top+tr.height*.62-H/2;
   bot.style.setProperty('left',x+'px','important');
   bot.style.setProperty('top',(Math.max(y,tr.top)-or.top)+'px','important'); bot.style.setProperty('right','auto','important');
   bot.style.setProperty('margin','0','important'); bot.style.setProperty('width',W+'px','important');
  } else { // stays above the script line, shrunk to fit below the title
   const avail=sr.top-tr.bottom-18-GAP, w=Math.max(0,Math.min(124,avail*460/520));
   bot.style.setProperty('width',w+'px','important'); bot.style.opacity=w<50?'0':'';
  }
 }
 let t; addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(place,120)});
 addEventListener('load',place); setTimeout(place,700); setTimeout(place,2500);
 if(document.fonts)document.fonts.ready.then(place);
})();
