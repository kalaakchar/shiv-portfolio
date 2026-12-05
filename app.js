const chapters = [
  {number:'01',tag:'01 / IDENTITY & SCALE',period:'2+ Years Full-Stack SDLC • Noida, India',title:'Architecting Scale for 20,000+ Users',subtitle:'End-to-end engineering from system design to zero-downtime cloud deployment.',description:'Solutions-driven Full Stack Developer specializing in scalable web applications and RESTful APIs serving over 20,000 active users. Experienced across React, Node.js, AWS, Docker, and Firebase with full software development lifecycle ownership.',metrics:[['Active Users Served','20,000+'],['Full-Stack Experience','2 Years'],['Lifecycle Ownership','100% SDLC']],highlights:['RESTful API Architecture','AWS & Docker Deployment','Relational & NoSQL Mastery'],shapeLabel:'3D Global Network Sphere'},
  {number:'02',tag:'02 / W-CALLER & CRM ARCHITECTURE',period:'Dizi IT Solutions • 9-Month Senior Dev Volunteer',title:'W-Caller & Sales CRM Automation',subtitle:'Calling management, Android support & lead pipelines boosting efficiency by 40%.',description:'Built and maintained W-Caller—a calling management platform with lead management, Android support, authentication, and workflow automation—alongside an enterprise Sales CRM managing user access and employee workflows.',metrics:[['Operational Efficiency','+40%'],['W-Caller Senior Dev','9 Months'],['Platform Reach','Web + Android']],highlights:['Calling Management System (W-Caller)','Lead Routing & Android Call Sync','Role-Based Access & Workflow Automation'],shapeLabel:'3D Enterprise CRM Funnel'},
  {number:'03',tag:'03 / REAL ESTATE ECOSYSTEM',period:'PropTech CRM & Multi-Tenant LMS Platforms',title:'Property Operations & Real Estate LMS',subtitle:'Streamlining property deals (+20% gain) & multi-tenant real estate training.',description:'Enhanced and optimized a Real Estate Management System handling property listings, client inquiries, sales, rentals, and documentation (+20% efficiency), while building a multi-tenant Real Estate Learning Platform with RBAC, video delivery, subscriptions, and payments.',metrics:[['System & Ops Gain','+20%'],['Learning Architecture','Multi-Tenant'],['Deal & LMS Modules','End-to-End']],highlights:['Real Estate Management System','Multi-Tenant Real Estate Learning Platform','Video Delivery & Payment Integration'],shapeLabel:'3D Architectural Tower Grid'},
  {number:'04',tag:'04 / WORKFORCE & GEO-INTELLIGENCE',period:'Employee Tracking Software & Team Leadership',title:'Live Geo-Tracking & Team Leadership',subtitle:'Automated geo-attendance, real-time monitoring & cross-functional delivery.',description:'Developed Employee Tracking Software featuring live GPS location tracking, task assignment, geo-based automatic attendance, and real-time employee activity monitoring—while serving as Team Lead coordinating cross-functional engineering delivery.',metrics:[['Attendance Engine','Geo-Fenced'],['Tracking Telemetry','Real-Time'],['Leadership Role','Team Lead']],highlights:['Employee Tracking Software (Live GPS)','Geo-Based Automatic Attendance & Tasks','Cross-Functional Team Lead Delivery'],shapeLabel:'3D Geo-Radar Constellation'},
  {number:'05',tag:'05 / CLOUD & ZERO-DOWNTIME INFRA',period:'Production Reliability & Self-Healing Backend Systems',title:'Resilient AWS & Self-Healing Infrastructure',subtitle:'Automated failure detection, instant service recovery & high availability.',description:'Managed backend processes with automated failure detection, self-healing service restarts, and continuous performance monitoring across AWS, Docker, Nginx, PM2, and Linux/Ubuntu servers.',metrics:[['Process Recovery','Auto-Heal'],['AWS Services','6+ Core'],['Runtime Stack','Docker + PM2']],highlights:['AWS EC2, S3, CloudFront, RDS, Route 53 & IAM','Docker, Nginx Reverse Proxy & PM2','Automated Crash Recovery & Server Resilience'],shapeLabel:'3D Isometric Server Stack'},
  {number:'06',tag:'06 / CRAFT & FULL-STACK ARSENAL',period:'Vidvandya (2024–2025) & B.Tech (2020–2024)',title:'Pixel-Accurate UI & Full-Stack Mastery',subtitle:'React.js, React Native, GSAP, Node.js, Multi-Database & B.Tech Foundation.',description:'Crafted responsive, accessible, pixel-accurate interfaces with React.js, JavaScript, HTML5, CSS3, and GSAP at Vidvandya—backed by Node.js, Express.js, MySQL, MongoDB, Redis, SQLite, and a B.Tech degree.',metrics:[['Graduation','2020–2024'],['Database Engines','4 Systems'],['Frontend & Mobile','React + Native']],highlights:['Vidvandya Frontend Craft & Speed Optimization','React.js, React Native, GSAP, Node.js & Redis','B.Tech — Buddha Institute of Technology'],shapeLabel:'3D Atomic Tech Constellation'}
];

