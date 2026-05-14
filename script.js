// PARTICLES
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize();window.addEventListener('resize',resize);
const pts=Array.from({length:80},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.3,dx:(Math.random()-.5)*.3,dy:(Math.random()-.5)*.3,o:Math.random()*.4+.1,col:Math.random()>.5?'0,245,255':'168,85,247'}));
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(${p.col},${p.o})`;ctx.fill();p.x+=p.dx;p.y+=p.dy;if(p.x<0||p.x>canvas.width)p.dx*=-1;if(p.y<0||p.y>canvas.height)p.dy*=-1;});requestAnimationFrame(draw);}
draw();

// PROGRESS
window.addEventListener('scroll',()=>{
  const s=scrollY,t=document.body.scrollHeight-innerHeight;
  document.getElementById('prog').style.width=(s/t*100)+'%';
  document.querySelectorAll('section[id]').forEach(sec=>{
    const dot=document.querySelector(`.sd[data-t="${sec.id}"]`);
    if(!dot)return;
    const r=sec.getBoundingClientRect();
    dot.classList.toggle('active',r.top<=innerHeight/2&&r.bottom>=innerHeight/2);
  });
});

// NAV
document.querySelectorAll('.sd').forEach(d=>d.addEventListener('click',()=>document.getElementById(d.dataset.t)?.scrollIntoView({behavior:'smooth'})));
document.querySelectorAll('[data-s]').forEach(el=>el.addEventListener('click',()=>document.getElementById(el.dataset.s)?.scrollIntoView({behavior:'smooth'})));

// REVEAL
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// TOGGLE
document.getElementById('tog').addEventListener('click',function(){
  document.body.classList.toggle('light');
  this.textContent=document.body.classList.contains('light')?'🌙':'🖥️';
});

// PRINT
document.getElementById('btn-print')?.addEventListener('click',()=>window.print());
