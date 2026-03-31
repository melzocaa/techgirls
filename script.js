const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');
let W, H;
function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const PC = ['rgba(255,0,166,','rgba(201,137,201,','rgba(246,208,235,','rgba(201,137,201,'];
const petals = Array.from({length:50},()=>({
  x: Math.random()*1800, y: Math.random()*1800,
  r: Math.random()*3+1.5,
  dx: (Math.random()-0.5)*0.4, dy: Math.random()*0.45+0.15,
  op: Math.random()*0.14+0.03,
  c: PC[Math.floor(Math.random()*PC.length)],
  w: Math.random()*Math.PI*2, ws: (Math.random()-0.5)*0.018
}));

function draw(){
  ctx.clearRect(0,0,W,H);
  petals.forEach(p=>{
    p.w+=p.ws; p.x+=p.dx+Math.sin(p.w)*0.28; p.y+=p.dy;
    if(p.y>H+16){p.y=-16;p.x=Math.random()*W;}
    if(p.x<-16)p.x=W+16; if(p.x>W+16)p.x=-16;
    ctx.save(); ctx.translate(p.x%W,p.y%H); ctx.rotate(p.w);
    ctx.beginPath(); ctx.ellipse(0,0,p.r,p.r*1.7,0,0,Math.PI*2);
    ctx.fillStyle=p.c+p.op+')'; ctx.fill(); ctx.restore();
  });
  requestAnimationFrame(draw);
}
draw();

// REVEAL
const reveals = document.querySelectorAll('.reveal');
new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.1}).observe ? (()=>{ const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.1}); reveals.forEach(r=>io.observe(r)); })() : reveals.forEach(r=>r.classList.add('visible'));

// HAMBURGER
function toggleMenu(){ document.getElementById('navLinks').classList.toggle('open'); }
document.querySelectorAll('.nav-links a').forEach(a=>{
  a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open'));
});