const projects = [
  {id:'calling-management-system',index:'01',title:'Calling Management System',subtitle:'W-Caller Sales & Telephony Platform',category:'Enterprise CRM',badge:'9 Months Senior Dev Volunteer',impactMetric:'+40% Operational Efficiency',description:'Built and maintained W-Caller, a calling management platform with lead management, Android support, authentication, and automation features for improved workflow efficiency.',architectureOverview:'Engineered an end-to-end calling and sales CRM platform combining web dashboards with Android call-sync integration, automated lead routing, role-based access control, and real-time call disposition pipelines.',features:['Centralized lead pipeline with automated follow-up triggers','Android device support and call log synchronization','Secure multi-role authentication and access governance','Workflow automation reducing manual dialing and reporting overhead'],techStack:['React.js','React Native / Android','Node.js','Express.js','REST API','MongoDB','Redis']},
  {id:'real-estate-management-system',index:'02',title:'Real Estate Management System',subtitle:'End-to-End Property & Deal Operations Suite',category:'PropTech & LMS',badge:'Team Lead & Core Architect',impactMetric:'+20% System & Ops Gain',description:'A property management platform to handle listings, client inquiries, sales, rentals, and documentation while maintaining customer and deal records.',architectureOverview:'Led delivery and optimization of a full-lifecycle PropTech platform managing listings, buyer and tenant inquiries, sales and rental workflows, digital documentation, and deal ledgers.',features:['Dynamic residential and commercial listings','Automated inquiry capture and deal stage tracking','Digital documentation vault and customer ledger','API and database optimization with a 20% efficiency boost'],techStack:['React.js','Node.js','Express.js','MySQL','REST API','AWS EC2 & S3','Docker']},
  {id:'employee-tracking-software',index:'03',title:'Employee Tracking Software',subtitle:'Live Geo-Attendance & Workforce Intelligence',category:'Workforce Ops',badge:'Real-Time Telemetry',impactMetric:'Live Geo-Sync & Monitoring',description:'Developed employee tracking with live location tracking, task assignment, geo-based attendance, and real-time activity monitoring.',architectureOverview:'Built a real-time field workforce platform using GPS geofencing for attendance, live route tracking, dynamic task dispatching, and supervisory analytics.',features:['Live GPS location tracking with low-latency updates','Geo-fenced automatic attendance marking','Real-time task assignment and status updates','Centralized manager console for accountability'],techStack:['React Native','React.js','Node.js','Express.js','Google APIs','MongoDB','PM2']},
  {id:'real-estate-learning-platform',index:'04',title:'Real Estate Learning Platform',subtitle:'Multi-Tenant Real Estate Training LMS',category:'PropTech & LMS',badge:'Multi-Tenant SaaS',impactMetric:'Scalable Multi-Tenant LMS',description:'Built a multi-tenant LMS for real estate training with role-based access, course management, video delivery, subscriptions, analytics, and payments.',architectureOverview:'Architected an LMS for brokerages and academies with isolated tenant workspaces, RBAC permissions, video streaming, subscriptions, analytics, and payment gateways.',features:['Tenant isolation and role-based access','Structured course and curriculum management','Subscription, invoicing, and payment integration','Completion analytics and certification tracking'],techStack:['React.js','Node.js','Express.js','MySQL','Redis','AWS CloudFront & S3','REST API']}
];

