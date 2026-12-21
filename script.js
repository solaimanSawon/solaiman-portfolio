"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Data ---------- */
const SKILLS=[
 {icon:"▦",title:"Backend & ERP",items:[[".NET 10 / C#",92],["ASP.NET Core & Blazor",90],["SQL Server & Stored Procedures",88],["REST APIs & Auth",90]],chips:["MudBlazor","QR Login","Session Tracking","Localization","API Gateway"]},
 {icon:"◈",title:"Frontend",items:[["React",88],["JavaScript (ES6+)",90],["HTML / CSS",93],["Tailwind CSS",85]],chips:["Flutter","Responsive UI","Animations","Dark Themes"]},
 {icon:"⚡",title:"Full-Stack & Realtime",items:[["Node.js & Express",89],["PostgreSQL",86],["MongoDB",80],["Socket.IO",87]],chips:["JWT","Google OAuth","Transactions","Neon","Render"]},
 {icon:"🧠",title:"AI / ML",items:[["Python",88],["PyTorch / ConvNeXt",84],["TensorFlow / CNN",82],["Scikit-learn & NLP",83]],chips:["TF-IDF","OpenCV","Computer Vision"]},
 {icon:"🛠",title:"Tools & Platforms",items:[["Git & GitHub",92],["Render / Vercel",88],["Postman",86],["Linux",80]],chips:["VS Code","Visual Studio","SQL Server Mgmt"]},
 {icon:"🛡",title:"Security & Problem Solving",items:[["C++ (Competitive)",90],["Data Structures & Algorithms",89],["Burp Suite Basics",68],["Ghidra Basics",62]],chips:["IBM Cyber Security Course","Codeforces Specialist"]}
];
const PROJECTS=[
 {cat:"fullstack",badge:"E-COMMERCE · FEATURED",cls:"m-bazaar",url:"bazaarbd-o49i.onrender.com",headline:"Shop. Sell. Grow.",sub:"Multi-vendor marketplace",title:"BazaarBD — Multi-Vendor E-Commerce Marketplace",desc:"Complete marketplace with buyer, seller and admin panels: transactional checkout with stock control, coupons, 8% commission & seller payouts, verified-buyer reviews, audit log, flash sales, product compare, quick view, dark mode and Google login. Backed by 31 automated tests.",tags:["React","Node.js","Express","PostgreSQL (Neon)","JWT","Google OAuth"],live:"https://bazaarbd-o49i.onrender.com",code:"https://github.com/solaimanSawon/bazaarbd"},
 {cat:"dotnet",badge:".NET ERP · PRODUCTION",cls:"m-agro",url:"agro-pirthe · production",headline:"Smart Farm ERP",sub:"Livestock · Milk · Investors",title:"Agro_Pirthe — Livestock Farm ERP",desc:"Production ERP built at Pirthe Limited: animal, inventory, investor, milk collection/sales, health and task modules. .NET 10 + Blazor with SQL Server stored procedures via API gateway, QR-code login, session tracking, Bengali/English localization and a Flutter companion app.",tags:[".NET 10","Blazor","MudBlazor","SQL Server","Stored Procedures","Flutter"],note:"Production · Private"},
 {cat:"fullstack",badge:"EDTECH · LIVE",cls:"m-codepath",url:"codepath-udvr.onrender.com",headline:"Learn. Build. Launch.",sub:"Animated course platform",title:"CodePath — Animated Course Platform",desc:"Programming-course platform with typing hero, floating badges, scroll-reveal storytelling, animated counters, marquee, course cards, enrollment countdown, curriculum accordion, success stories and a working enrollment form.",tags:["HTML","CSS","JavaScript","Animations","Render"],live:"https://codepath-udvr.onrender.com",code:"https://github.com/solaimanSawon/codepath"},
 {cat:"realtime",badge:"REALTIME CHAT · LIVE",cls:"m-ochhena",url:"ochhena-adda.onrender.com",headline:"Talk to a stranger.",sub:"Anonymous · Safe · Instant",title:"Ochhena Adda — Anonymous 1-to-1 Chat",desc:"Anonymous one-to-one chat with interest-based matching, 18+ consent, smart re-matching cooldown, report & block, and Bengali/English/Banglish profanity plus phone/email/link filtering. Dark & light themes.",tags:["Node.js","Express","Socket.IO","Realtime"],live:"https://ochhena-adda.onrender.com",bubbles:true},
 {cat:"fullstack",badge:"VIRAL QUIZ · LIVE",cls:"m-bondhu",url:"bondhu-porikkha.onrender.com",headline:"How well do friends know you?",sub:"Share a link · Get scores",title:"Bondhu Porikkha — Friend Quiz Link App",desc:"Create a quiz from 30 questions, share one link, and friends answer to reveal scores, comments and best-friend rankings. Quiz data is encoded inside the URL itself — no database, links never break. Score-card download and WhatsApp/Facebook sharing included.",tags:["Node.js","Express","URL Encoding","Sharing"],live:"https://bondhu-porikkha.onrender.com"},
 {cat:"realtime",badge:"GAMES · IN DEVELOPMENT",cls:"m-gram",url:"grambangla games · coming soon",headline:"গ্রামের খেলা, এখন অনলাইনে",sub:"Satchara · Ludo · Carrom",title:"GramBangla Games — Traditional Bengali Games Online",desc:"Beloved Bengali games rebuilt for the web with online multiplayer rooms: Satchara, Pen Fight with deterministic seed-based physics, 16 Guti, Bagh-Chagol, Ludo and Carrom — with server-validated moves, reconnect, turn timers and quick chat.",tags:["Phaser","Socket.IO","Node.js","Deterministic Physics"],note:"In Development",board:true},
 {cat:"ai",badge:"AI RESEARCH",cls:"m-fly",url:"deep-fly39 · research",headline:"97.53% Accuracy",sub:"Butterfly species AI",title:"Deep-Fly39 — Butterfly Species Identification",desc:"Final-year research identifying Bangladeshi butterfly species with a ConvNeXt deep-learning model, reaching 97.53% test accuracy. Paper in preparation.",tags:["Python","ConvNeXt","PyTorch","Computer Vision"],note:"Research · Paper in Preparation",wing:"🦋"},
 {cat:"ai",badge:"NLP · ML",cls:"m-fake",url:"github.com/solaimanSawon",headline:"Real or Fake?",sub:"NLP news classifier",title:"Fake News Detection",desc:"Machine-learning pipeline that classifies news articles as real or fake using TF-IDF features and classical NLP models, with evaluation and error analysis.",tags:["Python","Scikit-learn","NLP","TF-IDF"],note:"ML Project"},
 {cat:"ai",badge:"COMPUTER VISION",cls:"m-potato",url:"github.com/solaimanSawon",headline:"Healthy Leaf?",sub:"Disease detection CNN",title:"Potato Leaf Disease Detection",desc:"CNN image classifier distinguishing Early Blight, Late Blight and Healthy potato leaves to support early crop intervention.",tags:["TensorFlow","CNN","OpenCV","Python"],note:"ML Project"}
];

