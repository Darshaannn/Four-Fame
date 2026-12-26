'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const court=$('#court'), film=$('#film'), drift=$('#drift'), gaze=$('#gaze'), portal=$('#portal'), body=document.body, statusLine=$('.status')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const logo=new Image()
logo.onload=()=>{
 for(const el of $$('canvas')){
  const ctx=el.getContext('2d')
  ctx.drawImage(logo,135,599,740,166,0,0,740,166)
  const map=ctx.getImageData(0,0,740,166),px=map.data
  for(let k=0;k<px.length;k+=4){
   const violet=px[k+2]-px[k]>68
   px[k+3]=Math.max(0,Math.min(255,(239-px[k+1])*1.28))
   px[k]=violet?196:255;px[k+1]=violet?150:255;px[k+2]=255
  }
  ctx.putImageData(map,0,0)
 }
}
logo.src='identity.webp'
if(!reduced)for(let i=0;i<38;i++){
 let n=document.createElement('i'),size=1+Math.random()*2.4
 n.style.cssText='width:'+size+'px;height:'+size+'px;left:'+Math.random()*100+'%;top:'+Math.random()*88+'%;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(5+Math.random()*7)+'s'
 $('.dust').append(n)
}
const seekMark=226/24
let state="opening",paused=reduced,queued=false,touchStart=null,lastWheel=-500,delay,flight,run=0,oldPause
const all=[drift,film,gaze]
all.forEach(v=>v.muted=true)
history.scrollRestoration='manual'
const labels={opening:'Scroll to begin',court:'Continue',gaze:'Scroll to continue',reveal:'View work',end:'View work'}
const touch=matchMedia('(pointer:coarse)').matches
function ui(){
 court.dataset.stage=state
 body.classList.toggle('cinema',state!=='opening')
 $('.advance span:last-child').textContent=paused?'Play story':labels[state].replace('Scroll',touch?'Swipe':'Scroll')
 $('.counter').textContent=state==='opening'||state==='court'?'01':state==='gaze'?'02':'03'
 $('.pause').setAttribute('aria-label',paused?'Play motion':'Pause motion')
 $('.pause use').setAttribute('href',paused?'#play':'#pause')
 body.classList.toggle('paused',paused)
}
function meter(n){$('.track i').style.transform='scaleX('+Math.min(1,Math.max(.05,n))+')'}
function play(v){
 if(v===film)v.playbackRate=1.2
 const attempt=run
 v.play().catch(e=>{
  if(e.name==='AbortError'||attempt!==run||body.classList.contains('free'))return
  if(v!==film){v.classList.remove('active');paused=true;ui();return}
  paused=true;ui();statusLine.textContent='Playback paused. Tap play to retry or skip to work.'
 })
}
function pauseAll(){all.forEach(v=>v.pause());clearTimeout(delay)}
function idle(v){
 const show=()=>{if((state==='opening'&&v===drift)||(state==='gaze'&&v===gaze))v.classList.add('active')}
 v.onplaying=show
 if(!paused)play(v)
}
function stage(n){state=n;statusLine.textContent='';ui()}
function setPause(value){
 paused=value;ui()
 if(value)pauseAll()
 else if(state==='opening')idle(drift)
 else if(state==='gaze')idle(gaze)
 else if(state==='end')arrive()
 else{statusLine.textContent='';play(film)}
}
function startFilm(second){
 paused=false;stage(second?'reveal':'court')
 if(second){queued=false;gaze.classList.remove('active');gaze.pause()}
 else{
  drift.pause()
  if(drift.readyState>=2&&Number.isFinite(drift.duration)&&film.readyState>=1){
   const t=Math.min(drift.currentTime,drift.duration-drift.currentTime)/1.68
   film.currentTime=Math.max(0,t)
  }
  gaze.preload='auto'
 }
 play(film)
}
film.addEventListener('playing',()=>{
 if(state==='court'||state==='reveal'){drift.classList.remove('active');statusLine.textContent=''}
})
function watch(){
 if(!paused && !body.classList.contains('free') && (state==='court'||state==='reveal')){
  let t=film.currentTime
  meter(t/(film.duration||20))
  if(state==='court'&&t>=seekMark-.012){
   if(queued){stage('reveal');queued=false}
   else{
    film.pause();stage('gaze');gaze.currentTime=0;idle(gaze)
   }
  }
 }
 requestAnimationFrame(watch)
}
function next(){
 if(body.classList.contains('free')||flight)return
 if(queued&&!paused)go('#work');else if(state==='opening'||state==='gaze')startFilm(state==='gaze')
 else if(paused)setPause(false)
 else if(state==='court'){queued=true;$('.advance span:last-child').textContent='View work'}
 else go('#work')
}
function arrive(){
 clearTimeout(delay)
 delay=setTimeout(()=>{
  if(paused||state!=='end'||body.classList.contains('free'))return
  const rect=film.getBoundingClientRect(),w=Math.max(rect.width,rect.height*16/9),h=w*9/16
  const [x,y]=getComputedStyle(film).objectPosition.split(' ').map(i=>parseFloat(i)/100)
  const left=rect.left+(rect.width-w)*x+w*.337,top=rect.top+(rect.height-h)*y+h*.356
  const start={left:left+'px',top:top+'px',width:(w*.113)+'px',height:(h*.412)+'px',borderRadius:'12px'}
  const full={left:'0px',top:'0px',width:'100%',height:'100%',borderRadius:'0px'}
  if(reduced){go('#work');return}
  flight=portal.animate([{...start,opacity:0},{...start,opacity:1,offset:.24},{...start,opacity:1,offset:.41,easing:'cubic-bezier(.73,0,.19,1)'},{...full,opacity:1}],{duration:1250,fill:'forwards'})
  flight.onfinish=()=>{
   if(!flight)return
   go('#work')
   $('.agency').animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:680,easing:'ease-out'})
  }
 },260)
}
film.onended=()=>{if(!body.classList.contains('free')){stage('end');meter(1);arrive()}}
function menu(open){
 body.classList.toggle('open',open)
 $('.menu').setAttribute('aria-expanded',String(open))
 $('.menu').setAttribute('aria-label',open?'Close menu':'Open menu')
}
$('.menu').onclick=()=>menu(!body.classList.contains('open'))
function clear(){
 run++;menu(false);pauseAll()
 if(flight){flight.cancel();flight=null}
}
function reset(){
 clear()
 body.classList.remove('free','inside')
 $('.agency').inert=true;court.inert=false
 window.scrollTo(0,0)
 paused=reduced;queued=false;stage('opening');meter(.05)
 gaze.classList.remove('active')
 all.forEach(v=>{if(v.readyState>=1)v.currentTime=0})
 if(!paused){idle(drift);film.preload='auto'}
 else drift.classList.add('active')
}
function go(id){
 if(id==='#court'){reset();return}
 const dest=$(id)
 if(!dest)return
 clear()
 const smooth=body.classList.contains('inside')&&!reduced
 body.classList.add('free','inside')
 $('.agency').inert=false;court.inert=true
 dest.focus({preventScroll:true});dest.scrollIntoView({behavior:smooth?'smooth':'instant'})
}
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.getAttribute('href'))})
$$('.restart').forEach(b=>b.onclick=reset)
$('.advance').onclick=next
$('.pause').onclick=()=>{if(flight){paused=!paused;paused?flight.pause():flight.play();ui();return}setPause(!paused)}
function locked(){return !body.classList.contains('free')&&!body.classList.contains('open')}
window.addEventListener('wheel',e=>{
 if(!locked()||e.ctrlKey||Math.abs(e.deltaY)<2)return
 const now=performance.now(),fresh=now-lastWheel>270
 lastWheel=now
 if(fresh&&e.deltaY>0&&!queued&&state!=='reveal')next()
},{passive:true})
court.addEventListener('touchstart',e=>{touchStart=e.touches[0].clientY},{passive:true})
court.addEventListener('touchend',e=>{if(locked()&&!queued&&state!=='reveal'&&touchStart!==null&&touchStart-e.changedTouches[0].clientY>34)next();touchStart=null},{passive:true})
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);return}
 if(!locked()||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(['ArrowDown','PageDown',' '].includes(e.key)&&!(e.key===' '&&e.target.closest('button,a'))){e.preventDefault();next()}
})
window.addEventListener('scroll',()=>{
 if(body.classList.contains('free')&&scrollY<2)reset()
},{passive:true})
document.addEventListener('visibilitychange',()=>{
 if(!locked())return
 if(document.hidden){oldPause=paused;setPause(true);flight?.pause()}
 else if(oldPause===false){if(flight){paused=false;ui();flight.play()}else setPause(false)}
})
const dialog=$('dialog'),full=$('dialog video')
$('.feature').onclick=()=>{dialog.showModal();full.currentTime=0;full.play().catch(()=>{})}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>full.pause()
reset();watch()
let hideTimer
function revealTools(){
 if(!locked()||state==='opening')return
 body.classList.add('tools')
 clearTimeout(hideTimer)
 hideTimer=setTimeout(()=>body.classList.remove('tools'),2100)
}
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')revealTools()},{passive:true})
window.addEventListener('click',e=>{if(!e.target.closest('button,a'))revealTools()})
window.addEventListener('keydown',e=>{if(e.key==='Tab')revealTools()})
