/* MOON Q — accessible vertical mind maps */
(function(){
"use strict";
const COLORS=["#2878B8","#159A8C","#8B68C8","#D27B35","#C65370","#638B42","#B28A24","#477E91"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const textOf=v=>typeof v==="string"?v:String(v?.title||v?.label||v?.text||v?.content||v?.description||"");
function getBranches(map){
const cats=Array.isArray(window.MOON_Q_DATA?.cat)?window.MOON_Q_DATA.cat:[];
const normalize=s=>String(s||"").toLowerCase().replace(/^cat\s*/,"").replace(/^\d+\.?\s*/,"").replace(/[^a-z0-9À-ÿ]+/g," ").trim();
const mapNames=[map?.center,map?.title,map?.name].map(normalize).filter(Boolean);
const source=cats.find(c=>c&&map?.sourceCatId&&String(c.id)===String(map.sourceCatId))
||cats.find(c=>c&&mapNames.some(n=>n.includes(normalize(c.title))||normalize(c.title).includes(n)));
if(source&&Array.isArray(source.steps)&&source.steps.length){
const result=source.steps.map((step,i)=>({title:String(step?.label||step?.title||step?.name||"Section "+(i+1)),items:(Array.isArray(step?.points)?step.points:[]).map(textOf).filter(Boolean)}));
if(String(source.id)==="neuro-cat-cephalees"&&source.redFlags){const details=String(source.redFlags).split(":").slice(1).join(":").split(",").map(s=>s.trim()).filter(Boolean);if(details.length)result.unshift({title:"Diagnostics à évoquer devant une céphalée douteuse",items:details});}
return result;
}
const raw=Array.isArray(map?.branches)?map.branches:Array.isArray(map?.nodes)?map.nodes:[];
return raw.map((b,i)=>({title:String(typeof b==="string"?b:(b?.title||b?.label||b?.name||b?.step||b?.heading||b?.category||"Section "+(i+1))),items:(Array.isArray(b?.items)?b.items:(Array.isArray(b?.children)?b.children:(Array.isArray(b?.points)?b.points:[]))).map(textOf).filter(Boolean)}));
}
function groupBranchItems(items){
const intro=[],groups=[];let current=null;
items.forEach((raw,index)=>{
const value=String(raw||"").trim();if(!value)return;
if(/^•\s*/.test(value)){current={title:value.replace(/^•\s*/,""),items:[]};groups.push(current);}
else if(current&&/^[–—·-]\s*/.test(value)){current.items.push({text:value.replace(/^[–—·-]\s*/,""),index});}
else if(current){current.items.push({text:value,index});}
else intro.push({text:value,index});
});
return {intro,groups};
}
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
[["fit","Ajuster"],["quiz","Quiz me"],["fullscreen","Plein écran"]].forEach(x=>tool(ag,x[0],x[1],x[0]==="quiz"));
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
const grouped=groupBranchItems(branch.items);
const renderPoint=(item,index,parent=children)=>{
const card=make("article","mq-tree-leaf"),shown=Boolean(revealed[i+"-"+index]);
if(quiz&&!shown){
card.classList.add("is-hidden-answer");
const reveal=make("button","mq-tree-leaf-button","اضغط لإظهار الإجابة");
reveal.type="button";reveal.setAttribute("aria-expanded","false");
reveal.addEventListener("click",()=>{revealed[i+"-"+index]=true;state.mindMapRevealed[key]=revealed;saveState();render(map,canvas,state,saveState);});
card.append(reveal);
}else{
const full=make("p","mq-leaf-full",item);
if(item.length>130)full.classList.add("mq-leaf-long");
if(quiz)full.classList.add("mq-leaf-answer");
full.addEventListener("click",()=>{if(full.classList.contains("mq-leaf-long"))full.classList.toggle("is-expanded");});
card.append(full);
}
parent.append(card);
};
grouped.intro.forEach(entry=>renderPoint(entry.text,entry.index));
grouped.groups.forEach((group,g)=>{
const wrap=make("section","mq-leaf-group");
wrap.append(make("h4","mq-leaf-group-title",group.title));
group.items.forEach(entry=>renderPoint(entry.text,entry.index,wrap));
children.append(wrap);
});
if(!grouped.intro.length&&!grouped.groups.length&&branch.items.length===0){
children.append(make("p","mq-leaf-empty","Aucun point disponible dans cette section."));
};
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
});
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