const skillGroups = [
  ['Frontend & Mobile',['React.js','React Native','JavaScript (ES6+)','HTML5','CSS3','Bootstrap','GSAP']],
  ['Backend & APIs',['Node.js','Express.js','RESTful APIs','Authentication & RBAC','Microservices']],
  ['Databases & Caching',['MySQL','MongoDB','Redis','SQLite']],
  ['Cloud, DevOps & Tools',['AWS EC2','AWS S3','AWS Route 53','AWS IAM','AWS CloudFront','AWS RDS','Docker','Nginx','PM2','Linux / Ubuntu','Hostinger VPS','cPanel','Git & GitHub','Google Cloud Console','Google APIs','Firebase']]
];

const story = document.getElementById('story');
let activeChapter = 0;
let storyProgress = 0;

function scrollToChapter(index) {
  const top = story.getBoundingClientRect().top + scrollY;
  const distance = story.offsetHeight - innerHeight;
  const progress = (index + .18) / chapters.length;
  scrollTo({top:top + distance*Math.min(.98,progress),behavior:'smooth'});
}

document.getElementById('enterStory').addEventListener('click',()=>scrollToChapter(0));
document.getElementById('enterChapter').addEventListener('click',()=>scrollToChapter(0));
document.getElementById('chapterPill').addEventListener('click',()=>scrollToChapter(activeChapter));
document.getElementById('storyNav').addEventListener('click',()=>scrollToChapter(0));
document.getElementById('backToTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const scrubber = document.getElementById('chapterScrubber');
chapters.forEach((chapter,index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.innerHTML=`<span>${chapter.tag.replace(/^\d+\s\/\s/,'')}</span><span>${chapter.number}</span>`;
  button.setAttribute('aria-label',`Jump to Chapter ${chapter.number}: ${chapter.title}`);
  button.addEventListener('click',()=>scrollToChapter(index));
  scrubber.appendChild(button);
});

function renderChapter(index) {
  activeChapter=index;
  const chapter=chapters[index];
  document.getElementById('chapterTag').textContent=chapter.tag;
  document.getElementById('chapterPeriod').textContent=chapter.period;
  document.getElementById('chapterTitle').textContent=chapter.title;
  document.getElementById('chapterSubtitle').textContent=chapter.subtitle;
  document.getElementById('chapterDescription').textContent=chapter.description;
  document.getElementById('shapeLabel').textContent=chapter.shapeLabel;
  document.getElementById('chapterMetrics').innerHTML=chapter.metrics.map(([label,value])=>`<div><b>${value}</b><span>${label}</span></div>`).join('');
  document.getElementById('chapterHighlights').innerHTML=chapter.highlights.map(item=>`<span>${item}</span>`).join('');
  document.getElementById('navChapter').textContent=`CH ${chapter.number}/06`;
  document.getElementById('navTopic').textContent=chapter.tag.replace(/^\d+\s\/\s/,'');
  document.getElementById('chapterCount').textContent=`Chapter ${chapter.number} of 06`;
  [...scrubber.children].forEach((button,i)=>button.classList.toggle('active',i===index));
  const card=document.getElementById('chapterCard');
  card.animate([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'ease-out'});
}

function updateScroll() {
  const rect=story.getBoundingClientRect();
  const distance=story.offsetHeight-innerHeight;
  const normalized=Math.max(0,Math.min(1,-rect.top/distance));
  storyProgress=normalized;
  const index=Math.min(chapters.length-1,Math.floor(normalized*chapters.length));
  if(index!==activeChapter) renderChapter(index);
  document.getElementById('storyProgress').style.width=`${normalized*100}%`;
  document.getElementById('storyProgressText').textContent=`Scroll Progress: ${Math.round(normalized*100)}%`;
  document.getElementById('navProgress').textContent=`${Math.round(normalized*100)}%`;
  document.getElementById('storyNav').classList.toggle('active',rect.top<=40&&rect.bottom>=innerHeight-40);
}
addEventListener('scroll',updateScroll,{passive:true});
addEventListener('resize',updateScroll,{passive:true});

const projectGrid=document.getElementById('projectGrid');
function renderProjects(category='All') {
  const filtered=category==='All'?projects:projects.filter(project=>project.category===category);
  projectGrid.innerHTML=filtered.map(project=>`
    <article class="project-card">
      <div><div class="project-card-head"><span class="project-index">PROJECT ${project.index} • ${project.category}</span><span class="impact-pill">${project.impactMetric}</span></div>
      <h3>${project.title}</h3><p class="project-subtitle">${project.subtitle} • ${project.badge}</p><p class="project-description">${project.description}</p>
      <ul class="project-features">${project.features.slice(0,3).map(feature=>`<li>${feature}</li>`).join('')}</ul></div>
      <div class="project-card-footer"><div class="tag-row">${project.techStack.map(tech=>`<span>${tech}</span>`).join('')}</div><button type="button" class="inspect-button" data-project="${project.id}"><span>Inspect Architecture &amp; Features</span><span>→</span></button></div>
    </article>`).join('');
}
renderProjects();
document.getElementById('projectFilters').addEventListener('click',event=>{
  const button=event.target.closest('button[data-category]');
  if(!button)return;
  [...event.currentTarget.querySelectorAll('button')].forEach(item=>item.classList.toggle('active',item===button));
  renderProjects(button.dataset.category);
});

const modal=document.getElementById('projectModal');
function openProject(id) {
  const project=projects.find(item=>item.id===id); if(!project)return;
  document.getElementById('modalKicker').textContent=`Project ${project.index} • ${project.category}`;
  document.getElementById('modalTitle').textContent=project.title;
  document.getElementById('modalSubtitle').textContent=`${project.subtitle} — ${project.badge}`;
  document.getElementById('modalArchitecture').textContent=project.architectureOverview;
  document.getElementById('modalFeatures').innerHTML=project.features.map(feature=>`<li>${feature}</li>`).join('');
  document.getElementById('modalTags').innerHTML=project.techStack.map(tech=>`<span>${tech}</span>`).join('');
  modal.hidden=false;document.body.style.overflow='hidden';
}
projectGrid.addEventListener('click',event=>{
  const button=event.target.closest('[data-project]');if(button)openProject(button.dataset.project);
});
document.getElementById('closeModal').addEventListener('click',()=>{modal.hidden=true;document.body.style.overflow='';});
modal.querySelector('.modal-backdrop').addEventListener('click',()=>{modal.hidden=true;document.body.style.overflow='';});
addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden){modal.hidden=true;document.body.style.overflow='';}});

