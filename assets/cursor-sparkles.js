(() => {
  const enabled = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const random = (a,b) => a + Math.random() * (b-a);
  let last = null, lastTime = 0, active = 0;
  let nextDistance = 13, nextDelay = 38;
  function sparkle(x,y,dx,dy) {
    if (active >= 12) return;
    const kind = Math.floor(Math.random()*3);
    const size = kind === 0 ? random(3,5) : kind === 1 ? random(9,12) : random(4,12);
    const yellow = Math.random() < .45;
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 12 12');
    svg.setAttribute('aria-hidden','true');
    Object.assign(svg.style,{position:'fixed',left:x+'px',top:y+'px',width:size+'px',height:size+'px',pointerEvents:'none',zIndex:'2147483647',overflow:'visible'});
    const cross = kind === 2;
    const shape = document.createElementNS(ns,cross?'path':'circle');
    if(cross) {
      shape.setAttribute('d','M1 6H11 M6 1V11');
      shape.setAttribute('stroke-linecap','round');
      shape.setAttribute('fill','none');
      shape.setAttribute('stroke',yellow?'#FFD000':'#EF5795');
      shape.setAttribute('stroke-width','2.2');
    } else {
      shape.setAttribute('cx','6');shape.setAttribute('cy','6');shape.setAttribute('r','4.5');
      shape.setAttribute('fill',kind === 1 ? 'none' : (yellow?'#FFD000':'#EF5795'));
      if(kind === 1) {
        shape.setAttribute('stroke',yellow?'#FFD000':'#EF5795');
        shape.setAttribute('stroke-width','1.7');
      }
    }
    svg.append(shape);document.body.append(svg);active++;
    const drift=random(5,12), side=random(-6,6);
    const animation=svg.animate([
      {opacity:1,transform:'translate(-50%,-50%) scale(1)'},
      {opacity:0,transform:`translate(calc(-50% + ${-dx*drift-dy*side}px),calc(-50% + ${-dy*drift+dx*side}px)) scale(.45)`}
    ],{duration:random(200,300),easing:'ease-out',fill:'forwards'});
    const cleanup=()=>{svg.remove();active--;};
    animation.onfinish=cleanup;animation.oncancel=cleanup;
  }
  window.addEventListener('pointermove',e=>{
    if(!enabled.matches||reduced.matches||e.pointerType!=='mouse'){last=null;return;}
    const x=e.clientX,y=e.clientY,t=performance.now();
    if(!last||t-lastTime>400){last={x,y};lastTime=t;return;}
    const vx=x-last.x,vy=y-last.y,d=Math.hypot(vx,vy);
    if(d<nextDistance||t-lastTime<nextDelay)return;
    const dx=vx/d,dy=vy/d,side=random(-9,9),back=random(8,16);
    sparkle(x-dx*back-dy*side,y-dy*back+dx*side,dx,dy);
    last={x,y};lastTime=t;
    nextDistance=random(9,17);nextDelay=random(29,47);
  },{passive:true,capture:true});
  document.addEventListener('pointerleave',()=>{last=null;});
})();
