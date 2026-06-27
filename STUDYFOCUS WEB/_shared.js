/* ═══════════════════════════════════════
   SHARED JS — cursor, ripple, sparks, toast
═══════════════════════════════════════ */
(function(){
  /* CURSOR */
  const cur=document.getElementById('cur');
  const ring=document.getElementById('cur-ring');
  if(!cur||!ring)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    cur.style.left=mx+'px';cur.style.top=my+'px';
    const d=document.createElement('div');const sz=3+Math.random()*5;
    d.className='trail';
    Object.assign(d.style,{left:mx+'px',top:my+'px',width:sz+'px',height:sz+'px',
      background:`hsl(${220+Math.random()*80},80%,62%)`,
      marginLeft:(-sz/2)+'px',marginTop:(-sz/2)+'px'});
    document.body.appendChild(d);setTimeout(()=>d.remove(),800);
  });
  (function loop(){
    rx+=(mx-rx)*.12;ry+=(my-ry)*.12;
    ring.style.left=rx+'px';ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,input,textarea,select,.av-opt,.btn').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.classList.add('big');ring.classList.add('big');});
    el.addEventListener('mouseleave',()=>{cur.classList.remove('big');ring.classList.remove('big');});
  });

  /* CLICK RIPPLE + BURST */
  document.addEventListener('click',e=>{doRipple(e.clientX,e.clientY);burst(e.clientX,e.clientY,10);});
  document.addEventListener('touchstart',e=>{
    const t=e.touches[0];doRipple(t.clientX,t.clientY);burst(t.clientX,t.clientY,8);
  },{passive:true});

  /* SPARKS */
  const bg=document.getElementById('sparks');
  if(bg){
    const cols=['#6366f1','#8b5cf6','#ec4899','#10b981','#f59e0b','#3ab54a','#60a5fa'];
    for(let i=0;i<40;i++){
      const o=document.createElement('div');
      const sz=2+Math.random()*6,dur=12+Math.random()*22,del=Math.random()*22;
      const col=cols[i%cols.length];
      Object.assign(o.style,{left:Math.random()*100+'%',width:sz+'px',height:sz+'px',
        background:col,borderRadius:'50%',boxShadow:`0 0 ${sz*3}px ${col}`,
        animationDuration:dur+'s',animationDelay:del+'s'});
      o.classList.add('spark');bg.appendChild(o);
    }
  }
})();

function doRipple(x,y){
  const r=document.createElement('div');r.className='ripple';
  r.style.left=x+'px';r.style.top=y+'px';
  document.body.appendChild(r);setTimeout(()=>r.remove(),750);
}

function burst(x,y,n=12){
  const cols=['#6366f1','#8b5cf6','#ec4899','#10b981','#f59e0b','#3ab54a','#60a5fa','#fff'];
  for(let i=0;i<n;i++){
    const p=document.createElement('div');
    const ang=Math.random()*360,vel=50+Math.random()*130;
    const dx=Math.cos(ang*Math.PI/180)*vel,dy=Math.sin(ang*Math.PI/180)*vel;
    const sz=3+Math.random()*9,col=cols[i%cols.length];
    Object.assign(p.style,{position:'fixed',left:x+'px',top:y+'px',
      width:sz+'px',height:sz+'px',borderRadius:'50%',background:col,
      boxShadow:`0 0 ${sz*2}px ${col}`,pointerEvents:'none',zIndex:9995,
      transition:'transform .8s cubic-bezier(.22,1,.36,1),opacity .8s',opacity:'1'});
    document.body.appendChild(p);
    requestAnimationFrame(()=>{
      p.style.transform=`translate(${dx}px,${dy}px) scale(0) rotate(${Math.random()*360}deg)`;
      p.style.opacity='0';
    });
    setTimeout(()=>p.remove(),850);
  }
}

function showToast(m,d=3200){
  const t=document.getElementById('toast');if(!t)return;
  t.textContent=m;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),d);
}