const skillGrid=document.getElementById('skillGrid');
skillGrid.innerHTML=skillGroups.map(([title,skills])=>`<article class="panel"><h3>${title}</h3><div class="skill-tags">${skills.map(skill=>`<span>${skill}</span>`).join('')}</div></article>`).join('');

document.getElementById('copyEmail').addEventListener('click',async event=>{
  try{await navigator.clipboard.writeText('shi.mi.kush@gmail.com');event.currentTarget.textContent='Copied ✓';setTimeout(()=>event.currentTarget.textContent='Copy Email',2400);}catch{event.currentTarget.textContent='Email: shi.mi.kush@gmail.com';}
});
document.getElementById('contactForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const submitButton=form.querySelector('button[type="submit"]');
  const status=document.getElementById('formStatus');
  submitButton.disabled=true;
  submitButton.textContent='Sending...';
  status.textContent='';

  try{
    const formData=new FormData(form);
    const response=await fetch('https://formsubmit.co/ajax/shi.mi.kush@gmail.com',{
      method:'POST',
      headers:{Accept:'application/json'},
      body:formData
    });
    const result=await response.json();

    if(!response.ok){
      throw new Error(result.message || 'Unable to send message');
    }

    form.reset();
    status.textContent='Message sent successfully. Thank you!';
  }catch(error){
    status.textContent='Could not send the message. Please email shi.mi.kush@gmail.com directly.';
  }finally{
    submitButton.disabled=false;
    submitButton.textContent='Send Message →';
  }
});
document.getElementById('year').textContent=new Date().getFullYear();

