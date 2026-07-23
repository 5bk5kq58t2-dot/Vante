
// V8.5 — precision cursor and liquid-glass navigation
(function(){
 if(matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  const c=document.createElement("div");c.className="v-cursor";c.innerHTML='<div class="v-cursor-ring"></div><div class="v-cursor-core">V</div>';document.body.appendChild(c);
  let tx=-100,ty=-100,x=-100,y=-100;
  addEventListener("mousemove",e=>{tx=e.clientX-21;ty=e.clientY-21});
  function tick(){x+=(tx-x)*.18;y+=(ty-y)*.18;c.style.transform=`translate3d(${x}px,${y}px,0)`;requestAnimationFrame(tick)}tick();
  document.addEventListener("mouseover",e=>{if(e.target.closest("a,button,input,select,.card,.choice"))c.classList.add("hover")});
  document.addEventListener("mouseout",e=>{if(e.target.closest("a,button,input,select,.card,.choice"))c.classList.remove("hover")});
  document.addEventListener("mousedown",()=>c.classList.add("press"));document.addEventListener("mouseup",()=>c.classList.remove("press"));
 }
 const t=document.createElement("div");t.className="liquid-transition";t.innerHTML='<div class="liquid-blob"></div><div class="liquid-sheen"></div>';document.body.appendChild(t);
 let lastX=innerWidth/2,lastY=innerHeight/2;addEventListener("pointermove",e=>{lastX=e.clientX;lastY=e.clientY},{passive:true});
 document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||a.target==="_blank")return;
  const h=a.getAttribute("href");if(!h||h.startsWith("#")||h.startsWith("javascript:")||h.startsWith("mailto:")||h.startsWith("tel:"))return;
  if(!h.includes(".html"))return;
  e.preventDefault();t.style.setProperty("--lx",lastX+"px");t.style.setProperty("--ly",lastY+"px");t.classList.add("active");
  setTimeout(()=>location.href=h,720);
 },true);
 const targets=document.querySelectorAll("section:not(.home-hero),.card,.dash-card,.checkout-section,.bag-line");
 targets.forEach(el=>el.classList.add("glass-reveal"));
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in-view");io.unobserve(x.target)}}),{threshold:.08,rootMargin:"0px 0px -5% 0px"});
 targets.forEach(el=>io.observe(el));
})();