/* ---------- Render skills ---------- */
$("#skillsGrid").innerHTML=SKILLS.map(g=>`
 <article class="skill-group reveal"><h3><i aria-hidden="true">${g.icon}</i>${g.title}</h3>
 ${g.items.map(([n,v])=>`<div class="skill"><div class="skill-row"><span>${n}</span><b>${v}%</b></div><div class="bar" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-label="${n} proficiency"><i data-w="${v}"></i></div></div>`).join("")}
 <div class="skill-chips">${g.chips.map(c=>`<span>${c}</span>`).join("")}</div></article>`).join("");

/* ---------- Render projects ---------- */
function mockArt(p){
 if(p.bubbles)return `<div class="mock-bubbles" aria-hidden="true"><i></i><i></i></div>`;
 if(p.board)return `<div class="mock-board" aria-hidden="true"></div>`;
 if(p.wing)return `<div class="mock-wing" aria-hidden="true">${p.wing}</div>`;
 return `<div class="mock-cards" aria-hidden="true"><i></i><i></i></div>`;
}
$("#projectsGrid").innerHTML=PROJECTS.map(p=>`
 <article class="project reveal" data-cat="${p.cat}">
  <div class="mock ${p.cls}">
    <div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">🔒 ${p.url}</span></div>
    <span class="mock-cat">${p.badge}</span>
    <div class="mock-scene"><h4>${p.headline}</h4><p>${p.sub}</p><span class="mock-cta">${p.live?"Visit Live →":p.code?"View Code →":"Explore"}</span>${mockArt(p)}</div>
  </div>
  <div class="project-body"><h3>${p.title}</h3><p>${p.desc}</p>
   <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div>
   <div class="project-links">
     ${p.live?`<a class="p-btn p-live" href="${p.live}" target="_blank" rel="noopener">● Live Demo ↗</a>`:""}
     ${p.code?`<a class="p-btn p-code" href="${p.code}" target="_blank" rel="noopener">&lt;/&gt; Code ↗</a>`:""}
     ${p.note?`<span class="p-note">${p.note}</span>`:""}
   </div>
  </div>
 </article>`).join("");