const canvas=document.getElementById('particleCanvas');
const ctx=canvas.getContext('2d');
const count=1600;
const pointer={x:0,y:0,targetX:0,targetY:0,active:false};
const hash=seed=>{const x=Math.sin(seed*12.9898+78.233)*43758.5453;return x-Math.floor(x)};

function shapeTargets() {
  const shapes=[[],[],[],[],[],[]];
  for(let i=0;i<count;i++){
    const t=i/count,r1=hash(i+1),r2=hash(i+1009),r3=hash(i+2017);
    if(i<count*.8){const total=count*.8,phi=Math.acos(1-2*(i+.5)/total),theta=Math.PI*(1+Math.sqrt(5))*i,r=.88+(r1-.5)*.04;shapes[0].push({x:r*Math.sin(phi)*Math.cos(theta),y:r*Math.cos(phi),z:r*Math.sin(phi)*Math.sin(theta),accent:r2>.76});}
    else{const angle=((i-count*.8)/(count*.2))*Math.PI*2,r=1.2+(r1-.5)*.07;shapes[0].push({x:Math.cos(angle)*r,y:Math.sin(angle*2)*.1+(r2-.5)*.06,z:Math.sin(angle)*r,accent:true});}
    const tier=i%4,tierY=[.76,.26,-.26,-.76][tier],tierR=[1.06,.78,.52,.26][tier],angle=t*Math.PI*26+tier*.85;
    shapes[1].push(r1>.72?{x:Math.cos(Math.floor(r3*8)*Math.PI/4)*( .26+((r2*2-1)*.78+.78)/1.56*.8),y:(r2*2-1)*.78,z:Math.sin(Math.floor(r3*8)*Math.PI/4)*( .26+((r2*2-1)*.78+.78)/1.56*.8),accent:true}:{x:Math.cos(angle)*tierR+(r2-.5)*.06,y:tierY+(r3-.5)*.06,z:Math.sin(angle)*tierR+(r1-.5)*.06,accent:tier===3||r2>.84});
    const tower=i%5,tx=((i%25)-12)*.075,tz=(Math.floor(i/25)%5-2)*.13,ty=-.82+(tower*.38)+(r1-.5)*.08;
    shapes[2].push({x:tx+(r2-.5)*.05,y:ty,z:tz+(r3-.5)*.05,accent:i%7===0});
    const radarA=t*Math.PI*2*8,radarR=.25+(i%16)/16*1.05;
    shapes[3].push({x:Math.cos(radarA)*radarR,y:(r1-.5)*.12,z:Math.sin(radarA)*radarR,accent:i%11===0});
    const level=i%7,rx=(i%9-4)*.22,rz=(Math.floor(i/9)%7-3)*.13,ry=-.85+level*.25+(r1-.5)*.04;
    shapes[4].push({x:rx+(r2-.5)*.06,y:ry,z:rz+(r3-.5)*.06,accent:i%13===0});
    if(i<count*.7){const shell=i/count*.7,phi=Math.acos(1-2*(shell+.5)/.7),theta=Math.PI*(1+Math.sqrt(5))*i,r=.82+(r1-.5)*.08;shapes[5].push({x:r*Math.sin(phi)*Math.cos(theta),y:r*Math.cos(phi),z:r*Math.sin(phi)*Math.sin(theta),accent:r2>.78});}
    else{const orbit=i%3,angle=t*Math.PI*20,r=1.05+orbit*.16;shapes[5].push({x:Math.cos(angle)*r,y:(r1-.5)*.18,z:Math.sin(angle)*r,accent:true});}
  }
  return shapes;
}
const shapes=shapeTargets();
const particles=shapes[0].map((init,i)=>({x:init.x,y:init.y,z:init.z,vx:0,vy:0,vz:0,size:1.05+(i%5)*.34,phase:i*.17%(Math.PI*2)}));
let width=0,height=0,frame;

