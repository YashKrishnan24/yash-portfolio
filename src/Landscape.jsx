import React,{useEffect,useRef} from 'react';

// Terrain is drawn in horizontal illuminated cross-sections. Pointer movement shifts the viewpoint.
export function Landscape({dawn,reduced}){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current,ctx=el.getContext('2d');
  if(!ctx)return;
  let target=0,offset=0,frame=0;
  const palette=dawn?['#2d354b','#9b7383','#ffbd86','#fff1bb','#ffb57f','#887eae']:['#201e35','#60415c','#fb7751','#ffb474','#e48275','#8e78ab'];
  function draw(){
   frame=0;offset+=(target-offset)*.18;
   const w=el.clientWidth,h=el.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
   if(!w||!h)return;
   if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);}
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const cx=w*(w<600?.67:.76)+offset*w*.024, cy=h*(w<600?.52:.38);
   const sky=ctx.createRadialGradient(cx,cy,0,cx,cy,w*.69);
   sky.addColorStop(0,palette[1]);sky.addColorStop(.59,palette[0]);sky.addColorStop(1,'#181927');
   ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
   for(let i=1;i<160;i++){const x=((i*7919)%997)/997*w,y=((i*353)%601)/601*h*.77;ctx.fillStyle='rgba(255,239,208,'+(.18+(i%6)*.075)+')';ctx.fillRect(x,y,i%5===0?2:1,1.5);}
   const radius=Math.min(w*.175,h*.275);
   ctx.save();ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.clip();
   const sun=ctx.createLinearGradient(0,cy-radius,0,cy+radius);sun.addColorStop(0,palette[3]);sun.addColorStop(1,palette[2]);ctx.fillStyle=sun;ctx.fillRect(cx-radius,cy-radius,radius*2,radius*2);
   for(let y=cy-radius;y<cy+radius;y+=5){ctx.fillStyle='rgba(44,28,50,.27)';ctx.fillRect(cx-radius,y,2*radius,1);}
   ctx.restore();
   for(let i=0;i<64;i++){
    const t=i/63;ctx.beginPath();
    for(let x=-4;x<=w+5;x+=4){const u=x/w+offset*.012*(1-t),freq=4.7;
     const summit=Math.exp(-Math.pow((u-.68-t*.39)/(.13+t*.03),2))*.24+Math.exp(-Math.pow((u-.96+t*.2)/.15,2))*.24;
     const waves=Math.sin(u*freq+t*4)*.062+Math.sin(u*14-t*5)*.031+Math.sin(u*29+t*9)*.015+Math.sin(u*62+t*12)*.005;
     const y=h*(.65+t*.56-summit+waves);if(x===-4)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.lineTo(w+5,h+3);ctx.lineTo(-4,h+3);ctx.closePath();
    ctx.fillStyle=t<.32?'#40354d':t<.62?'#302d45':'#26263b';ctx.fill();
    ctx.strokeStyle=i%7===0?palette[3]:i%3===0?palette[5]:palette[4];ctx.globalAlpha=.9-t*.35;ctx.lineWidth=i%7===0?1.4:.85;ctx.stroke();ctx.globalAlpha=1;
   }
   if(Math.abs(target-offset)>.008)frame=requestAnimationFrame(draw);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  function move(e){if(reduced)return;const box=el.getBoundingClientRect();target=(e.clientX-box.left)/box.width*2-1;schedule();}
  function reset(){target=0;schedule();}
  const area=el.parentElement;
  const observer=new ResizeObserver(schedule);observer.observe(el);area.addEventListener('pointermove',move);area.addEventListener('pointerleave',reset);schedule();
  return()=>{observer.disconnect();cancelAnimationFrame(frame);area.removeEventListener('pointermove',move);area.removeEventListener('pointerleave',reset);};
 },[dawn,reduced]);
 return <canvas ref={ref} className="land" aria-hidden="true"/>;
}
