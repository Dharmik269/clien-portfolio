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
const modalWith=document.querySelector('#modalWith'), modalBody=document.querySelector('#modalBody'), modalStats=document.querySelector('#modalStats'), modalRole=document.querySelector('#modalRole');
function openProject(id){
 const p=projectData[id]; if(!p)return;
 modalNumber.textContent=id; modalTitle.textContent=p.title; modalCategory.textContent=p.tags; modalWith.textContent=p.withline; modalRole.textContent='Role — '+p.role;
 let h='<p class="modal-lead">'+p.lead+'</p>';
 p.sections.forEach(s=>{h+='<h4>'+s[0]+'</h4>'+s[1].map(t=>'<p>'+t+'</p>').join('')});
 modalBody.innerHTML=h;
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
 if(!preview.classList.contains('show'))return;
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
document.body.classList.add('intro-active');
const creativeIntro=document.querySelector('#creativeIntro');
const introEnter=document.querySelector('#introEnter');
const ideaObject=document.querySelector('#ideaObject');
let introOpened=false;
function openCreativeIntro(){
 if(introOpened)return;
 introOpened=true;
 creativeIntro.classList.add('blasting');
 if(typeof playIntroBlastSound === 'function') playIntroBlastSound();
 setTimeout(()=>{
   creativeIntro.classList.add('exit');
   document.body.classList.remove('intro-active');
   setTimeout(()=>creativeIntro.remove(),950);
 },1750);
}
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
