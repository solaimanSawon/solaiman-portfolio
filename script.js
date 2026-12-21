"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Data ---------- */
/* Skill tiles: [name, deviconSlug|null, simpleIconSlug|null, monogram|null] */
const DI=n=>`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-original.svg`;
const SI=n=>`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${n}.svg`;
const MONO_ICONS=new Set(["express","socketio","github","vercel","render","jsonwebtokens","codeforces","codechef"]);
const SKILL_CATS=[
 {id:"backend",label:"Backend & ERP",tiles:[
  [".NET 10","dotnetcore"],["C#","csharp"],["ASP.NET Core","dotnetcore"],["Blazor","blazor"],
  ["SQL Server","microsoftsqlserver"],["Stored Procedures",null,null,"SP"],["REST APIs",null,null,"API"],
  ["MudBlazor",null,null,"Mu"],["QR Login",null,null,"QR"],["API Gateway",null,null,"GW"]]},
 {id:"frontend",label:"Frontend",tiles:[
  ["React","react"],["JavaScript","javascript"],["HTML5","html5"],["CSS3","css3"],
  ["Tailwind CSS","tailwindcss"],["Flutter","flutter"],["Responsive UI",null,null,"UI"],["Animations",null,null,"✦"]]},
 {id:"fullstack",label:"Full-Stack & Realtime",tiles:[
  ["Node.js","nodejs"],["Express","express"],["PostgreSQL","postgresql"],["MongoDB","mongodb"],
  ["Socket.IO","socketio"],["JWT",null,"jsonwebtokens"],["Google OAuth","google"],["Neon DB",null,null,"Ne"]]},
 {id:"ai",label:"AI / ML",tiles:[
  ["Python","python"],["PyTorch","pytorch"],["TensorFlow","tensorflow"],["scikit-learn","scikitlearn"],
  ["OpenCV","opencv"],["NumPy","numpy"],["Pandas","pandas"],["NLP",null,null,"NLP"],["ConvNeXt",null,null,"Cx"]]},
 {id:"tools",label:"Tools & Platforms",tiles:[
  ["Git","git"],["GitHub","github"],["Vercel","vercel"],["Render",null,"render"],
  ["Postman","postman"],["Linux","linux"],["VS Code","vscode"],["Visual Studio","visualstudio"]]},
 {id:"security",label:"Security & Problem Solving",tiles:[
  ["C++","cplusplus"],["DSA",null,null,"{}"],["Codeforces",null,"codeforces"],["LeetCode",null,"leetcode"],
  ["CodeChef",null,"codechef"],["Burp Suite",null,null,"Bu"],["Ghidra",null,null,"Gh"]]}
];
function skillIcon([name,di,si,mono]){
 const url=di?DI(di):(si?SI(si):null);
 if(!url)return `<span class="tile-mono" aria-hidden="true">${mono||name.slice(0,2)}</span>`;
 const monoCls=MONO_ICONS.has(di||si)?" mono":"";
 return `<img class="tile-icon${monoCls}" src="${url}" alt="${name} logo" loading="lazy" width="44" height="44" onerror="this.outerHTML='<span class=&quot;tile-mono&quot; aria-hidden=&quot;true&quot;>${name.replace(/[^A-Za-z0-9+#. ]/g,"").slice(0,2)}</span>'">`;
}
const PROJECTS=[
 {cat:"fullstack",badge:"MARKETPLACE · LIVE",cls:"m-bazaar",img:"https://api.microlink.io?url=https%3A%2F%2Fsoftstack-eight.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"softstack-eight.vercel.app",headline:"Business software, ready to subscribe.",sub:"Catalog · Plans · Seller Center",title:"SoftStack — Software Marketplace",desc:"AWS Marketplace-style software store for Bangladeshi businesses: 12 products with live demos, category filters, monthly/yearly pricing plans, subscribe flow with invoices, seller center with product submission, admin approval and 15% commission accounting. Demo: buyer@softstack.app / Demo@123",tags:["React","Node.js","Express","JWT","Marketplace"],live:"https://softstack-eight.vercel.app",code:"https://github.com/solaimanSawon/softstack"},
 {cat:"erp",badge:"ERP · LIVE",cls:"m-sutaerp",img:"https://api.microlink.io?url=https%3A%2F%2Fsutaerp.vercel.app%2F%3Fdemo%3D1&screenshot=true&meta=false&embed=screenshot.url&waitForTimeout=4000",url:"sutaerp.vercel.app",headline:"Garment Factory ERP",sub:"HR · Payroll · Production · Export",title:"SutaERP — Garment Factory ERP",desc:"Complete RMG factory ERP: HR & attendance with overtime, one-click payroll with printable payslips, merchandising orders with stage timeline, line-wise production & SMV efficiency, fabric inventory, export shipment, compliance checklist, approvals and audit log.",tags:["Node.js","Express","Chart.js","REST API","Vercel"],live:"https://sutaerp.vercel.app",code:"https://github.com/solaimanSawon/sutaerp",demo:"Demo login — admin@sutaerp.app / Admin@123"},
 {cat:"fullstack",badge:"HEALTH · LIVE",cls:"m-agro",img:"assets/medsheba.jpg",url:"medsheba.vercel.app",headline:"Find medicine information, simply.",sub:"339+ medicines · Symptom Guide · Report Checker",title:"MedSheba — Bangladesh Medicine Guide",desc:"Bilingual (Bangla/English) medicine platform for Bangladesh on PostgreSQL: 339+ curated medicines with full monographs, alternate-brand price comparison, symptom guide with follow-up questions, lab report checker with image/PDF upload, hospital finder, interaction checker, pharma jobs and health articles.",tags:["Node.js","Express","PostgreSQL (Neon)","OCR","Vercel"],live:"https://medsheba.vercel.app",code:"https://github.com/solaimanSawon/medsheba",demo:"Demo admin — admin@medsheba.app / Admin@123"},
 {cat:"fullstack",badge:"VIDEO PLATFORM · LIVE",cls:"m-ochhena",img:"https://api.microlink.io?url=https%3A%2F%2Fstreambd-mu.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"streambd-mu.vercel.app",headline:"Watch. Learn. Enjoy.",sub:"Channels · Trending · Comments",title:"StreamBD — Video Streaming Platform",desc:"YouTube-style streaming platform with 20 videos across 6 Bengali channels: real HTML5 player, like/dislike, subscribe with live counts, comments, trending ranking, search, watch history, channel pages and video upload. Demo login: demo@streambd.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://streambd-mu.vercel.app",code:"https://github.com/solaimanSawon/streambd"},
 {cat:"fullstack",badge:"FOOD DELIVERY · LIVE",cls:"m-bazaar",img:"https://api.microlink.io?url=https%3A%2F%2Ffoodfleet-two.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"foodfleet-two.vercel.app",headline:"Hot food, tracked live.",sub:"Restaurants · Cart · Rider tracking",title:"FoodFleet — Food Delivery with Live Tracking",desc:"Foodpanda-style delivery app: 8 restaurants with menus, single-restaurant cart, promo codes, checkout and an animated map where the rider moves to your door through live order stages with ETA countdown, plus an admin panel. Demo login: demo@foodfleet.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://foodfleet-two.vercel.app",code:"https://github.com/solaimanSawon/foodfleet"},
 {cat:"realtime",badge:"REALTIME BOARD · LIVE",cls:"m-gram",img:"https://api.microlink.io?url=https%3A%2F%2Fcollabboard-1o0e.onrender.com&screenshot=true&meta=false&embed=screenshot.url",url:"collabboard-1o0e.onrender.com",headline:"Draw together, live.",sub:"Rooms · Cursors · Sticky notes",title:"CollabBoard — Real-time Collaborative Whiteboard",desc:"Figma-style whiteboard: create a room, share the code, and draw together with live cursors and presence, pen/shapes/text tools, draggable sticky notes, side chat with typing indicator, undo and PNG export — all synced over Socket.IO.",tags:["React","Socket.IO","Node.js","Canvas"],live:"https://collabboard-1o0e.onrender.com",code:"https://github.com/solaimanSawon/collabboard"},
 {cat:"fullstack",badge:"EDTECH · LIVE",cls:"m-codepath",img:"assets/codepath.jpg",url:"codepath-zeta-five.vercel.app",headline:"Learn. Build. Launch.",sub:"Course platform · Certificates",title:"CodePath — Full Learning Platform",desc:"Complete course platform: animated landing, JWT auth, course catalog with modules and lessons, lesson player with progress tracking, per-course quizzes, My Learning dashboard and printable certificates with verify codes. Demo login: student@codepath.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://codepath-zeta-five.vercel.app",code:"https://github.com/solaimanSawon/codepath"},
 {cat:"fullstack",badge:"TASK MANAGER · LIVE",cls:"m-codepath",img:"https://api.microlink.io?url=https%3A%2F%2Fdevboard-indol-rho.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"devboard-indol-rho.vercel.app",headline:"Plan. Drag. Done.",sub:"Boards · Cards · Checklists",title:"DevBoard — Kanban Task Manager",desc:"Trello-style task manager: multiple boards and lists, drag-and-drop cards with checklists, labels, due dates with overdue highlighting, assignees, search, filters and progress stats. Demo login: demo@devboard.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://devboard-indol-rho.vercel.app",code:"https://github.com/solaimanSawon/devboard"},
 {cat:"fullstack",badge:"HEALTHCARE · LIVE",cls:"m-agro",img:"https://api.microlink.io?url=https%3A%2F%2Fcliniccare-two.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"cliniccare-two.vercel.app",headline:"Book a doctor, skip the queue.",sub:"Slots · Serials · Admin",title:"ClinicCare — Doctor Appointment System",desc:"Appointment system with 8 doctors: specialty search, 14-day slot booking with server-side double-booking prevention, serial numbers, visit history and an admin panel for schedules and stats. Demo login: patient@cliniccare.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://cliniccare-two.vercel.app",code:"https://github.com/solaimanSawon/cliniccare"},
 {cat:"fullstack",badge:"FINANCE · LIVE",cls:"m-bondhu",img:"https://api.microlink.io?url=https%3A%2F%2Fkhoroch-sooty.vercel.app&screenshot=true&meta=false&embed=screenshot.url",url:"khoroch-sooty.vercel.app",headline:"Know where ৳ goes.",sub:"Charts · Budgets · CSV",title:"Khoroch — Expense Tracker",desc:"Personal finance tracker in taka (৳): income/expense transactions, categories, monthly budgets with alerts, 6-month bar chart, category donut, savings rate, monthly report and CSV export. Demo login: demo@khoroch.app / Demo@123.",tags:["React","Node.js","Express","JWT","Vercel"],live:"https://khoroch-sooty.vercel.app",code:"https://github.com/solaimanSawon/khoroch"},
 {cat:"erp",badge:".NET ERP · PRODUCTION",cls:"m-agro",url:"agro-pirthe · production",headline:"Smart Farm ERP",sub:"Livestock · Milk · Investors",title:"Agro_Pirthe — Livestock Farm ERP",desc:"Production ERP built at Pirthe Limited: animal, inventory, investor, milk collection/sales, health and task modules. .NET 10 + Blazor with SQL Server stored procedures via API gateway, QR-code login, session tracking, Bengali/English localization and a Flutter companion app.",tags:[".NET 10","Blazor","MudBlazor","SQL Server","Stored Procedures","Flutter"],note:"Production · Private"},
 {cat:"erp",badge:"ERP · LIVE",cls:"m-bazarerp",img:"https://api.microlink.io?url=https%3A%2F%2Fbazarerp.vercel.app%2F%3Fdemo%3D1&screenshot=true&meta=false&embed=screenshot.url&waitForTimeout=4000",url:"bazarerp.vercel.app",headline:"Trading & Distribution ERP",sub:"Inventory · Sales · Accounts",title:"BazarERP — SME Trading & Distribution ERP",desc:"Multi-branch ERP for trading businesses: products & branch-wise inventory with transfers, purchase orders & GRN, sales invoices with VAT and printable bills, customer/supplier ledgers & due, accounts with profit & loss, HR-lite, discount/PO approvals, audit log and reports.",tags:["Node.js","Express","Chart.js","REST API","Vercel"],live:"https://bazarerp.vercel.app",code:"https://github.com/solaimanSawon/bazarerp",demo:"Demo login — admin@bazarerp.app / Admin@123"},
 {cat:"erp",badge:"ERP · LIVE",cls:"m-shebaerp",img:"https://api.microlink.io?url=https%3A%2F%2Fshebaerp.vercel.app%2F%3Fdemo%3D1&screenshot=true&meta=false&embed=screenshot.url&waitForTimeout=4000",url:"shebaerp.vercel.app",headline:"Hospital & Pharmacy ERP",sub:"Patients · Billing · Pharmacy",title:"ShebaERP — Hospital & Pharmacy ERP",desc:"Hospital ERP with patient registration, doctor appointments & queue, ward/bed admissions, billing with discount approvals, pharmacy stock with batch & expiry alerts, lab orders & reports, HR/attendance, accounts with doctor commission, approvals, audit log and printable reports.",tags:["Node.js","Express","Chart.js","REST API","Vercel"],live:"https://shebaerp.vercel.app",code:"https://github.com/solaimanSawon/shebaerp",demo:"Demo login — admin@shebaerp.app / Admin@123"},
 {cat:"fullstack",badge:"E-COMMERCE · FEATURED",cls:"m-bazaar",img:"assets/bazaarbd.jpg",url:"bazaarbd-o49i.onrender.com",headline:"Shop. Sell. Grow.",sub:"Multi-vendor marketplace",title:"BazaarBD — Multi-Vendor E-Commerce Marketplace",desc:"Complete marketplace with buyer, seller and admin panels: transactional checkout with stock control, coupons, 8% commission & seller payouts, verified-buyer reviews, audit log, flash sales, product compare, quick view, dark mode and Google login. Backed by 31 automated tests.",tags:["React","Node.js","Express","PostgreSQL (Neon)","JWT","Google OAuth"],live:"https://bazaarbd-o49i.onrender.com",code:"https://github.com/solaimanSawon/bazaarbd"},
 {cat:"realtime",badge:"REALTIME CHAT · LIVE",cls:"m-ochhena",img:"assets/ochhena-adda.jpg",url:"ochhena-adda.onrender.com",headline:"Talk to a stranger.",sub:"Anonymous · Safe · Instant",title:"Ochhena Adda — Anonymous 1-to-1 Chat",desc:"Anonymous one-to-one chat with interest-based matching, 18+ consent, smart re-matching cooldown, report & block, and Bengali/English/Banglish profanity plus phone/email/link filtering. Dark & light themes.",tags:["Node.js","Express","Socket.IO","Realtime"],live:"https://ochhena-adda.onrender.com",bubbles:true},
 {cat:"fullstack",badge:"VIRAL QUIZ · LIVE",cls:"m-bondhu",img:"assets/bondhu-porikkha.jpg",url:"bondhu-porikkha.vercel.app",headline:"How well do friends know you?",sub:"Share a link · Get scores",title:"Bondhu Porikkha — Friend Quiz Link App",desc:"Create a quiz from 30 questions, share one link, and friends answer to reveal scores, comments and best-friend rankings. Quiz data is encoded inside the URL itself — no database, links never break. Score-card download and WhatsApp/Facebook sharing included.",tags:["Node.js","Express","URL Encoding","Sharing"],live:"https://bondhu-porikkha.vercel.app"},
 {cat:"realtime",badge:"GAMES · IN DEVELOPMENT",cls:"m-gram",url:"grambangla games · coming soon",headline:"গ্রামের খেলা, এখন অনলাইনে",sub:"Satchara · Ludo · Carrom",title:"GramBangla Games — Traditional Bengali Games Online",desc:"Beloved Bengali games rebuilt for the web with online multiplayer rooms: Satchara, Pen Fight with deterministic seed-based physics, 16 Guti, Bagh-Chagol, Ludo and Carrom — with server-validated moves, reconnect, turn timers and quick chat.",tags:["Phaser","Socket.IO","Node.js","Deterministic Physics"],note:"In Development",board:true},
 {cat:"ai",badge:"AI RESEARCH",cls:"m-fly",url:"deep-fly39 · research",headline:"97.53% Accuracy",sub:"Butterfly species AI",title:"Deep-Fly39 — Butterfly Species Identification",desc:"Final-year research identifying Bangladeshi butterfly species with a ConvNeXt deep-learning model, reaching 97.53% test accuracy. Paper in preparation.",tags:["Python","ConvNeXt","PyTorch","Computer Vision"],note:"Research · Paper in Preparation",wing:"🦋"},
 {cat:"ai",badge:"NLP · ML",cls:"m-fake",url:"github.com/solaimanSawon",headline:"Real or Fake?",sub:"NLP news classifier",title:"Fake News Detection",desc:"Machine-learning pipeline that classifies news articles as real or fake using TF-IDF features and classical NLP models, with evaluation and error analysis.",tags:["Python","Scikit-learn","NLP","TF-IDF"],note:"ML Project"},
 {cat:"ai",badge:"COMPUTER VISION",cls:"m-potato",url:"github.com/solaimanSawon",headline:"Healthy Leaf?",sub:"Disease detection CNN",title:"Potato Leaf Disease Detection",desc:"CNN image classifier distinguishing Early Blight, Late Blight and Healthy potato leaves to support early crop intervention.",tags:["TensorFlow","CNN","OpenCV","Python"],note:"ML Project"}
];

/* ---------- Render skills: filter pills with counts + large icon tiles ---------- */
const allTiles=SKILL_CATS.flatMap(c=>c.tiles.map(t=>({cat:c.id,tile:t})));
$("#skillFilters").innerHTML=
 `<button class="filter" data-sfilter="all" role="tab" aria-selected="false">All <b>${allTiles.length}</b></button>`+
 SKILL_CATS.map(c=>`<button class="filter${c.id==="backend"?" active":""}" data-sfilter="${c.id}" role="tab" aria-selected="${c.id==="backend"}">${c.label} <b>${c.tiles.length}</b></button>`).join("");
$("#skillsGrid").innerHTML=allTiles.map(({cat,tile},i)=>`
 <div class="skill-tile reveal" data-cat="${cat}" style="--tint:${i%6}">${skillIcon(tile)}<span>${tile[0]}</span></div>`).join("");
const skillRowLimit=()=>innerWidth>1080?6:(innerWidth>760?4:3);
let skillFilter="backend",skillsExpanded=false;
const moreBtn=document.createElement("button");
moreBtn.className="skills-more";moreBtn.type="button";moreBtn.setAttribute("aria-expanded","false");
$("#skillsGrid").after(moreBtn);
function applySkillFilter(){
 let shown=0;
 $$(".skill-tile").forEach(tile=>{
  const match=skillFilter==="all"||tile.dataset.cat===skillFilter;
  const show=match&&(skillFilter!=="all"||skillsExpanded||shown<skillRowLimit());
  if(match)shown++;
  tile.classList.toggle("hide",!show);
  if(show)tile.classList.add("visible");
 });
 const needMore=skillFilter==="all"&&allTiles.length>skillRowLimit();
 moreBtn.style.display=needMore?"":"none";
 if(needMore){moreBtn.textContent=skillsExpanded?"Show less":`Show all ${allTiles.length} skills`;moreBtn.setAttribute("aria-expanded",skillsExpanded);}
}
moreBtn.addEventListener("click",()=>{
 skillsExpanded=!skillsExpanded;
 applySkillFilter();
 if(!skillsExpanded)$("#skills").scrollIntoView({behavior:reduced?"auto":"smooth"});
});
$$("[data-sfilter]").forEach(btn=>btn.addEventListener("click",()=>{
 $$("[data-sfilter]").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false");});
 btn.classList.add("active");btn.setAttribute("aria-selected","true");
 skillFilter=btn.dataset.sfilter;skillsExpanded=false;
 applySkillFilter();
 $$(".skill-tile:not(.hide)").forEach(tile=>{tile.classList.add("pop");setTimeout(()=>tile.classList.remove("pop"),450);});
}));
applySkillFilter();
addEventListener("resize",()=>{if(skillFilter==="all"&&!skillsExpanded)applySkillFilter();});

/* ---------- Icon chips in Experience cards (data-icons="Name|slug,...") ---------- */
$$(".icon-chips").forEach(el=>{
 el.innerHTML=el.dataset.icons.split(",").map(pair=>{
  const [name,slug]=pair.split("|");
  const monoCls=MONO_ICONS.has(slug)?" mono":"";
  return `<span class="icon-chip"><img class="${monoCls.trim()}" src="${DI(slug)}" alt="" loading="lazy" width="18" height="18" onerror="this.remove()">${name}</span>`;
 }).join("");
});

/* ---------- Render projects ---------- */
function mockArt(p){
 if(p.bubbles)return `<div class="mock-bubbles" aria-hidden="true"><i></i><i></i></div>`;
 if(p.board)return `<div class="mock-board" aria-hidden="true"></div>`;
 if(p.wing)return `<div class="mock-wing" aria-hidden="true">${p.wing}</div>`;
 return `<div class="mock-cards" aria-hidden="true"><i></i><i></i></div>`;
}

const TAG_ICONS={"React":"react","Node.js":"nodejs","Express":"express","PostgreSQL (Neon)":"postgresql",".NET 10":"dotnetcore","Blazor":"blazor","SQL Server":"microsoftsqlserver","Flutter":"flutter","HTML":"html5","CSS":"css3","JavaScript":"javascript","Socket.IO":"socketio","Python":"python","PyTorch":"pytorch","TensorFlow":"tensorflow","Scikit-learn":"scikitlearn","OpenCV":"opencv","Render":null,"Chart.js":"chartjs","Vercel":"vercel"};
function tagChip(t){
 const slug=TAG_ICONS[t];
 if(slug===undefined)return `<span>${t}</span>`;
 if(slug==="vercel")return `<span><img class="mono" src="${SI("vercel")}" alt="" loading="lazy" width="16" height="16" onerror="this.remove()">${t}</span>`;
 if(slug===null)return `<span><img class="mono" src="${SI("render")}" alt="" loading="lazy" width="16" height="16" onerror="this.remove()">${t}</span>`;
 const monoCls=MONO_ICONS.has(slug)?" mono":"";
 return `<span><img class="${monoCls.trim()}" src="${DI(slug)}" alt="" loading="lazy" width="16" height="16" onerror="this.remove()">${t}</span>`;
}
$("#projectsGrid").innerHTML=PROJECTS.map(p=>`
 <article class="project reveal" data-cat="${p.cat}">
  ${p.img?`<a class="project-media" href="${p.live}" target="_blank" rel="noopener" aria-label="Open live site: ${p.title}">
    <img src="${p.img}" alt="Screenshot of ${p.title}" loading="lazy" width="1200" height="750" onerror="this.remove();this.parentElement.classList.add('img-fallback')">
    <span class="mock-fallback ${p.cls}" aria-hidden="true"><strong>${p.headline}</strong><small>${p.sub}</small></span>
    <span class="mock-cat">${p.badge}</span><span class="media-open">Open Live ↗</span>
  </a>`:`<div class="mock ${p.cls}">
    <div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">${p.url}</span></div>
    <span class="mock-cat">${p.badge}</span>
    <div class="mock-scene"><h4>${p.headline}</h4><p>${p.sub}</p><span class="mock-cta">${p.note||"Explore"}</span>${mockArt(p)}</div>
  </div>`}
  <div class="project-body"><h3>${p.title}</h3><p>${p.desc}</p>
   <div class="tags icon-tags">${p.tags.map(tagChip).join("")}</div>
   <div class="project-links">
     ${p.live?`<a class="p-btn p-live" href="${p.live}" target="_blank" rel="noopener">● Live Demo ↗</a>`:""}
     ${p.code?`<a class="p-btn p-code" href="${p.code}" target="_blank" rel="noopener">&lt;/&gt; Code ↗</a>`:""}
     ${p.note?`<span class="p-note">${p.note}</span>`:""}
   </div>
   ${p.demo?`<p class="p-demo">${p.demo}</p>`:""}
  </div>
 </article>`).join("");

/* ---------- Typing rotator ---------- */
try{
 const roles=["Software Engineer",".NET Developer","Full-Stack Developer","ERP Builder"];
 const typedEl=$("#typed");
 if(typedEl){
  let ri=0,ci=roles[0].length,del=false;
  (function type(){
   const word=roles[ri];
   typedEl.textContent=word.slice(0,ci);
   if(!del){ /* full word shown: pause, then delete */
    del=true;return setTimeout(type,1800);
   }
   ci--;
   if(ci===0){del=false;ri=(ri+1)%roles.length;
    const next=roles[ri];let n=0;
    return setTimeout(function add(){
     n++;typedEl.textContent=next.slice(0,n);ci=n;
     if(n<next.length)setTimeout(add,78);else setTimeout(type,0);
    },320);
   }
   setTimeout(type,38);
  })();
 }
}catch(e){/* static role text in HTML remains as fallback */}

/* ---------- Theme ---------- */
const savedTheme=localStorage.getItem("sm-theme-v3");
if(savedTheme)document.documentElement.dataset.theme=savedTheme;
$("#themeBtn").addEventListener("click",()=>{
 const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
 document.documentElement.dataset.theme=next;localStorage.setItem("sm-theme-v3",next);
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
["home","about","skills","experience","projects","education","contact"].forEach(id=>{const el=document.getElementById(id);if(el)spy.observe(el);});
const toTop=$("#toTop");
addEventListener("scroll",()=>toTop.classList.toggle("show",scrollY>650),{passive:true});
toTop.addEventListener("click",()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"}));

/* ---------- Reveal + bars + counters ---------- */
function animateCounter(el){
 const target=parseFloat(el.dataset.target),dec=parseInt(el.dataset.decimals||"0",10),dur=1700,t0=performance.now();
 (function tick(t){const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
  el.textContent=(target*e).toFixed(dec);if(p<1)requestAnimationFrame(tick);})(t0);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.add("visible");
 $$(".counter",e.target).forEach(animateCounter);
 io.unobserve(e.target);
}),{threshold:.08});
$$(".reveal").forEach(el=>io.observe(el));

/* ---------- Project filters (pills with counts) ---------- */
const PROJ_CATS=[["all","All"],["erp","ERP"],["fullstack","Full-Stack"],["ai","AI / ML"],["realtime","Realtime & Games"]];
$("#projectFilters").innerHTML=PROJ_CATS.map(([id,label],i)=>{
 const n=id==="all"?PROJECTS.length:PROJECTS.filter(p=>p.cat===id).length;
 return `<button class="filter${i===0?" active":""}" data-filter="${id}" role="tab" aria-selected="${i===0}">${label} <b>${n}</b></button>`;
}).join("");

let projFilter="all",projExpanded=false;
const projRowLimit=()=>innerWidth>1020?3:(innerWidth>640?2:1);
const projMore=document.createElement("button");
projMore.className="skills-more";projMore.type="button";projMore.setAttribute("aria-expanded","false");
$("#projectsGrid").after(projMore);
function applyProjFilter(){
 const limit=projRowLimit();let matched=0,shown=0;
 $$(".project").forEach(card=>{
  const match=projFilter==="all"||card.dataset.cat===projFilter;
  const show=match&&(projExpanded||matched<limit);
  if(match)matched++;
  card.classList.toggle("hide",!show);
  if(show){shown++;card.classList.add("visible");}
 });
 $("#emptyNote").hidden=shown>0;
 const needMore=matched>limit;
 projMore.style.display=needMore?"":"none";
 if(needMore){projMore.textContent=projExpanded?"Show less":`Show all ${matched} projects`;projMore.setAttribute("aria-expanded",projExpanded);}
}
projMore.addEventListener("click",()=>{
 projExpanded=!projExpanded;applyProjFilter();
 if(!projExpanded)$("#projects").scrollIntoView({behavior:reduced?"auto":"smooth"});
});
$$("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{
 $$("[data-filter]").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false");});
 btn.classList.add("active");btn.setAttribute("aria-selected","true");
 projFilter=btn.dataset.filter;projExpanded=false;applyProjFilter();
 $$(".project:not(.hide)").forEach(card=>{card.classList.add("pop");setTimeout(()=>card.classList.remove("pop"),500);});
}));
applyProjFilter();
addEventListener("resize",()=>{if(!projExpanded)applyProjFilter();});

/* ---------- Contact form (direct send via FormSubmit; never auto-opens mail app) ---------- */
$("#contactForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const form=e.target,btn=$("#contactSubmit"),status=$("#contactStatus"),manual=$("#contactManual"),manualLink=$("#contactManualLink");
 const d=new FormData(form);
 const name=(d.get("name")||"").toString().trim();
 const email=(d.get("email")||"").toString().trim();
 const subject=(d.get("subject")||"").toString().trim()||`Portfolio message from ${name}`;
 const message=(d.get("message")||"").toString().trim();
 if(!name||!email||!message){form.reportValidity();return;}
 const setStatus=(text,kind)=>{status.textContent=text;status.className=`form-status ${kind}`;status.hidden=false;};
 const originalBtn=btn.textContent;
 btn.disabled=true;btn.textContent="Sending…";status.hidden=true;manual.hidden=true;
 try{
  const res=await fetch("https://formsubmit.co/ajax/solaimansawon777@gmail.com",{
   method:"POST",
   headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify({name,email,subject,message,_subject:subject,_template:"table",_captcha:"false",_honey:(d.get("_honey")||"").toString()})
  });
  const data=await res.json().catch(()=>({}));
  if(!res.ok||data.success===false||data.success==="false")throw new Error(data.message||`HTTP ${res.status}`);
  setStatus("Message sent successfully. I'll get back to you soon.","success");
  form.reset();
 }catch(err){
  /* Never auto-open the visitor's mail app. Keep their typed text in the
     form and offer a manual email link they may choose to click. */
  const detail=(err&&err.message||"").toLowerCase();
  if(detail.includes("activ")){
   setStatus("Almost there — the form is being activated. Please try again in a few minutes, or email me directly.","error");
  }else{
   setStatus("Sorry, your message could not be sent right now. Your text is still here — please try again, or email me directly.","error");
  }
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  manualLink.href=`mailto:solaimansawon777@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  manual.hidden=false;
 }finally{
  btn.disabled=false;btn.textContent=originalBtn;
 }
});

$("#year").textContent=new Date().getFullYear();

/* ---------- Living motion: rising dots, crisp cursor, parallax (no glow) ----------
   Calm by design: slow drift, low opacity, muted colors, no flashing.
   Guards: prefers-reduced-motion off, touch devices skip mouse effects,
   animation pauses when the tab is hidden, DPR capped at 2. */
(function ambientMotion(){
 const speed=reduced?.45:1; /* dots/cursor always on; gentler if reduced-motion */
 const finePointer=matchMedia("(pointer: fine)").matches;

 /* Canvas + glow elements (created here so markup stays untouched) */
 const canvas=document.createElement("canvas");
 canvas.id="ambientCanvas";canvas.setAttribute("aria-hidden","true");
 document.body.prepend(canvas);
 const ctx=canvas.getContext("2d");

 /* Particles */
 let W=0,H=0,particles=[];
 function particleCount(){
  const byArea=Math.round((innerWidth*innerHeight)/19000);
  return Math.max(60,Math.min(innerWidth<700?80:150,byArea));
 }
 function makeParticle(anywhere){
  return{
   x:Math.random()*W,
   y:anywhere?Math.random()*H:H+6,
   r:1.4+Math.random()*2.2,                /* 1.4–3.6px, clearly visible */
   rise:.10+Math.random()*.26,             /* slow upward drift */
   swayAmp:.15+Math.random()*.35,
   swaySpeed:.0004+Math.random()*.0007,
   phase:Math.random()*Math.PI*2,
   alpha:.45+Math.random()*.40,            /* 0.45–0.85, clearly visible */
   tone:Math.random(),                     /* picks grey vs slate-purple */
   ox:0,oy:0                              /* gentle mouse-push offset */
  };
 }
 function resize(){
  const dpr=Math.min(devicePixelRatio||1,2);
  W=innerWidth;H=innerHeight;
  canvas.width=W*dpr;canvas.height=H*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const want=particleCount();
  while(particles.length<want)particles.push(makeParticle(true));
  particles.length=want;
 }
 resize();
 let resizeTimer;
 addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,160);},{passive:true});

 /* Mouse state (eased following) */
 const mouse={x:innerWidth/2,y:innerHeight/2,tx:innerWidth/2,ty:innerHeight/2,seen:false};
 const par={x:0,y:0,tx:0,ty:0};
 const ovalWrap=$(".oval-wrap");
 const chips=$$(".stat-chip");
 const chipDepths=[5,7,4];
 if(finePointer){
  addEventListener("pointermove",e=>{
   mouse.tx=e.clientX;mouse.ty=e.clientY;
   if(!mouse.seen){mouse.x=mouse.tx;mouse.y=mouse.ty;mouse.seen=true;}
   const hero=$(".hero");
   if(hero&&scrollY<hero.offsetHeight){
    par.tx=(e.clientX/innerWidth-.5)*2;
    par.ty=(e.clientY/innerHeight-.5)*2;
   }else{par.tx=0;par.ty=0;}
  },{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>{
   par.tx=0;par.ty=0;mouse.seen=false;
  });
 }

 /* Theme-aware muted dot colors */
 function dotColor(p,dark){
  const tw=.72+.28*Math.sin(p.phase*2.2); /* twinkle */
  if(dark)return p.tone<.55?`rgba(183,173,210,${p.alpha*tw})`:`rgba(168,182,196,${p.alpha*tw})`;
  return p.tone<.55?`rgba(96,84,135,${p.alpha*tw})`:`rgba(110,124,138,${p.alpha*tw})`;
 }

 let running=true,last=performance.now();
 /* Custom cursor: instant dot + lagging ring with states
    (default / grow on links / "View" disc on project cards / hidden in text fields) */
 let ring=null,dot=null;
 const ringPos={x:innerWidth/2,y:innerHeight/2,vx:0,vy:0};
 if(finePointer){
  document.documentElement.classList.add("custom-cursor");
  dot=document.createElement("div");dot.id="cursorDot";dot.setAttribute("aria-hidden","true");
  ring=document.createElement("div");ring.id="cursorRing";ring.setAttribute("aria-hidden","true");
  ring.innerHTML='<span class="cursor-label">View</span>';
  document.body.append(ring,dot);
  addEventListener("pointermove",e=>{
   const t=e.target;
   const state=t.closest("input,textarea,select,[contenteditable]")?"text"
    :t.closest(".project")?"view"
    :t.closest("a,button,.skill-tile,label,[role='button']")?"grow":"";
   for(const el of[dot,ring]){
    el.classList.add("on");
    el.classList.toggle("grow",state==="grow");
    el.classList.toggle("view",state==="view");
    el.classList.toggle("text",state==="text");
   }
   dot.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;
  },{passive:true});
  addEventListener("pointerdown",e=>{ring.classList.add("press");
   const pulse=document.createElement("span");pulse.className="cursor-pulse";pulse.setAttribute("aria-hidden","true");
   pulse.style.left=e.clientX+"px";pulse.style.top=e.clientY+"px";
   document.body.appendChild(pulse);setTimeout(()=>pulse.remove(),650);
  },{passive:true});
  addEventListener("pointerup",()=>ring.classList.remove("press"),{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>{
   dot.classList.remove("on");ring.classList.remove("on","press");
  });
 }
 document.addEventListener("visibilitychange",()=>{
  running=!document.hidden;
  if(running){last=performance.now();requestAnimationFrame(frame);}
 });

 function frame(now){
  if(!running)return;
  const dt=Math.min((now-last)/16.7,3);last=now;   /* frame-rate independent, clamped */
  const dark=document.documentElement.dataset.theme!=="light";
  ctx.clearRect(0,0,W,H);

  /* Ease mouse + parallax */
  const ease=1-Math.pow(.94,dt);
  mouse.x+=(mouse.tx-mouse.x)*ease;
  mouse.y+=(mouse.ty-mouse.y)*ease;
  par.x+=(par.tx-par.x)*ease;
  par.y+=(par.ty-par.y)*ease;
  if(ring){ /* ring trails the pointer with a smooth lag */
   /* critically damped follow: smooth lag, never overshoots/oscillates */
   const k=1-Math.pow(.82,dt);
   ringPos.x+=(mouse.tx-ringPos.x)*k;
   ringPos.y+=(mouse.ty-ringPos.y)*k;
   ring.style.transform=`translate3d(${ringPos.x}px,${ringPos.y}px,0) translate(-50%,-50%)`;
  }
  if(finePointer&&ovalWrap){
   ovalWrap.style.transform=`translate3d(${(par.x*3).toFixed(2)}px,${(par.y*2).toFixed(2)}px,0)`;
   chips.forEach((chip,i)=>{
    const d=chipDepths[i%chipDepths.length];
    chip.style.transform=`translate3d(${(-par.x*d).toFixed(2)}px,${(-par.y*d*.7).toFixed(2)}px,0)`;
   });
  }

  for(const p of particles){
   p.y-=p.rise*dt*speed;
   p.phase+=p.swaySpeed*16.7*dt;
   const swayX=Math.sin(p.phase)*p.swayAmp; /* no dt: frame-rate must not move position */
   /* Nearby dots drift very gently away from the cursor, then settle back */
   if(finePointer&&mouse.seen){
    const dx=p.x+swayX-mouse.x,dy=p.y-mouse.y,dist=Math.hypot(dx,dy);
    if(dist<115&&dist>0.01){
     const push=(1-dist/115)*.45*dt;
     p.ox+=dx/dist*push;p.oy+=dy/dist*push;
    }
   }
   p.ox*=.94;p.oy*=.94;
   if(p.y<-8){Object.assign(p,makeParticle(false));}
   ctx.beginPath();
   ctx.arc(p.x+swayX+p.ox,p.y+p.oy,p.r,0,Math.PI*2);
   ctx.fillStyle=dotColor(p,dark);
   ctx.fill();
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
})();

/* ---------- Scroll experience: progress, orbs parallax, stagger, tilt ---------- */
(function scrollExperience(){
 /* Heading words rise one by one */
 $$(".section-head h2").forEach(h2=>{
  let wi=0;
  [...h2.childNodes].forEach(node=>{
   if(node.nodeType!==3)return;
   const frag=document.createDocumentFragment();
   node.textContent.split(/(\s+)/).forEach(part=>{
    if(!part)return;
    if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(" "));return;}
    const wrap=document.createElement("span");wrap.className="w-wrap";
    const w=document.createElement("span");w.className="w";w.textContent=part;
    w.style.setProperty("--wi",wi++);wrap.appendChild(w);frag.appendChild(wrap);
   });
   node.replaceWith(frag);
  });
 });
 /* Slow tech marquee strip after hero */
 const heroSec=$("#home");
 if(heroSec){
  const words=[".NET 10","Blazor","React","Node.js","PostgreSQL","SQL Server","Flutter","Socket.IO","MudBlazor","Python","TensorFlow","ERP Systems"];
  const strip=document.createElement("div");strip.className="marquee";strip.setAttribute("aria-hidden","true");
  const row=words.map(w=>`<span>${w}</span><i>✦</i>`).join("");
  strip.innerHTML=`<div class="marquee-track"><div class="marquee-row">${row}</div><div class="marquee-row">${row}</div></div>`;
  heroSec.after(strip);
 }
 /* Safety: never leave reveal content hidden if observer misses */
 setTimeout(()=>$$(".reveal:not(.visible)").forEach(el=>{
  const r=el.getBoundingClientRect();
  if(r.top<innerHeight*1.15)el.classList.add("visible");
 }),1500);
 /* Section headings join the reveal system */
 $$(".section-head").forEach(h=>{h.classList.add("reveal");io.observe(h);});
 /* Stagger delays + alternating slide directions for timeline/contact items */
 $$("section").forEach(sec=>{
  $$(".reveal",sec).forEach((el,i)=>el.style.setProperty("--d",Math.min(i%7,6)*0.05+"s"));
 });
 $$(".t-item").forEach((el,i)=>el.classList.add(i%2?"fx-right":"fx-left"));
 /* Grid stagger indices (projects + skills) */
 const indexGrid=grid=>{if(grid)$$(":scope > *",grid).forEach((el,i)=>el.style.setProperty("--i",i%9));};
 indexGrid($("#projectsGrid"));indexGrid($("#skillsGrid"));
 const gridIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("fx-grid-in");gridIO.unobserve(e.target);}
 }),{threshold:.12});
 ["#projectsGrid","#skillsGrid"].forEach(s=>{const g=$(s);if(g)gridIO.observe(g);});
 /* Re-pop visible cards when filters change */
 /* Filter clicks only re-index; no pop re-trigger (that read as shaking) */
 document.addEventListener("click",e=>{
  if(e.target.closest("[data-filter],[data-sfilter],.skills-more")){
   requestAnimationFrame(()=>{indexGrid($("#projectsGrid"));indexGrid($("#skillsGrid"));});
  }
 });
 /* motion stays on even with reduced-motion (owner request) */
 /* Progress bar + header shrink + orb parallax, one rAF-throttled scroll handler */
 const bar=document.createElement("div");bar.id="scrollProgress";bar.setAttribute("aria-hidden","true");
 document.body.appendChild(bar);
 const orbs=[["o1",.07],["o2",-.05],["o3",.04]].map(([cls,speed])=>{
  const o=document.createElement("div");o.className="fx-orb "+cls;o.setAttribute("aria-hidden","true");
  document.body.prepend(o);return{el:o,speed};
 });
 const heroCopy=$(".hero-copy"),heroVisual=$(".hero-visual");
 let ticking=false;
 function onScroll(){
  ticking=false;
  const max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max>0?Math.min(scrollY/max,1):0})`;
  document.body.classList.toggle("scrolled",scrollY>40);
  const mobile=innerWidth<700;
  orbs.forEach(o=>{o.el.style.transform=`translate3d(0,${(scrollY*o.speed*(mobile?.4:1)).toFixed(1)}px,0)`;});
  /* Hero layers drift apart gently as you leave (desktop only) */
  /* Timeline line draws as you scroll */
  $$(".timeline").forEach(tl=>{
   const r=tl.getBoundingClientRect();
   const prog=Math.min(Math.max((innerHeight*.75-r.top)/Math.max(r.height,1),0),1);
   tl.style.setProperty("--tl",prog.toFixed(3));
  });
  /* Project screenshots drift inside their frames */
  $$(".project-media img").forEach(img=>{
   const r=img.parentElement.getBoundingClientRect();
   if(r.bottom<0||r.top>innerHeight)return;
   const off=((r.top+r.height/2-innerHeight/2)/innerHeight)*-6;
   img.style.transform=`scale(1.04) translateY(${off.toFixed(2)}px)`;
  });
  if(!mobile){
   const hy=Math.min(scrollY,innerHeight);
   if(heroCopy)heroCopy.style.translate=`0 ${(hy*.05).toFixed(2)}px`;
   if(heroVisual)heroVisual.style.translate=`0 ${(hy*-.025).toFixed(2)}px`;
  }
 }
 addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
 onScroll();
 /* Subtle 3D tilt on project cards (fine pointer only) */
 if(matchMedia("(pointer: fine)").matches){
  const grid=$("#projectsGrid");
  if(grid){
   grid.addEventListener("pointermove",e=>{
    const card=e.target.closest(".project");if(!card)return;
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(1100px) translateY(-3px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg)`;
   },{passive:true});
   grid.addEventListener("pointerout",e=>{
    const card=e.target.closest(".project");
    if(card&&!card.contains(e.relatedTarget))card.style.transform="";
   },{passive:true});
  }
  /* Magnetic pull on hero buttons */
  $$(".hero-btns .btn").forEach(btn=>{
   btn.addEventListener("pointermove",e=>{
    const r=btn.getBoundingClientRect();
    btn.style.translate=`${(((e.clientX-r.left)/r.width-.5)*6).toFixed(2)}px ${(((e.clientY-r.top)/r.height-.5)*4).toFixed(2)}px`;
   },{passive:true});
   btn.addEventListener("pointerleave",()=>{btn.style.translate="";});
  });
 }
})();
