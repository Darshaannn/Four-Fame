const page=$('.agency'), arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const themes={default:['#190a20','#f9f7fc','#e2c6ff'],light:['#f5effb','#2e1232','#6734ab']}
const link=(hash,label)=>`<a class="line" href="#${hash}">${label} ${arrow}</a>`
const tag=(text)=>`<span class="eyebrow">${text}</span>`
const picture=(src,alt='',fast=false)=>`<img loading="${fast?'eager':'lazy'}" src="images/${src}.webp" alt="${alt}">`
const routeFor=p=>'work/'+p.slug
const sample='Concept portfolio · Sample brands and results'
function cover(p,fast=false){
 return `<div class="artwork ${p.slug}">${picture(p.photo,p.alt,fast)}<div class="word" aria-hidden="true">${p.word}</div><span class="edition">${p.line}</span></div>`
}
function card(p,mode=''){
 return `<a class="card ${mode}" href="#${routeFor(p)}" aria-label="View ${p.name} case study">
 ${cover(p,mode==='prime')}<div class="cardcopy"><div><h3>${p.name}</h3><p>${services[p.category].name} &nbsp; / &nbsp; ${p.sector}</p></div><span class="round">${arrow}</span></div></a>`
}
function servicesList(){
 return `<div class="list">${services.map((s,i)=>`<details><summary><small>0${i+1}</small>${s.name}</summary><p>${s.intro}</p>${link('services/'+s.slug,'Explore service')}</details>`).join('')}</div>`
}
function home(){
 return `<section data-theme="offday" class="panel top">
 <div class="headline"><h1>Selected <em>work.</em></h1>${tag(sample)}</div>
 ${card(projects[0],'prime')}</section>
 <section class="panel" data-theme="sonar"><div class="pair">${card(projects[1])}${card(projects[2])}</div></section>
 <section class="panel" data-theme="peel">${card(projects[3],'prime')}<div class="alignend">${link('work','View all projects (06)')}</div></section>
 <section class="panel split" data-theme="light"><div><h2>What we <em>do.</em></h2>${link('services','All services')}</div>${servicesList()}</section>
 <section class="panel split" data-theme="default"><div>${picture('team2','Light-filled creative studio')}</div><div class="copyblock">${tag('About Four Fame')}<h2>Who’s behind <em>the wall?</em></h2><p>We’re a creative digital agency. Our producers, designers and developers work together from the first creator brief to the last click on a landing page.</p>${link('about','Meet the team')}</div></section>`
}
function work(idx){
 return `<section class="panel top" data-theme="light"><div class="headline"><h1>All <em>work.</em></h1>${tag(sample)}</div>
 <div class="filters">${['All',...services.map(s=>s.short)].map((s,i)=>`<a href="#work${i?'/filter/'+i:''}" aria-pressed="${idx===i}">${s}</a>`).join('')}</div>
 <div class="grid">${projects.filter(p=>!idx||p.category===idx-1).map(p=>card(p)).join('')}</div></section>`
}
function caseStudy(p){
 let n=projects[(projects.indexOf(p)+1)%projects.length]
 return `<section class="panel top" data-theme="${p.slug}">
 <div class="between">${link('work','All work')}${tag('Concept case study')}</div>
 <div class="headline"><h1>${p.name}<em>.</em></h1>${tag(p.sector+' / '+services[p.category].name)}</div>
 <div class="wide">${cover(p,true)}</div>
 <div class="split story"><h2>${p.title}</h2><div class="copyblock"><h3>The brief</h3><p>${p.brief}</p><h3>Our idea</h3><p>${p.idea}</p><h3>Deliverables</h3><p>${p.detail}</p></div></div>
 <div class="casephoto">${picture(p.other,'Campaign mood photography for '+p.name)}</div>
 <div class="numbers">${tag('Illustrative results · Sample data')}<div>${p.stats.map(s=>`<div><strong>${s[0]}</strong>${s[1]}</div>`).join('')}</div></div>
 ${link('services/'+services[p.category].slug,'Explore '+services[p.category].name.toLowerCase())}</section>
 <section class="panel next" data-theme="${n.slug}">${tag('Next project')}${card(n,'prime')}</section>`
}
function expertise(){
 return `<section class="panel top" data-theme="light"><div class="headline"><h1>Our <em>services.</em></h1>${tag('Creative / Media / Technology')}</div>
 ${services.map((s,i)=>`<a class="offer" href="#services/${s.slug}">${picture(projects[i].photo)}<div>${tag('0'+(i+1))}<h3>${s.name}</h3><p>${s.intro}</p></div><span class="round">${arrow}</span></a>`).join('')}</section>`
}
function service(s){
 let i=services.indexOf(s), p=projects[i]
 return `<section class="panel top" data-theme="${p.slug}">${link('services','All services')}<div class="headline"><h1>${s.name}<em>.</em></h1></div>
 <div class="split"><div class="copyblock"><h3>${s.intro}</h3><p>${s.text}</p>${tag('What’s included')}<p>${s.out}</p>${link('contact/'+s.slug,'Request a proposal')}</div><div>${tag('Sample project')}${card(p)}</div></div></section>`
}
const founders=[['Aarav Shah','Creator partnerships','Finds the right voices for a brief and manages creator relationships from first call to final report.'],['Mira Desai','Creative direction','Shapes the visual language of a campaign and leads film production.'],['Kabir Rao','Design & technology','Turns campaign ideas into websites and apps, then tests how people use them.'],['Sana Kapoor','Media strategy','Plans channel budgets and measures which creative ideas turn into enquiries.']]
function about(){
 return `<section class="panel top" data-theme="default"><div class="headline"><h1>About <em>us.</em></h1>${tag('FOUR FAME / Creative digital agency')}</div>
 <div class="casephoto">${picture('studio','Creative studio interior',true)}</div>
 <div class="story split"><h2>The fourth <em>wall.</em></h2><div class="copyblock"><p>In a film, the fourth wall separates the people on screen from the people watching. Our favourite moment is when someone looks straight through it.</p><p>That’s the idea behind FOUR FAME. The little raised U turns “for fame” into our name and makes room for you, the audience.</p><p>We bring four disciplines together to invite a response, from a creator’s first question to a customer’s first order.</p>${link('court','Replay the opening')}</div></div></section>
 <section class="panel" data-theme="light"><div class="headline"><h2>The <em>founders.</em></h2>${tag('Sample names and biographies')}</div><div class="split">${picture('team','Illustrative studio team photo')}<div class="list">${founders.map(f=>`<details><summary>${f[0]}</summary><p>${f[2]}</p><small>${f[1]}</small></details>`).join('')}</div></div></section>`
}
function contact(s){
 return `<section class="panel top" data-theme="light"><div class="headline"><h1>Start a <em>project.</em></h1>${tag('Demo form · Nothing is sent')}</div>
 <div class="split"><div class="copyblock"><h3>What would you like people to do next?</h3><p>Tell us who you’re trying to reach, what you’re launching and when.</p><p>hello@fourfame.example<br> Mumbai, India · Sample contact</p><button class="line" id="fill">Fill sample brief ${arrow}</button></div>
 <form id="brief"><label>Your name<input name="person" required maxlength="80" placeholder="Your full name" pattern=".*\\S.*"></label>
 <label>Work email<input name="email" type="email" required placeholder="you@company.com"></label>
 <label>Brand<input name="company" required maxlength="100"></label>
 <label>Service<select name="service">${services.map(i=>`<option ${i===s?'selected':''}>${i.name}</option>`).join('')}<option>Multiple services</option></select></label>
 <label>Budget<select name="budget"><option>To be decided</option><option>Under ₹1 lakh</option><option>₹1–5 lakh</option><option>₹5–15 lakh</option><option>Above ₹15 lakh</option></select></label>
 <label>Project details<textarea name="description" required rows="4" maxlength="1800" placeholder="Goals, audience and timeline"></textarea></label>
 <button class="pill">Preview enquiry ${arrow}</button></form>
 <div id="receipt" hidden><h3 tabindex="-1">Your sample enquiry</h3><p></p><small>Preview only. Nothing was sent or saved.</small><div class="filters"><button id="edit" class="line">Edit brief</button><button id="download" class="line">Download brief ↓</button></div></div></div></section>`
}
function footer(isContact){
 return `<footer data-theme="default">${isContact?'':`<a class="big" href="#contact">Let’s <em>talk.</em> ${arrow}</a>`}
 <div class="between"><a href="#court">Replay intro ↻</a><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
 <div class="between lower"><span>FOUR FAME &nbsp; / &nbsp; Internal review · Sample content</span><button class="notes">Review notes ＋</button></div></footer>`
}
function download(name,value){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([value],{type:'text/plain'}))
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function setupForm(){
 const f=$('#brief'),r=$('#receipt')
 $('#fill').onclick=()=>{
  const demo={person:'Riya Mehta',company:'Offday',email:'riya@offday.example',budget:'₹5–15 lakh',description:'We’re releasing a streetwear capsule in Mumbai in September. We want to bring 500 people to the launch weekend and measure registrations.'}
  r.hidden=true;f.hidden=false;for(const [k,v] of Object.entries(demo)) f.elements[k].value=v
  f.elements.person.focus()
 }
 f.onsubmit=e=>{
  e.preventDefault()
  const labels=['Name','Email','Brand','Service','Budget','Brief']
  const output=[...new FormData(f).values()].map((v,i)=>labels[i]+' — '+v).join('\n\n')
  $('#receipt p').textContent=output;f.hidden=true;r.hidden=false;$('#receipt h3').focus()
  $('#download').onclick=()=>download('Sample-brief.txt','FOUR FAME · Enquiry preview\n\n'+output)
 }
 $('#edit').onclick=()=>{r.hidden=true;f.hidden=false;f.elements.person.focus()}
}
const noteBox=$('#review'),pick=$('#review-page'),field=$('#feedback')
const pages=['Intro','Homepage','Work',...projects.map(p=>p.name),'Services',...services.map(s=>s.name),'About','Contact']
pages.forEach(p=>pick.add(new Option(p,p)))
let notes={}
try{notes=JSON.parse(localStorage.getItem('ff-review-3'))||{}}catch{}
pick.onchange=()=>{field.value=notes[pick.value]||'';$('#saved').textContent=''}
field.oninput=()=>{
 notes[pick.value]=field.value
 try{localStorage.setItem('ff-review-3',JSON.stringify(notes));$('#saved').textContent='Saved on this device'}
 catch{$('#saved').textContent='Download before leaving to keep your notes.'}
}
$('#export').onclick=()=>{
 const data=Object.entries(notes).filter(([k,v])=>v.trim()).map(([k,v])=>k+'\n'+v).join('\n\n')
 if(data)download('FourFame-review.txt','FOUR FAME · Review\n\n'+data)
 else $('#saved').textContent='Write a note first.'
}
function review(p){pick.value=p;pick.onchange();noteBox.showModal();field.focus()}
let panels=[],lastTheme='',scrollPending=false
function tone(){
 scrollPending=false
 if(!body.classList.contains('inside'))return
 let section=panels.find(p=>p.getBoundingClientRect().bottom>innerHeight*.48)||panels.at(-1)
 let name=section.dataset.theme
 if(lastTheme===name)return
 lastTheme=name
 const p=projects.find(p=>p.slug===name)
 const theme=p?[p.bg,p.ink,p.accent]:themes[name]
 ;['--paper','--type','--accent'].forEach((k,i)=>body.style.setProperty(k,theme[i]))
 body.classList.toggle('pale',['peel','light','tide','sonar'].includes(name))
}
window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(tone)}},{passive:true})
window.addEventListener('resize',tone)
let current='',positions={}
function go(hash){if(location.hash===hash)render();else{history.pushState(null,'',hash);render()}}
function render(back=false){
 if(current)positions[current]=scrollY
 const [path,slug,num]=location.hash.slice(1).split('/')
 current=location.hash;lastTheme='';menu(false)
 if(noteBox.open)noteBox.close()
 if(!path||path==='court'){
  body.classList.remove('pale');page.innerHTML='';court.hidden=false;page.hidden=true
  document.title='FOUR FAME — Creative Digital Agency';reset();return
 }
 clear();body.classList.add('free','inside');body.classList.remove('tools','cinema')
 court.hidden=true;court.inert=true;page.hidden=false;page.inert=false
 const p=projects.find(p=>p.slug===slug),s=services.find(s=>s.slug===slug)
 let title='Homepage',content
 if(path==='work'){
  title=p?p.name:'Work';content=p?caseStudy(p):work(slug==='filter'&&num>=1&&num<=4?Number(num):0)
 }else if(path==='services'){title=s?s.name:'Services';content=s?service(s):expertise()}
 else if(path==='about'){title='About';content=about()}
 else if(path==='contact'){title='Contact';content=contact(s)}
 else content=home()
 page.innerHTML=content+footer(path==='contact')
 document.title=title+' — FOUR FAME'
 $$('nav a').forEach(a=>{if(a.hash==='#'+path)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 panels=$$('[data-theme]')
 if(path==='contact')setupForm()
 $('.notes').onclick=()=>review(title)
 page.focus({preventScroll:true})
 window.scrollTo(0,back?(positions[current]||0):0)
 tone()
 if(!reduced&&!back)page.animate([{opacity:.32,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})
}
document.addEventListener('click',e=>{
 let a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 e.preventDefault();go(a.hash)
})
window.addEventListener('popstate',()=>render(true))
window.addEventListener('keydown',e=>{
 if(e.altKey&&e.key.toLowerCase()==='n'&&!noteBox.open){e.preventDefault();review(court.hidden?document.title.split(' — ')[0]:'Intro')}
})
render();watch()
