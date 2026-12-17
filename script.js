/* Portfolio interactions, sky animation and liquid portrait effect. */

const seats=document.querySelectorAll('.seat button');
seats.forEach(b=>b.onclick=()=>{seats.forEach(c=>c.setAttribute('aria-pressed',String(b===c)));document.querySelector('#choice').textContent='Seat '+b.textContent+' selected · '+('AF'.includes(b.textContent.slice(-1))?'Window':'CD'.includes(b.textContent.slice(-1))?'Aisle':'Middle')});
const parts=Array.from(document.querySelectorAll('#replay .part'));
const words=parts.map(p=>p.textContent), pauseBtn=document.querySelector('#pause');
let timer,line,pos,paused=false;
function step(){
 if(paused)return;
 if(line===words.length){startTyping();return}
 const p=parts[line];
 p.classList.add('typing');
 p.textContent=words[line].slice(0,++pos);
 if(pos===words[line].length){p.classList.remove('typing');pos=0;line++;timer=setTimeout(step,line===words.length?5500:140)}
 else timer=setTimeout(step,line===2?67:94)
}
function startTyping(){
 clearTimeout(timer);paused=false;line=pos=0;
 pauseBtn.hidden=false;pauseBtn.textContent='Ⅱ Pause text';
 parts.forEach(p=>{p.textContent='';p.classList.remove('typing')});step()
}
pauseBtn.onclick=()=>{paused=!paused;clearTimeout(timer);pauseBtn.textContent=paused?'▷ Resume text':'Ⅱ Pause text';if(!paused)step()};
document.querySelector('#replay').onclick=startTyping;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) startTyping();

;
(()=>{
const sky=document.querySelector('#galaxy'),ctx=sky.getContext('2d'),control=document.querySelector('#motion');
if(!ctx)return;
let w,h,stars=[],tx=0,ty=0,x=0,y=0,t=0,last=0,frame,active=false,run=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){
 w=innerWidth;h=innerHeight;const ratio=Math.min(1.6,devicePixelRatio||1);
 sky.width=Math.round(w*ratio);sky.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
 stars=Array.from({length:Math.max(110,Math.min(410,Math.round(w*h/3600)))},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
 paint()
}
function glow(a,b,r,c){
 const g=ctx.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(a-r,b-r,2*r,2*r)
}
function paint(){
 ctx.clearRect(0,0,w,h);
 const r=Math.max(w,h);
 glow(w*(.7+.16*Math.sin(t*.37))+x*44,h*(.33+.19*Math.cos(t*.44))+y*44,r*.48,'rgba(61,63,230,.44)');
 glow(w*(.79+.21*Math.cos(t*.29))-x*60,h*(.6+.24*Math.sin(t*.35)),r*.36,'rgba(155,51,220,.31)');
 glow(w*(.1+.16*Math.sin(t*.28)),h*(.78+.15*Math.cos(t*.31)),r*.32,'rgba(5,167,191,.24)');
 const mx=(x+1)*w/2,my=(y+1)*h/2;
 if(active)glow(mx,my,190,'rgba(89,227,255,.16)');
 for(const [a,b,z,p] of stars){
 let u=((a*(w+240)+t*(7+28*z)+x*78*z+240)%(w+240))-120;
 let v=((b*(h+240)+t*(3+10*z)+y*65*z+18*Math.sin(t*.55+p)+240)%(h+240))-120;
 const dist=active?Math.hypot(u-mx,v-my):999,force=Math.max(0,1-dist/150);
 u+=(u-mx)*force*.85;v+=(v-my)*force*.85;
 ctx.globalAlpha=Math.min(1,.23+z*.42+.17*Math.sin(t*2+p)+force*.6);
 ctx.fillStyle=force>0?'#95fff4':z>.8?'#bddaff':'#f4f7ff';
 ctx.beginPath();ctx.arc(u,v,.45+z*z*1.18+force*1.6,0,Math.PI*2);ctx.fill()
 }
 ctx.globalAlpha=1;
 const phase=(t+3.9)%5;
 if(phase<1.25){
 const u=w*(.04+.18*(Math.floor((t+3.9)/5)%3))+phase*w*.6,v=h*.04+phase*h*.34;
 const g=ctx.createLinearGradient(u-145,v-76,u,v);g.addColorStop(0,'transparent');g.addColorStop(1,'#9decff');
 ctx.globalAlpha=Math.sin(phase*Math.PI/1.25);ctx.strokeStyle=g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(u-145,v-76);ctx.lineTo(u,v);ctx.stroke();ctx.globalAlpha=1
 }
}
function tick(now){
 if(!run)return;
 if(!last||now-last>=24){t+=last?Math.min(.08,(now-last)/1000):0;last=now;x+=(tx-x)*.16;y+=(ty-y)*.16;paint()}
 frame=requestAnimationFrame(tick)
}
function update(){
 cancelAnimationFrame(frame);last=0;control.textContent=run?'Ⅱ Pause sky':'▷ Play sky';
 document.body.classList.toggle('still',!run);if(run)frame=requestAnimationFrame(tick)
}
control.onclick=()=>{run=!run;update()};
addEventListener('pointermove',e=>{if(run){active=true;tx=e.clientX/w*2-1;ty=e.clientY/h*2-1}},{passive:true});
addEventListener('pointerout',e=>{if(!e.relatedTarget){active=false;tx=ty=0}});
addEventListener('resize',size);size();update()
})();

