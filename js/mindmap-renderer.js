/* MOON Q — interactive radial mind map renderer */
(function () {
  "use strict";
  const COLORS = ["#2878B8","#159A8C","#8B68C8","#D27B35","#C65370","#638B42","#B28A24","#477E91"];
  let activeController = null;
  const NS = "http://www.w3.org/2000/svg";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k,v]) => el.setAttribute(k, String(v)));
    if (parent) parent.appendChild(el);
    return el;
  }
  function getBranches(map) {
    if (Array.isArray(map.branches)) return map.branches.map((b,i) => ({
      title: b?.title || b?.label || "Axe " + (i+1),
      items: (Array.isArray(b?.items) ? b.items : []).map(v => typeof v === "string" ? v : (v?.title || v?.label || v?.text || "")).filter(Boolean)
    }));
    if (Array.isArray(map.nodes)) return map.nodes.map((n,i) => ({
      title: typeof n === "string" ? n : (n?.title || n?.label || n?.name || "Concept " + (i+1)),
      items: typeof n === "object" ? [n.description || n.content || ""].filter(Boolean) : []
    }));
    return [];
  }
  function nodeSize(title, detail, kind) {
    const probe=document.createElement("canvas").getContext("2d");
    const fontSize=kind==="branch"?17:15;
    probe.font="800 "+fontSize+"px Inter,Arial,sans-serif";
    const maxWidth=kind==="branch"?300:280, minWidth=kind==="branch"?170:150;
    const words=String(title||"").split(/\s+/);
    let lines=1, line="", widest=0;
    words.forEach(word=>{
      const next=line?line+" "+word:word;
      if(line && probe.measureText(next).width>maxWidth-30){widest=Math.max(widest,probe.measureText(line).width);lines++;line=word;}
      else line=next;
    });
    widest=Math.max(widest,probe.measureText(line).width);
    const width=Math.ceil(Math.max(minWidth,Math.min(maxWidth,widest+34)));
    const detailHeight=detail?19:0;
    const height=Math.max(kind==="branch"?76:62,Math.ceil(lines*(fontSize*1.35)+detailHeight+24));
    return {width,height};
  }
  function makeNode(svg, x, y, w, h, title, detail, color, kind, branchIndex) {
    const size=nodeSize(title,detail,kind);
    const fo = svgEl("foreignObject", {x:x-size.width/2,y:y-size.height/2,width:size.width,height:size.height,"data-branch":branchIndex,"data-kind":kind}, svg);
    const div = document.createElementNS("http://www.w3.org/1999/xhtml","div");
    div.className = "mq-radial-node mq-node-" + kind;
    div.style.setProperty("--node-color",color);
    const strong = document.createElementNS("http://www.w3.org/1999/xhtml","strong");
    strong.textContent = title; div.appendChild(strong);
    if (detail) {
      const small = document.createElementNS("http://www.w3.org/1999/xhtml","small");
      small.textContent = detail; div.appendChild(small);
    }
    fo.appendChild(div);
    return fo;
  }
  function edgePoint(from, to, box, inset) {
    const dx=to.x-from.x, dy=to.y-from.y;
    const hw=Math.max(1,box.width/2-(inset||0)), hh=Math.max(1,box.height/2-(inset||0));
    const scale=1/Math.max(Math.abs(dx)/hw,Math.abs(dy)/hh,0.0001);
    return {x:from.x+dx*scale,y:from.y+dy*scale};
  }
  function connect(svg, a, b, color, branchIndex, width) {
    const dx=b.x-a.x, dy=b.y-a.y;
    const bend=Math.min(90,Math.hypot(dx,dy)*.12);
    const nx=-dy/(Math.hypot(dx,dy)||1), ny=dx/(Math.hypot(dx,dy)||1);
    const d="M"+a.x+" "+a.y+" C"+(a.x+dx*.38+nx*bend)+" "+(a.y+dy*.38+ny*bend)+" "+(a.x+dx*.72+nx*bend)+" "+(a.y+dy*.72+ny*bend)+" "+b.x+" "+b.y;
    svgEl("path",{d,fill:"none",stroke:color,"stroke-width":width || 4,"stroke-linecap":"round","data-branch":branchIndex},svg);
  }
  function render(map, canvas, state, saveState) {
    const branches=getBranches(map);
    const n=Math.max(1,branches.length);
    const maxRows=Math.max(1,...branches.map(branch=>Math.ceil((branch.items||[]).length/2)));
    const rootRadius=n>1?Math.max(340,150+230/(2*Math.sin(Math.PI/n))):340;
    const leafRadius=rootRadius+360;
    const outerRadius=leafRadius+(maxRows-1)*230+210;
    const W=Math.ceil(outerRadius*2), H=Math.ceil(outerRadius*2), cx=W/2, cy=H/2;
    canvas.innerHTML="";
    const heading=document.createElement("div"); heading.className="mq-map-heading";
    const h=document.createElement("h3"); h.textContent=map.title || map.name || "Mind Map"; heading.appendChild(h);
    const count=document.createElement("span"); count.textContent=branches.length+" axes principaux"; heading.appendChild(count); canvas.appendChild(heading);

    const toolbar=document.createElement("div"); toolbar.className="mq-map-inline-controls";
    toolbar.innerHTML='<button type="button" data-action="minus" aria-label="Zoom arrière">−</button><span>Molette pour zoomer · Glisser pour déplacer</span><button type="button" data-action="plus" aria-label="Zoom avant">+</button><button type="button" data-action="fit">Centrer</button><button type="button" data-action="svg">SVG</button><button type="button" data-action="png">PNG</button>';
    canvas.appendChild(toolbar);
    const viewport=document.createElement("div"); viewport.className="mq-map-viewport"; canvas.appendChild(viewport);
    const stage=document.createElement("div"); stage.className="mq-map-stage"; viewport.appendChild(stage);
    stage.style.width=W+"px"; stage.style.height=H+"px";
    const svg=svgEl("svg",{viewBox:"0 0 "+W+" "+H,width:W,height:H,role:"img","aria-label":"Carte mentale "+(map.title || "")},stage);
    svg.classList.add("mq-radial-svg");
    svgEl("circle",{cx,cy,r:rootRadius+15,fill:"none",stroke:"#9eb1c0","stroke-width":1,"stroke-dasharray":"3 12",opacity:.35},svg);

    branches.forEach((branch,i)=>{
      const angle=-Math.PI/2+(Math.PI*2*i/n), color=COLORS[i%COLORS.length];
      const p={x:cx+Math.cos(angle)*rootRadius,y:cy+Math.sin(angle)*rootRadius};
      const items=branch.items||[];
      const sector=Math.PI*2/n;
      const leafOffset=Math.min(.25,sector*.32);
      items.forEach((item,j)=>{
        const row=Math.floor(j/2), column=j%2;
        const offset=items.length===1?0:(column===0?-leafOffset:leafOffset);
        const a=angle+offset, radius=leafRadius+row*230;
        const q={x:cx+Math.cos(a)*radius,y:cy+Math.sin(a)*radius};
        const branchBox=nodeSize(branch.title,items.length+" notions","branch");
        const leafBox=nodeSize(item,"","leaf");
        // Each child connector starts at the outer edge of its own parent branch.
        const start=edgePoint(p,q,branchBox,5);
        const end=edgePoint(q,p,leafBox,5);
        connect(svg,start,end,color,i,2.5);
        svgEl("circle",{cx:start.x,cy:start.y,r:3.5,fill:color,"data-branch":i},svg);
        makeNode(svg,q.x,q.y,leafBox.width,leafBox.height,item,"",color,"leaf",i);
      });
      const branchBox=nodeSize(branch.title,items.length+" notions","branch");
      const center={x:cx,y:cy};
      const start={x:cx+Math.cos(angle)*122,y:cy+Math.sin(angle)*122};
      const end=edgePoint(p,center,branchBox,5);
      connect(svg,start,end,color,i,5);
      const branchNode=makeNode(svg,p.x,p.y,branchBox.width,branchBox.height,branch.title,items.length+" notions",color,"branch",i);
      branchNode.style.cursor="pointer";
      branchNode.setAttribute("role","button");
      branchNode.setAttribute("tabindex","0");
      branchNode.setAttribute("aria-expanded","true");
    });

    const toggleBranch=branchNode=>{
      const i=branchNode.getAttribute("data-branch");
      const collapse=branchNode.dataset.collapsed!=="true";
      branchNode.dataset.collapsed=String(collapse);
      branchNode.setAttribute("aria-expanded",String(!collapse));
      svg.querySelectorAll('[data-branch="'+i+'"]').forEach(el=>{
        if(el!==branchNode)el.style.display=collapse?"none":"";
      });
      const branch=branches[Number(i)];
      const small=branchNode.querySelector("small");
      if(small)small.textContent=collapse?"Branche réduite":(branch?.items?.length||0)+" notions";
    };
    svg.querySelectorAll('foreignObject[data-kind="branch"]').forEach(branchNode=>{
      // Keep branch interaction out of the viewport's pan/pointer-capture handler.
      branchNode.addEventListener("pointerdown",event=>event.stopPropagation());
      branchNode.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        toggleBranch(branchNode);
      });
      branchNode.addEventListener("keydown",event=>{
        if(event.key==="Enter"||event.key===" "){
          event.preventDefault();
          event.stopPropagation();
          toggleBranch(branchNode);
        }
      });
    });
    const centerCircle=svgEl("circle",{cx,cy,r:122,"stroke-width":5},svg); centerCircle.classList.add("mq-map-center");
    const centerText=svgEl("text",{x:cx,y:cy-12,"text-anchor":"middle",fill:"#fff","font-size":25,"font-weight":800,"font-family":"Inter,Arial,sans-serif"},svg);
    const words=String(map.center || map.title || "Mind Map").split(/\s+/); let line="", lines=[];
    words.forEach(word=>{const next=line?line+" "+word:word;if(next.length>17 && line){lines.push(line);line=word;}else line=next;});
    if(line)lines.push(line);
    lines.slice(0,3).forEach((value,i)=>{const t=svgEl("tspan",{x:cx,dy:i===0?0:29},centerText);t.textContent=value;});
    const brand=svgEl("text",{x:cx,y:cy+65,"text-anchor":"middle","font-size":13,"font-weight":700,"letter-spacing":2},svg); brand.classList.add("mq-map-brand"); brand.textContent="MOON Q";

    let scale=Math.max(.35,Math.min(2.2,Number(state.mindMapZoom)||.65)), tx=0, ty=0;
    const pointers=new Map();
    let drag=null, pinch=null;
    const apply=()=>{stage.style.transform="translate("+tx+"px,"+ty+"px) scale("+scale+")";const label=document.getElementById("mindMapZoomLabel");if(label)label.textContent=Math.round(scale*100)+"%";};
    const localPoint=(clientX,clientY)=>{const rect=viewport.getBoundingClientRect();return {x:clientX-rect.left,y:clientY-rect.top};};
    const zoomAt=(delta,clientX,clientY)=>{
      const point=localPoint(clientX,clientY);
      const next=Math.max(.35,Math.min(2.2,scale+Number(delta||.1)));
      if(next===scale)return;
      const worldX=(point.x-tx)/scale, worldY=(point.y-ty)/scale;
      scale=next; tx=point.x-worldX*scale; ty=point.y-worldY*scale;
      state.mindMapZoom=scale;apply();
    };
    const zoom=delta=>{const rect=viewport.getBoundingClientRect();zoomAt(delta,rect.left+rect.width/2,rect.top+rect.height/2);};
    const fit=()=>{const w=viewport.clientWidth,h=viewport.clientHeight;scale=Math.min((w-24)/W,(h-24)/H,.85);tx=(w-W*scale)/2;ty=(h-H*scale)/2;state.mindMapZoom=scale;apply();};
    const pointerCenter=()=>{const values=Array.from(pointers.values());return {x:(values[0].x+values[1].x)/2,y:(values[0].y+values[1].y)/2};};
    const pointerDistance=()=>{const values=Array.from(pointers.values());return Math.hypot(values[0].x-values[1].x,values[0].y-values[1].y);};
    activeController={zoom,fit};
    requestAnimationFrame(fit);
    toolbar.addEventListener("click",event=>{
      const action=event.target.closest("button")?.dataset.action;
      if(action==="plus")zoom(.12);
      if(action==="minus")zoom(-.12);
      if(action==="fit")fit();
      if(action==="svg" || action==="png"){
        const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml;charset=utf-8"});
        const url=URL.createObjectURL(blob);
        if(action==="svg"){const a=document.createElement("a");a.href=url;a.download="MOON-Q-mind-map.svg";a.click();URL.revokeObjectURL(url);}
        else {const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=2400;c.height=1867;const ctx=c.getContext("2d");ctx.fillStyle="#f4f7fb";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="MOON-Q-mind-map.png";a.click();};img.onerror=()=>URL.revokeObjectURL(url);img.src=url;}
      }
    });
    viewport.addEventListener("wheel",event=>{
      event.preventDefault();
      zoomAt(event.deltaY<0?.08:-.08,event.clientX,event.clientY);
    },{passive:false});
    viewport.addEventListener("pointerdown",event=>{
      pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
      viewport.setPointerCapture(event.pointerId);
      if(pointers.size===1){
        if(!event.target.closest("foreignObject"))drag={x:event.clientX-tx,y:event.clientY-ty};
      }else if(pointers.size===2){
        drag=null;
        const center=pointerCenter(), point=localPoint(center.x,center.y);
        pinch={distance:Math.max(1,pointerDistance()),scale,worldX:(point.x-tx)/scale,worldY:(point.y-ty)/scale};
      }
    });
    viewport.addEventListener("pointermove",event=>{
      if(!pointers.has(event.pointerId))return;
      pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
      if(pointers.size>=2 && pinch){
        const center=pointerCenter(), point=localPoint(center.x,center.y);
        const next=Math.max(.35,Math.min(2.2,pinch.scale*pointerDistance()/pinch.distance));
        scale=next;tx=point.x-pinch.worldX*scale;ty=point.y-pinch.worldY*scale;
        state.mindMapZoom=scale;apply();
      }else if(drag && pointers.size===1){
        tx=event.clientX-drag.x;ty=event.clientY-drag.y;apply();
      }
    });
    const endPointer=event=>{
      pointers.delete(event.pointerId);
      if(pointers.size<2)pinch=null;
      if(pointers.size===1){
        const remaining=Array.from(pointers.values())[0];
        drag={x:remaining.x-tx,y:remaining.y-ty};
      }else drag=null;
      if(typeof saveState==="function")saveState();
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(type=>viewport.addEventListener(type,endPointer));
    window.zoomMindMap=delta=>{if(activeController){activeController.zoom(delta);state.mindMapZoom=scaleValue();saveState();}};
    window.resetMindMapZoom=()=>{if(activeController){activeController.fit();saveState();}};
    function scaleValue(){return Number(state.mindMapZoom)||1;}
  }
  window.renderProfessionalMindMapsView=function(allMaps,moduleName,state,saveState){
    const canvas=document.getElementById("mindMapCanvas"); if(!canvas)return;
    const maps=Array.isArray(allMaps)?allMaps:[];
    const select=document.getElementById("mindMapSelect");
    if(!maps.length){if(select)select.innerHTML='<option value="">Aucune Mind Map</option>';canvas.innerHTML='<div class="empty-state"><h3>Aucune Mind Map pour '+esc(moduleName)+'</h3></div>';return;}
    const id=(m,i)=>String(m?.id??"mindmap-"+i);
    let index=maps.findIndex((m,i)=>id(m,i)===String(state.selectedMindMapId||""));
    if(index<0){index=0;state.selectedMindMapId=id(maps[0],0);saveState();}
    if(select)select.innerHTML=maps.map((m,i)=>'<option value="'+esc(id(m,i))+'" '+(i===index?"selected":"")+'>'+esc(m.title||m.name||"Mind Map "+(i+1))+'</option>').join("");
    render(maps[index],canvas,state,saveState);
  };
})();