/* ---------- Marquee ---------- */
const words=[".NET 10","Blazor","C#","React","Node.js","PostgreSQL","SQL Server","Socket.IO","Flutter","Python","PyTorch","TypeScript","Tailwind CSS","MongoDB","REST APIs"];
const seq=words.map(w=>`<span>${w} <b>✦</b></span>`).join("");
$("#marqueeTrack").innerHTML=seq+seq;

/* ---------- Typing rotator ---------- */
const roles=["Software Engineer",".NET & Blazor Developer","Full-Stack Developer","Realtime App Builder","AI / ML Enthusiast","Competitive Programmer"];
const typedEl=$("#typed");let ri=0,ci=0,del=false;
function type(){
 const word=roles[ri];
 typedEl.textContent=word.slice(0,ci);
 if(reduced){typedEl.textContent=roles[0];return;}
 if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1700);}}
 else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}}
 setTimeout(type,del?38:78);
}
type();

/* ---------- Theme ---------- */
const savedTheme=localStorage.getItem("sm-theme");
if(savedTheme)document.documentElement.dataset.theme=savedTheme;
$("#themeBtn").addEventListener("click",()=>{
 const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
 document.documentElement.dataset.theme=next;localStorage.setItem("sm-theme",next);
});

/* ---------- Mobile menu ---------- */
const menuBtn=$("#menuBtn"),navLinks=$("#navLinks");
menuBtn.addEventListener("click",()=>{
 const open=navLinks.classList.toggle("open");
 menuBtn.setAttribute("aria-expanded",open);menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
});
$$("#navLinks a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}));

/* ---------- Scroll spy + back to top ---------- */
const spyLinks=$$("[data-spy]");
const spy=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting)spyLinks.forEach(a=>a.classList.toggle("active",a.dataset.spy===e.target.id));
}),{rootMargin:"-40% 0px -55% 0px"});
["about","skills","experience","projects","education","contact"].forEach(id=>{const el=document.getElementById(id);if(el)spy.observe(el);});
const toTop=$("#toTop");
addEventListener("scroll",()=>toTop.classList.toggle("show",scrollY>650),{passive:true});
toTop.addEventListener("click",()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"}));

/* ---------- Reveal + bars + counters ---------- */
function animateCounter(el){
 const target=parseFloat(el.dataset.target),dec=parseInt(el.dataset.decimals||"0",10),dur=1700,t0=performance.now();
 if(reduced){el.textContent=target.toFixed(dec);return;}
 (function tick(t){const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
  el.textContent=(target*e).toFixed(dec);if(p<1)requestAnimationFrame(tick);})(t0);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.add("visible");
 $$(".bar i",e.target).forEach(b=>b.style.width=b.dataset.w+"%");
 $$(".counter",e.target).forEach(animateCounter);
 io.unobserve(e.target);
}),{threshold:.14});
$$(".reveal").forEach(el=>io.observe(el));

/* ---------- Project filters ---------- */
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 $$(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false");});
 btn.classList.add("active");btn.setAttribute("aria-selected","true");
 const f=btn.dataset.filter;let shown=0;
 $$(".project").forEach(card=>{
  const show=f==="all"||card.dataset.cat===f;
  card.classList.toggle("hide",!show);
  if(show){shown++;card.classList.add("visible","pop");setTimeout(()=>card.classList.remove("pop"),500);}
 });
 $("#emptyNote").hidden=shown>0;
}));

/* ---------- Contact form (mailto) ---------- */
$("#contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 const d=new FormData(e.target);
 const subject=encodeURIComponent(d.get("subject")||`Portfolio message from ${d.get("name")}`);
 const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);
 location.href=`mailto:solaimansawon777@gmail.com?subject=${subject}&body=${body}`;
});

/* ---------- Particles ---------- */
(function(){
 if(reduced)return;
 const cv=$("#particles"),ctx=cv.getContext("2d");let W,H,pts=[];
 function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;
  const n=Math.min(85,Math.floor(W*H/22000));
  pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.5,vx:(Math.random()-.5)*.32,vy:(Math.random()-.5)*.32}));
 }
 resize();addEventListener("resize",resize);
 (function draw(){
  ctx.clearRect(0,0,W,H);
  for(const p of pts){
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="rgba(45,212,191,.55)";ctx.fill();
  }
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
   const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
   if(d<12500){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
    ctx.strokeStyle=`rgba(45,212,191,${.13*(1-d/12500)})`;ctx.stroke();}
  }
  requestAnimationFrame(draw);
 })();
})();

$("#year").textContent=new Date().getFullYear();
