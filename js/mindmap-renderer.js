/* MOON Q radial mind map renderer */
(function(){
"use strict";
const colors=["#2878B8","#159A8C","#8B68C8","#D27B35","#C65370","#638B42","#B28A24","#477E91"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function node(svg,x,y,w,h,title,detail,color,kind,i){
 const fo=document.createElementNS("http://www.w3.org/2000/svg","foreignObject");
 fo.setAttribute("x",x-w/2);fo.setAttribute("y",y-h/2);fo.setAttribute("width",w);fo.setAttribute("height",h);
 fo.dataset.kind=kind;fo.dataset.branch=i;
 const d=document.createElementNS("http://www.w3.org/1999/xhtml","div");d.className="mq-radial-node mq-node-"+kind;d.style.setProperty("--node-color",color);
 const b=document.createElementNS("http://www.w3.org/1999/xhtml","strong");b.textContent=title;d.appendChild(b);
 if(detail){const s=document.createElementNS("http://www.w3.org/1999/xhtml","small");s.textContent=detail;d.appendChild(s);}
 fo.appendChild(d);svg.appendChild(fo);return fo;
}
function path(svg,a,b,color,i){
 const p=document.createElementNS("http://www.w3.org/2000/svg","path");
 const dx=b.x-a.x,dy=b.y-a.y;
 p.setAttribute("d","M"+a.x+" "+a.y+" C"+(a.x+dx*.4-dy*.04)+" "+(a.y+dy*.4+dx*.04)+" "+(a.x+dx*.7-dy*.04)+" "+(a.y+dy*.7+dx*.04)+" "+b.x+" "+b.y);
 p.setAttribute("fill","none");p.setAttribute("stroke",color);p.setAttribute("stroke-width","4");p.dataset.branch=i;svg.appendChild(p);
}
function branches(m){
 if(Array.isArray(m.branches))return m.branches.map((b,i)=>({title:b.title||b.label||"Axe "+(i+1),items:(b.items||[]).map(x=>typeof x==="string"?x:(x.title||x.label||x.text||"")).filter(Boolean)}));
 if(Array.isArray(m.nodes))return m.nodes.map((n,i)=>({title:typeof n==="string"?n:(n.title||n.label||"Concept "+(i+1)),items:[typeof n==="object"?(n.description||n.content||""):""].filter(Boolean)}));
 return [];
}
window.renderMindMapsView=function(){
 const canvas=document.getElementById("mindMapCanvas");if(!canvas)return;
 const mod=window.state?.selectedModule;
 const normalize=typeof normalizeModuleName==="function"?normalizeModuleName:(v)=>String(v||"").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"");
 const maps=(window.MOON_Q_DATA?.mindMaps||[]).filter(m=>normalize(m.module)===normalize(mod));
 const sel=document.getElementById("mindMapSelect");
 if(!maps.length){if(sel)sel.innerHTML='<option value="">Aucune Mind Map</option>';canvas.innerHTML='<div class="empty-state"><h3>Aucune Mind Map pour '+esc(mod)+'</h3></div>';return;}
 const id=m=>String(m.id||"");
 let ix=maps.findIndex(m=>id(m)===String(window.state.selectedMindMapId||""));
 if(ix<0){ix=0;window.state.selectedMindMapId=id(maps[0]);if(window.saveState)window.saveState();}
 const map=maps[ix],bs=branches(map),title=map.title||map.name||"Mind Map";
 if(sel)sel.innerHTML=maps.map((m,i)=>'<option value="'+esc(id(m))+'" '+(i===ix?"selected":"")+'>'+esc(m.title||m.name||"Mind Map "+(i+1))+'</option>').join("");
 canvas.innerHTML="";
 const head=document.createElement("div");head.className="mq-map-heading";head.innerHTML="<h3>"+esc(title)+"</h3><span>"+bs.length+" axes principaux</span>";canvas.appendChild(head);
 const controls=document.createElement("div");controls.className="mq-map-inline-controls";controls.innerHTML='<button data-a="minus">−</button><span>Molette pour zoomer · Glisser pour déplacer</span><button data-a="plus">+</button><button data-a="fit">Centrer</button><button data-a="svg">SVG</button><button data-a="png">PNG</button>';canvas.appendChild(controls);
 const view=document.createElement("div");view.className="mq-map-viewport";canvas.appendChild(view);
 const stage=document.createElement("div");stage.className="mq-map-stage";view.appendChild(stage);
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 1800 1400");svg.setAttribute("role","img");svg.setAttribute("aria-label","Carte mentale "+title);svg.classList.add("mq-radial-svg");stage.appendChild(svg);
 const cx=900,cy=700,r=290,rr=510,n=Math.max(1,bs.length);
 bs.forEach((b,i)=>{
  const a=-Math.PI/2+Math.PI*2*i/n,c=colors[i%colors.length],p={x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r};
  const items=b.items||[],spread=Math.min(.78,Math.max(.22,items.length*.11));
  items.forEach((item,j)=>{const off=items.length<2?0:(j-(items.length-1)/2)/(items.length-1)*spread,aa=a+off,q={x:cx+Math.cos(aa)*rr,y:cy+Math.sin(aa)*rr};path(svg,{x:cx+Math.cos(a)*145,y:cy+Math.sin(a)*95},q,c,i);node(svg,q.x,q.y,190,58,item,"",c,"leaf",i);});
  path(svg,{x:cx+Math.cos(a)*145,y:cy+Math.sin(a)*95},{x:p.x-Math.cos(a)*95,y:p.y-Math.sin(a)*35},c,i);
  const el=node(svg,p.x,p.y,220,82,b.title,items.length+" notions",c,"branch",i);
  el.style.cursor="pointer";el.addEventListener("click",()=>{const hide=el.dataset.closed!=="1";el.dataset.closed=hide?"1":"0";svg.querySelectorAll('[data-branch="'+i+'"]').forEach(x=>{if(x!==el)x.style.display=hide?"none":"";});const sm=el.querySelector("small");if(sm)sm.textContent=hide?"Branche réduite":items.length+" notions";});
 });
 const circle=document.createElementNS("http://www.w3.org/2000/svg","circle");circle.setAttribute("cx",cx);circle.setAttribute("cy",cy);circle.setAttribute("r",120);circle.setAttribute("fill","#14283b");circle.setAttribute("stroke","#64CCC5");circle.setAttribute("stroke-width","5");svg.appendChild(circle);
 const text=document.createElementNS("http://www.w3.org/2000/svg","text");text.setAttribute("x",cx);text.setAttribute("y",cy-8);text.setAttribute("text-anchor","middle");text.setAttribute("fill","white");text.setAttribute("font-size","24");text.setAttribute("font-weight","800");const centerWords=String(map.center||title).split(/\\s+/);let centerLine="";const centerLines=[];centerWords.forEach(word=>{const next=centerLine?centerLine+" "+word:word;if(next.length>16&&centerLine){centerLines.push(centerLine);centerLine=word;}else centerLine=next;});if(centerLine)centerLines.push(centerLine);centerLines.slice(0,3).forEach((line,i)=>{const t=document.createElementNS("http://www.w3.org/2000/svg","tspan");t.setAttribute("x",cx);t.setAttribute("dy",i===0?0:28);t.textContent=line;text.appendChild(t);});svg.appendChild(text);
 let scale=.55,tx=0,ty=0,drag=null;const apply=()=>{stage.style.transform="translate("+tx+"px,"+ty+"px) scale("+scale+")";stage.dataset.scale=scale;stage.dataset.tx=tx;stage.dataset.ty=ty;};
 const fit=()=>{const w=view.clientWidth,h=view.clientHeight;scale=Math.min((w-20)/1800,(h-20)/1400,.8);tx=(w-1800*scale)/2;ty=(h-1400*scale)/2;apply();if(window.state)window.state.mindMapZoom=scale;const label=document.getElementById("mindMapZoomLabel");if(label)label.textContent=Math.round(scale*100)+"%";};requestAnimationFrame(fit);
 window.zoomMindMap=function(delta){scale=Math.max(.3,Math.min(2,scale+Number(delta||.1)));apply();if(window.state)window.state.mindMapZoom=scale;const label=document.getElementById("mindMapZoomLabel");if(label)label.textContent=Math.round(scale*100)+"%";if(window.saveState)window.saveState();};
 window.resetMindMapZoom=function(){fit();const label=document.getElementById("mindMapZoomLabel");if(label)label.textContent=Math.round(scale*100)+"%";if(window.saveState)window.saveState();};
 window.applyMindMapZoom=function(){const label=document.getElementById("mindMapZoomLabel");if(label)label.textContent=Math.round(scale*100)+"%";};
 controls.addEventListener("click",e=>{const a=e.target.dataset.a;if(a==="plus")scale=Math.min(2,scale+.12);if(a==="minus")scale=Math.max(.3,scale-.12);if(a==="fit")fit();if(a==="svg"){const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="MOON-Q-mind-map.svg";link.click();URL.revokeObjectURL(url);}
 if(a==="png"){const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}),url=URL.createObjectURL(blob),img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=2400;c.height=1867;const ctx=c.getContext("2d");ctx.fillStyle="#f4f7fb";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);const link=document.createElement("a");link.download="MOON-Q-mind-map.png";link.href=c.toDataURL("image/png");link.click();};img.onerror=()=>URL.revokeObjectURL(url);img.src=url;}apply();});
 view.addEventListener("wheel",e=>{e.preventDefault();scale=Math.max(.3,Math.min(2,scale+(e.deltaY<0?.08:-.08)));apply();},{passive:false});
 view.addEventListener("pointerdown",e=>{if(e.target.closest("foreignObject"))return;drag={x:e.clientX-tx,y:e.clientY-ty};view.setPointerCapture(e.pointerId);});
 view.addEventListener("pointermove",e=>{if(drag){tx=e.clientX-drag.x;ty=e.clientY-drag.y;apply();}});
 ["pointerup","pointercancel"].forEach(ev=>view.addEventListener(ev,()=>drag=null));
};
})();