function resizeCanvas(){const dpr=Math.min(devicePixelRatio||1,2);width=canvas.parentElement.clientWidth;height=canvas.parentElement.clientHeight;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
resizeCanvas();addEventListener('resize',resizeCanvas);

let time=0;
function animate(){
  time+=.011;
  pointer.x+=(pointer.targetX-pointer.x)*.06;pointer.y+=(pointer.targetY-pointer.y)*.06;
  ctx.fillStyle='#050505';ctx.fillRect(0,0,width,height);
  const mobile=width<900,centerX=mobile?width*.5:width*.68,centerY=mobile?height*.32:height*.5,scale=Math.min(width,height)*(mobile?.25:.35);
  const aura=ctx.createRadialGradient(centerX,centerY,scale*.05,centerX,centerY,scale*1.5);aura.addColorStop(0,'rgba(99,102,241,.14)');aura.addColorStop(.55,'rgba(79,70,229,.04)');aura.addColorStop(1,'rgba(5,5,5,0)');ctx.fillStyle=aura;ctx.fillRect(0,0,width,height);
  const target=shapes[activeChapter]||shapes[0],rotY=time*.3+storyProgress*Math.PI*2.4+pointer.x*.45,rotX=Math.sin(time*.24)*.16+pointer.y*.35,cosY=Math.cos(rotY),sinY=Math.sin(rotY),cosX=Math.cos(rotX),sinX=Math.sin(rotX);
  const projected=[];
  for(let i=0;i<count;i++){
    const p=particles[i],goal=target[i],phase=p.phase;
    p.vx=(p.vx+(goal.x+Math.cos(time*1.3+phase)*.013-p.x)*.034)*.81;p.vy=(p.vy+(goal.y+Math.sin(time*1.15+phase)*.013-p.y)*.034)*.81;p.vz=(p.vz+(goal.z+Math.sin(time*1.25+phase)*.013-p.z)*.034)*.81;p.x+=p.vx;p.y+=p.vy;p.z+=p.vz;
    const x1=p.x*cosY-p.z*sinY,z1=p.x*sinY+p.z*cosY,y2=p.y*cosX-z1*sinX,z2=p.y*sinX+z1*cosX,perspective=2.85/(2.85+z2+1.12);
    let sx=centerX+x1*scale*perspective,sy=centerY+y2*scale*perspective;
    if(pointer.active){const cx=(pointer.targetX*.5+.5)*width,cy=(pointer.targetY*.5+.5)*height,dx=sx-cx,dy=sy-cy,d2=dx*dx+dy*dy,r=135;if(d2<r*r&&d2>.1){const d=Math.sqrt(d2),force=(1-d/r)*20;sx+=dx/d*force;sy+=dy/d*force;}}
    projected.push({x:sx,y:sy,z:z2,perspective,size:p.size,accent:goal.accent});
  }
  ctx.lineWidth=.6;
  for(let i=0;i<count;i+=7){const a=projected[i];if(!a.accent||a.z>.42)continue;for(let j=i+7;j<Math.min(i+49,count);j+=7){const b=projected[j];if(!b.accent)continue;const dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<4500){ctx.strokeStyle=`rgba(129,140,248,${((1-d2/4500)*.24).toFixed(3)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
  for(let i=0;i<count;i++){const pt=projected[i],alpha=Math.max(.14,Math.min(.95,(1.15-pt.z)*.58)),r=Math.max(.7,pt.size*pt.perspective*1.15);ctx.fillStyle=pt.accent?`rgba(129,140,248,${alpha.toFixed(3)})`:`rgba(244,244,245,${(alpha*.78).toFixed(3)})`;ctx.beginPath();ctx.arc(pt.x,pt.y,r,0,Math.PI*2);ctx.fill();}
  frame=requestAnimationFrame(animate);
}
animate();

addEventListener('mousemove',event=>{pointer.targetX=event.clientX/innerWidth*2-1;pointer.targetY=event.clientY/innerHeight*2-1;pointer.active=true;});
addEventListener('mouseleave',()=>{pointer.active=false;pointer.targetX=0;pointer.targetY=0;});
addEventListener('touchmove',event=>{const touch=event.touches[0];pointer.targetX=touch.clientX/innerWidth*2-1;pointer.targetY=touch.clientY/innerHeight*2-1;pointer.active=true},{passive:true});

renderChapter(0);
updateScroll();