;

(()=>{
  const portrait=document.querySelector('.portrait');
  if(!portrait)return;
  const halo=portrait.querySelector('.halo');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  portrait.tabIndex=0;
  portrait.setAttribute('role','button');
  portrait.setAttribute('aria-label','Animate profile portrait');
  let hovered=false, keyboard=false, pulsing=false, timer=0, raf=0;
  let phase=0,last=0,x=0,y=0,tx=0,ty=0;
  let shape=[50,50,50,50];
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function render(){
    const [a,b,c,d]=shape.map(v=>v.toFixed(2));
    const complement=v=>(100-Number(v)).toFixed(2);
    halo.style.setProperty('--portrait-shape',a+'% '+complement(a)+'% '+c+'% '+complement(c)+'% / '+b+'% '+d+'% '+complement(d)+'% '+complement(b)+'%');
  }
  function tick(now){
    raf=0;
    if(reduced.matches){shape=[50,50,50,50];render();last=0;return}
    const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;
    const active=hovered||keyboard||pulsing;
    phase+=dt*1.48;
    const smooth=1-Math.exp(-dt*7);
    x+=(tx-x)*smooth;y+=(ty-y)*smooth;
    const targets=active?[
      clamp(50+14*Math.sin(phase)+6*x,28,72),
      clamp(50+12*Math.cos(phase*.88+.65)+6*y,30,70),
      clamp(50+14*Math.sin(phase*.93+2.2)-6*x,28,72),
      clamp(50+12*Math.cos(phase*1.07+1.6)-6*y,30,70)
    ]:[50,50,50,50];
    shape=shape.map((v,i)=>v+(targets[i]-v)*smooth);
    render();
    if(active||shape.some(v=>Math.abs(v-50)>.08)){raf=requestAnimationFrame(tick)}
    else{shape=[50,50,50,50];render();last=0}
  }
  function wake(){if(!raf)raf=requestAnimationFrame(tick)}
  function track(e){
    const r=portrait.getBoundingClientRect();
    tx=clamp((e.clientX-r.left)/r.width*2-1,-1,1);
    ty=clamp((e.clientY-r.top)/r.height*2-1,-1,1);
  }
  portrait.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;track(e);wake()}});
  portrait.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){track(e);hovered=true;wake()}});
  function leave(){hovered=false;tx=ty=0;wake()}
  portrait.addEventListener('pointerleave',leave);
  portrait.addEventListener('pointercancel',leave);
  function pulse(){clearTimeout(timer);pulsing=true;wake();timer=setTimeout(()=>{pulsing=false;wake()},3200)}
  portrait.addEventListener('pointerdown',e=>{track(e);if(e.pointerType==='touch')pulse()});
  portrait.addEventListener('focus',()=>{if(portrait.matches(':focus-visible')){keyboard=true;wake()}});
  portrait.addEventListener('blur',()=>{keyboard=false;wake()});
  portrait.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pulse()}});
  reduced.addEventListener('change',wake);
})();

