/* MOON Q — accessible vertical mind maps */
(function(){
"use strict";
const COLORS=["#2878B8","#159A8C","#8B68C8","#D27B35","#C65370","#638B42","#B28A24","#477E91"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const textOf=v=>typeof v==="string"?v:String(v?.title||v?.label||v?.text||v?.content||v?.description||"");
function getBranches(map){const raw=Array.isArray(map?.branches)?map.branches:Array.isArray(map?.nodes)?map.nodes:[];return raw.map((b,i)=>({title:String(typeof b==="string"?b:(b?.title||b?.label||b?.name||"Concept "+(i+1))),items:(Array.isArray(b?.items)?b.items:(Array.isArray(b?.children)?b.children:[])).map(textOf).filter(Boolean)}));}
function shortLabel(value,max){let s=String(value||"").replace(/\s+/g," ").trim().split(/\n|[؛;]\s|(?<=[.!?])\s/)[0].trim().replace(/^[•\-–—\d.)\s]+/,"");if(s.length>max)s=s.slice(0,max-1).replace(/\s+\S*$/,"")+"…";return s||"Concept";}
function mapKey(map){return String(map?.id??map?.title??map?.name??"mindmap");}
function make(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;}
function render(map,canvas,state,saveState){
if(!state.mindMapCollapsed||typeof state.mindMapCollapsed!=="object")state.mindMapCollapsed={};
if(!state.mindMapQuiz||typeof state.mindMapQuiz!=="object")state.mindMapQuiz={};
if(!state.mindMapRevealed||typeof state.mindMapRevealed!=="object")state.mindMapRevealed={};
const branches=getBranches(map),key=mapKey(map),collapsed=state.mindMapCollapsed[key]||{},revealed=state.mindMapRevealed[key]||{};
let quiz=Boolean(state.mindMapQuiz[key]);canvas.innerHTML="";canvas.classList.add("mq-mindmap-v2");
const heading=make("div","mq-map-heading-v2"),copy=make("div","mq-map-heading-copy");
copy.append(make("h3","",map.title||map.name||"Mind Map"),make("p","",map.center||"Révision visuelle — idées essentielles"));
heading.append(copy,make("span","mq-map-count",branches.length+" idées principales"));canvas.append(heading);
const toolbar=make("div","mq-map-toolbar"),zg=make("div","mq-map-toolgroup"),ag=make("div","mq-map-toolgroup");
function tool(group,action,label,primary){const b=make("button",primary?"mq-tool mq-tool-primary":"mq-tool",label);b.type="button";b.dataset.action=action;b.setAttribute("aria-label",label);group.append(b);}
tool(zg,"minus","−");const zoomLabel=make("span","mq-zoom-value","100%");zg.append(zoomLabel);tool(zg,"plus","+");
[["fit","Ajuster"],["quiz","Quiz me"],["fullscreen","Plein écran"],["png","PNG"],["pdf","PDF"],["svg","SVG"]].forEach(x=>tool(ag,x[0],x[1],x[0]==="quiz"));
toolbar.append(zg,ag);canvas.append(toolbar);
const links=make("div","mq-map-links");
[["cat","Ouvrir la CAT"],["qcm","Aller au QCM"]].forEach(([section,label])=>{const b=make("button","mq-map-link",label);b.type="button";b.addEventListener("click",()=>{if(section==="cat"&&map.sourceCatId&&typeof window.selectCatItem==="function")window.selectCatItem(map.sourceCatId);if(typeof window.switchModuleSection==="function")window.switchModuleSection(section);});links.append(b);});
canvas.append(links);
const tree=make("div","mq-vertical-tree"),root=make("div","mq-tree-root",map.center||map.title||"Sujet principal"),list=make("div","mq-tree-branches");tree.append(root,list);
branches.forEach((branch,i)=>{
const color=COLORS[i%COLORS.length],id=String(i),closed=collapsed[id]!==false,section=make("section","mq-tree-branch"+(closed?" is-collapsed":""));
section.style.setProperty("--branch-color",color);
const head=make("div","mq-tree-branch-head"),toggle=make("button","mq-tree-toggle"),marker=make("span","mq-tree-marker",closed?"+":"−");
toggle.type="button";toggle.setAttribute("aria-expanded",String(!closed));toggle.setAttribute("aria-controls","mq-branch-items-"+i);
toggle.append(marker,make("span","mq-tree-title",shortLabel(branch.title,86)),make("span","mq-tree-item-count",branch.items.length+" points"));head.append(toggle);
const children=make("div","mq-tree-items");children.id="mq-branch-items-"+i;children.hidden=closed;
branch.items.forEach((item,j)=>{
const card=make("article","mq-tree-leaf"),reveal=make("button","mq-tree-leaf-button"),shown=Boolean(revealed[i+"-"+j]);
reveal.type="button";reveal.setAttribute("aria-expanded",String(!quiz||shown));reveal.append(make("span","mq-leaf-dot"),make("span","mq-leaf-label",quiz&&!shown?"اضغط لإظهار الإجابة":shortLabel(item,104)));
if(quiz&&!shown){card.classList.add("is-hidden-answer");card.append(reveal);}
else{
const full=make("p","mq-leaf-full",item);if(item.length>130)full.classList.add("mq-leaf-long");
card.append(reveal,full);
reveal.addEventListener("click",()=>{if(quiz){revealed[i+"-"+j]=!revealed[i+"-"+j];state.mindMapRevealed[key]=revealed;saveState();render(map,canvas,state,saveState);}else{full.classList.toggle("is-expanded");}});
}
if(quiz&&!shown)reveal.addEventListener("click",()=>{revealed[i+"-"+j]=true;state.mindMapRevealed[key]=revealed;saveState();render(map,canvas,state,saveState);});
children.append(card);
});
toggle.addEventListener("click",()=>{const next=section.classList.toggle("is-collapsed");children.hidden=next;marker.textContent=next?"+":"−";toggle.setAttribute("aria-expanded",String(!next));collapsed[id]=next;state.mindMapCollapsed[key]=collapsed;saveState();});
section.append(head,children);list.append(section);
});
canvas.append(tree);
const applyZoom=value=>{state.mindMapZoom=Math.max(.7,Math.min(1.6,Math.round(value*10)/10));canvas.style.setProperty("--mq-map-zoom",state.mindMapZoom);zoomLabel.textContent=Math.round(state.mindMapZoom*100)+"%";saveState();};
applyZoom(Number(state.mindMapZoom)||1);if(quiz)toolbar.querySelector('[data-action="quiz"]').classList.add("is-active");
toolbar.addEventListener("click",async e=>{
const b=e.target.closest("button[data-action]");if(!b)return;const a=b.dataset.action;
if(a==="plus")applyZoom(state.mindMapZoom+.1);if(a==="minus")applyZoom(state.mindMapZoom-.1);if(a==="fit")applyZoom(1);
if(a==="quiz"){quiz=!quiz;state.mindMapQuiz[key]=quiz;state.mindMapRevealed[key]={};saveState();render(map,canvas,state,saveState);}
if(a==="fullscreen"){try{if(!document.fullscreenElement)await canvas.requestFullscreen();else await document.exitFullscreen();}catch(err){console.warn("Fullscreen unavailable",err);}}
if(["svg","png","pdf"].includes(a))exportMap(map,branches,a);
});
}
function wrapLines(text,max){const words=String(text||"").split(/\s+/),lines=[];let line="";words.forEach(w=>{if(line&&(line+" "+w).length>max){lines.push(line);line=w;}else line+=(line?" ":"")+w;});if(line)lines.push(line);return lines;}
function exportSvg(map,branches){
const width=1100,pad=64,rootH=90,gap=28,headH=64,leafGap=12;
const hs=branches.map(b=>18+headH+b.items.reduce((n,item)=>n+Math.max(58,wrapLines(item,92).length*22+24)+leafGap,0)+18);
const height=pad*2+rootH+36+hs.reduce((a,b)=>a+b,0)+Math.max(0,branches.length-1)*gap;
let y=pad,out='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><rect width="100%" height="100%" fill="#f4f7fb"/><style>text{font-family:Arial,sans-serif;fill:#183044}.root{fill:#172f43}.rootText{fill:#fff;font-size:27px;font-weight:700}.branchText{font-size:22px;font-weight:700}.leaf{fill:#fff;stroke:#d4e0e9;stroke-width:1.5}.leafText{font-size:16px}.brand{fill:#2878b8;font-size:13px;font-weight:700;letter-spacing:2px}</style>';
out+='<rect x="80" y="'+y+'" width="940" height="'+rootH+'" rx="24" class="root"/><text x="550" y="'+(y+55)+'" text-anchor="middle" class="rootText">'+esc(map.center||map.title||"Mind Map")+'</text>';y+=rootH+36;
branches.forEach((branch,i)=>{const color=COLORS[i%COLORS.length],h=hs[i];out+='<rect x="80" y="'+y+'" width="940" height="'+h+'" rx="20" fill="#fff" stroke="'+color+'" stroke-width="3"/><text x="112" y="'+(y+57)+'" class="branchText" fill="'+color+'">'+esc(branch.title)+'</text>';let ly=y+18+headH;
branch.items.forEach(item=>{const lines=wrapLines(item,92),bh=Math.max(58,lines.length*22+24);out+='<rect x="112" y="'+ly+'" width="876" height="'+bh+'" rx="12" class="leaf"/>';lines.forEach((line,k)=>{out+='<text x="136" y="'+(ly+34+k*22)+'" class="leafText">'+esc(line)+'</text>';});ly+=bh+leafGap;});y+=h+gap;});
out+='<text x="550" y="'+(height-24)+'" text-anchor="middle" class="brand">MOON Q</text></svg>';return out;
}
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
async function exportMap(map,branches,kind){
const svg=exportSvg(map,branches),name=(String(map.title||"mind-map").replace(/[^\w\-]+/g,"-").slice(0,70)||"mind-map");
if(kind==="svg"){download(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}),name+".svg");return;}
if(kind==="pdf"){const url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"})),win=window.open("","_blank");if(!win){URL.revokeObjectURL(url);alert("Autorisez les fenêtres contextuelles pour exporter en PDF.");return;}win.document.write('<!doctype html><html><head><title>'+esc(map.title||"Mind Map")+'</title><style>@page{size:A4;margin:10mm}body{margin:0}img{width:100%;height:auto}</style></head><body><img src="'+url+'" onload="setTimeout(()=>window.print(),300)"></body></html>');win.document.close();setTimeout(()=>URL.revokeObjectURL(url),60000);return;}
const url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));
try{const img=new Image();img.src=url;await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;});const parser=new DOMParser(),doc=parser.parseFromString(svg,"image/svg+xml"),root=doc.documentElement,w=Number(root.getAttribute("width")),h=Number(root.getAttribute("height")),scale=Math.min(2,3000/w),c=document.createElement("canvas");c.width=Math.round(w*scale);c.height=Math.round(h*scale);const ctx=c.getContext("2d");ctx.fillStyle="#f4f7fb";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);const blob=await new Promise(res=>c.toBlob(res,"image/png"));if(!blob)throw Error("PNG conversion failed");download(blob,name+".png");}catch(err){console.error("PNG export failed",err);alert("تعذر إنشاء PNG. جرّب SVG أو PDF.");}finally{URL.revokeObjectURL(url);}
}
window.renderProfessionalMindMapsView=function(maps,moduleName,state,saveState){
const canvas=document.getElementById("mindMapCanvas");if(!canvas)return;maps=Array.isArray(maps)?maps:[];const select=document.getElementById("mindMapSelect");
if(!maps.length){if(select)select.innerHTML='<option value="">Aucune Mind Map</option>';canvas.innerHTML='<div class="empty-state"><h3>Aucune Mind Map pour '+esc(moduleName)+'</h3><p>Les cartes seront ajoutées depuis les fiches CAT de ce module.</p></div>';return;}
const id=(m,i)=>String(m?.id??"mindmap-"+i);let index=maps.findIndex((m,i)=>id(m,i)===String(state.selectedMindMapId||""));
if(index<0){index=0;state.selectedMindMapId=id(maps[0],0);saveState();}
if(select)select.innerHTML=maps.map((m,i)=>'<option value="'+esc(id(m,i))+'" '+(i===index?"selected":"")+'>'+esc(m.title||m.name||"Mind Map "+(i+1))+'</option>').join("");
render(maps[index],canvas,state,saveState);
};
})();