const categories = [
"Invitation","Wedding","Birthday","Engagement","Anniversary","Baby Shower","Naming Ceremony","Graduation","Housewarming","Shradhanjali",
"Funeral","Puja","Festival","Diwali","Holi","Navratri","Christmas","New Year","Eid","Business",
"Business Card","Logo","Social Media","Instagram Post","YouTube Thumbnail","Facebook Cover","Advertisement","Sale Poster","Product Promotion","Restaurant Menu",
"Event Poster","Concert","Sports","Cricket","Education","School Event","Certificate","Resume","Portfolio","Thank You Card",
"Save the Date","Reception","Retirement","Baby Announcement","Gender Reveal","Travel","Motivational Quotes","Real Estate","Fashion","General Poster"
];
const palettes = [
{bg:"#f3e5d5",fg:"#76513d",accent:"#bd8b5b"},{bg:"#e6edf2",fg:"#304c60",accent:"#7999aa"},
{bg:"#f2e1e5",fg:"#7b4555",accent:"#c58b9b"},{bg:"#e5eadf",fg:"#435b45",accent:"#9aa77e"},
{bg:"#eee7f4",fg:"#5c496d",accent:"#a18ab9"},{bg:"#f6edc9",fg:"#725d27",accent:"#c6a74b"},
{bg:"#e8e1d7",fg:"#4e453d",accent:"#a38a70"},{bg:"#e6e3ef",fg:"#44406a",accent:"#8982bb"},
{bg:"#f4e3d0",fg:"#8a5035",accent:"#d49b6d"},{bg:"#e0ece9",fg:"#315b55",accent:"#76a69a"}
];
const titles = ["A day to remember","You're invited","Celebrate together","With love & joy","A special occasion","Save the date","Join our celebration","A beautiful beginning","Forever in our hearts","Let's make memories","A heartfelt gathering","Mark the moment","A wonderful day","Together is better","An occasion to cherish","Warm wishes","A special announcement","Celebrate the moment","With gratitude","A timeless celebration","Come celebrate","A moment to treasure","The celebration begins","Made with love","A day of joy"];
const subtitles = ["YOU ARE CORDIALLY INVITED","A SPECIAL ANNOUNCEMENT","WITH LOVE & WARM WISHES","PLEASE JOIN US","SAVE THE DATE","A MOMENT TO REMEMBER","CELEBRATING TOGETHER"];
const patterns = ["ornament","dots","stripes","plain"];
let activeCategory="All", currentTemplate=null, selected=null, customCount=0;
const $=id=>document.getElementById(id);
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}
const templates=categories.flatMap((cat,ci)=>Array.from({length:25},(_,i)=>{
 const p=palettes[(ci*3+i)%palettes.length];
 return {id:`${slug(cat)}-${String(i+1).padStart(2,"0")}`,category:cat,index:i+1,title:`${cat} Design ${i+1}`,headline:titles[(ci*7+i)%titles.length],kicker:subtitles[(ci+i)%subtitles.length],palette:p,pattern:patterns[(ci+i)%patterns.length],layout:(ci+i)%5};
}));
function renderChips(){
 const wrap=$("categoryChips");wrap.innerHTML="";
 ["All",...categories].forEach(cat=>{const b=document.createElement("button");b.className="chip"+(activeCategory===cat?" active":"");b.textContent=cat;b.onclick=()=>{activeCategory=cat;renderChips();renderTemplates()};wrap.appendChild(b)});
}
function makeCard(t){
 const card=document.createElement("article");card.className="template-card";
 const thumb=document.createElement("div");thumb.className="template-thumb";thumb.style.background=t.palette.bg;
 const mini=document.createElement("div");mini.className="mini-design";mini.style.background=t.palette.bg;mini.style.color=t.palette.fg;
 if(t.layout===1)mini.style.borderRadius="45% 45% 4px 4px";
 if(t.layout===2)mini.style.transform="rotate(-1deg)";
 if(t.layout===3)mini.style.border="5px double "+t.palette.accent;
 const k=document.createElement("small");k.className="mini-kicker";k.textContent=t.kicker;
 const h=document.createElement("b");h.className="mini-title";h.textContent=t.headline;
 const rule=document.createElement("i");rule.className="mini-rule";
 const c=document.createElement("span");c.className="mini-copy";c.textContent="A thoughtful design, ready for your words and details.";
 const d=document.createElement("span");d.className="mini-date";d.textContent="DATE · TIME · PLACE";
 mini.append(k,h,rule,c,d);thumb.append(mini);
 const info=document.createElement("div");info.className="template-info";
 const name=document.createElement("b");name.textContent=t.title;
 const meta=document.createElement("span");meta.textContent=t.category+" · Editable";
 info.append(name,meta);card.append(thumb,info);card.onclick=()=>openEditor(t);return card;
}
function renderTemplates(){
 const grid=$("templateGrid");grid.innerHTML="";
 const q=$("searchInput").value.trim().toLowerCase();
 let list=templates.filter(t=>(activeCategory==="All"||t.category===activeCategory)&&(!q||`${t.title} ${t.category} ${t.headline}`.toLowerCase().includes(q)));
 if($("sortSelect").value==="name")list.sort((a,b)=>a.title.localeCompare(b.title));
 $("activeCategoryTitle").textContent=activeCategory==="All"?"All templates":activeCategory;
 $("activeCategorySub").textContent=activeCategory==="All"?"Choose a design to make it yours.":`25 original editable starting designs in ${activeCategory}.`;
 $("resultCount").textContent=list.length.toLocaleString()+" templates";
 list.forEach(t=>grid.appendChild(makeCard(t)));
 $("emptyState").hidden=list.length!==0;
}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function openEditor(t){
 currentTemplate=t;customCount=0;
 $("editorTemplateName").textContent=t.title;
 $("editorModal").classList.add("open");$("editorModal").setAttribute("aria-hidden","false");
 $("designCanvas").style.backgroundColor=t.palette.bg;
 $("designCanvas").style.color=t.palette.fg;
 $("designCanvas").className="design-canvas pattern-"+t.pattern;
 $("fieldColor").value=t.palette.fg;$("fieldBg").value=t.palette.bg;$("fieldPattern").value=t.pattern;
 $("fieldHeading").value=t.kicker;$("fieldMain").value=t.headline;
 $("fieldDetails").value=`A thoughtful ${t.category.toLowerCase()} design. Add your own personal message here.`;
 $("fieldDate").value="Saturday • 6 PM";$("fieldVenue").value="Your venue or location";
 document.querySelector('[data-kind="kicker"]').textContent=t.kicker;
 document.querySelector('[data-kind="heading"]').textContent=t.category;
 document.querySelector('[data-kind="main"]').innerHTML=t.headline;
 document.querySelector('[data-kind="details"]').textContent=$("fieldDetails").value;
 document.querySelector('[data-kind="date"]').textContent=$("fieldDate").value;
 document.querySelector('[data-kind="venue"]').textContent=$("fieldVenue").value;
 document.querySelector('[data-kind="footer"]').textContent="MADE WITH LOVE · DATAEVOL";
 $("canvasPhoto").hidden=true;$("canvasPhoto").removeAttribute("src");
 document.querySelector(".canvas-photo span").hidden=false;
 document.querySelectorAll(".canvas-item").forEach((el,i)=>{el.style.left="";el.style.top="";el.style.transform="";el.classList.remove("selected");});
 selected=null;$("selectionStatus").textContent="No element selected";
}
function closeEditor(){$("editorModal").classList.remove("open");$("editorModal").setAttribute("aria-hidden","true")}
function bindInput(id,selector,prop="textContent"){
 $(id).addEventListener("input",e=>{const el=document.querySelector(selector);if(el)el[prop]=e.target.value});
}
bindInput("fieldHeading",'[data-kind="kicker"]');
bindInput("fieldMain",'[data-kind="main"]');
bindInput("fieldDetails",'[data-kind="details"]');
bindInput("fieldDate",'[data-kind="date"]');
bindInput("fieldVenue",'[data-kind="venue"]');
$("fieldColor").oninput=e=>$("designCanvas").style.color=e.target.value;
$("fieldBg").oninput=e=>$("designCanvas").style.backgroundColor=e.target.value;
$("fieldFont").onchange=e=>$("designCanvas").style.fontFamily=e.target.value;
$("fieldSize").oninput=e=>{$("sizeOutput").value=e.target.value+"px";document.querySelector('[data-kind="main"]').style.fontSize=e.target.value+"px"};
$("fieldPattern").onchange=e=>{$("designCanvas").className="design-canvas pattern-"+e.target.value};
$("photoUpload").onchange=e=>{const f=e.target.files[0];if(!f)return;const img=$("canvasPhoto");img.src=URL.createObjectURL(f);img.hidden=false;document.querySelector(".canvas-photo span").hidden=true};
function selectElement(el){document.querySelectorAll(".canvas-item").forEach(x=>x.classList.remove("selected"));selected=el;el.classList.add("selected");$("selectionStatus").textContent="Selected: "+(el.dataset.kind||"element")}
document.querySelectorAll(".canvas-item").forEach(el=>{
 el.addEventListener("pointerdown",e=>{
  if(e.target.tagName==="IMG")return;
  selectElement(el);const canvas=$("designCanvas"),r=canvas.getBoundingClientRect(),er=el.getBoundingClientRect();
  const startX=e.clientX,startY=e.clientY,left=er.left-r.left,top=er.top-r.top;
  el.setPointerCapture(e.pointerId);
  const move=ev=>{const x=Math.max(0,Math.min(r.width-er.width,left+ev.clientX-startX));const y=Math.max(0,Math.min(r.height-er.height,top+ev.clientY-startY));el.style.left=(x/r.width*100)+"%";el.style.top=(y/r.height*100)+"%";};
  const up=()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerup",up)};
  el.addEventListener("pointermove",move);el.addEventListener("pointerup",up);
 });
 el.addEventListener("click",()=>selectElement(el));
});
function addItem(text,kind){
 const el=document.createElement("div");el.className="canvas-item selected";el.dataset.kind=kind;el.contentEditable="true";el.textContent=text;
 el.style.left="20%";el.style.top=(22+customCount*7)+"%";el.style.width="60%";el.style.fontSize=kind==="shape"?"34px":"18px";
 if(kind==="shape")el.textContent="✦";
 $("designCanvas").appendChild(el);customCount++;selectElement(el);
 el.addEventListener("pointerdown",e=>{
  selectElement(el);const c=$("designCanvas"),r=c.getBoundingClientRect(),er=el.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,l=er.left-r.left,tp=er.top-r.top;el.setPointerCapture(e.pointerId);
  const m=ev=>{el.style.left=Math.max(0,Math.min(90,(l+ev.clientX-sx)/r.width*100))+"%";el.style.top=Math.max(0,Math.min(95,(tp+ev.clientY-sy)/r.height*100))+"%"};const u=()=>{el.removeEventListener("pointermove",m);el.removeEventListener("pointerup",u)};el.addEventListener("pointermove",m);el.addEventListener("pointerup",u);
 });
}
$("addTextBtn").onclick=()=>addItem("Edit this text","text");
$("addSubtitleBtn").onclick=()=>addItem("Add your subtitle","subtitle");
$("addShapeBtn").onclick=()=>addItem("✦","shape");
$("deleteSelectedBtn").onclick=()=>{if(selected){selected.remove();selected=null;$("selectionStatus").textContent="No element selected"}};
$("resetPositionBtn").onclick=()=>{if(currentTemplate)openEditor(currentTemplate)};
function switchTab(tab){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="panel-"+tab))}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
async function exportCanvas(){
 const node=$("designCanvas");
 if(!window.html2canvas){toast("Export library unavailable. Check your internet connection.");return null}
 try{return await html2canvas(node,{scale:2,useCORS:true,backgroundColor:null})}catch(e){toast("Could not export. Try again.");return null}
}
$("downloadBtn").onclick=async()=>{const canvas=await exportCanvas();if(!canvas)return;const a=document.createElement("a");a.download=(currentTemplate?.id||"dataevol-design")+".png";a.href=canvas.toDataURL("image/png");a.click();toast("PNG downloaded")};
function getDesignData(){return {template:currentTemplate,html:$("designCanvas").innerHTML,style:$("designCanvas").getAttribute("style"),className:$("designCanvas").className,heading:$("fieldHeading").value,main:$("fieldMain").value,details:$("fieldDetails").value,date:$("fieldDate").value,venue:$("fieldVenue").value,color:$("fieldColor").value,bg:$("fieldBg").value,font:$("fieldFont").value,pattern:$("fieldPattern").value}}
$("saveDesignBtn").onclick=()=>{const saved=JSON.parse(localStorage.getItem("dataevol-designs")||"[]");saved.push({...getDesignData(),savedAt:new Date().toISOString(),name:currentTemplate?.title||"My design"});localStorage.setItem("dataevol-designs",JSON.stringify(saved));toast("Design saved in this browser")};
$("myDesignsBtn").onclick=()=>{const saved=JSON.parse(localStorage.getItem("dataevol-designs")||"[]");if(!saved.length){toast("No saved designs in this browser yet");return}toast(`${saved.length} design(s) saved in this browser. Open a template to continue designing.`)};
$("shareBtn").onclick=async()=>{
 const canvas=await exportCanvas();if(!canvas)return;
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
 const file=new File([blob],"dataevol-design.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:"My DataEvol design",text:"Created with DataEvol"});return}catch(e){if(e.name==="AbortError")return}
 }
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="dataevol-design.png";a.click();
 const msg=encodeURIComponent("I created this design with DataEvol. I have attached the image.");
 window.open("https://wa.me/?text="+msg,"_blank");
 toast("Image downloaded. Attach it in the WhatsApp chat.");
};
$("closeEditor").onclick=closeEditor;
$("editorModal").addEventListener("click",e=>{if(e.target===$("editorModal"))closeEditor()});
$("searchInput").addEventListener("input",renderTemplates);
$("sortSelect").addEventListener("change",renderTemplates);
$("startDesignBtn").onclick=()=>{document.querySelector(".library-section").scrollIntoView({behavior:"smooth"});$("searchInput").focus()};
renderChips();renderTemplates();