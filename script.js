"use strict";
const $ = (id) => document.getElementById(id);
const el = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
// Small interface icons; no external libraries or network assets.
const paths = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  left:'<path d="m15 18-6-6 6-6"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'
};
function icon(name, size=20) {
  const span=el("span");
  span.setAttribute("aria-hidden","true");
  span.style.display="inline-flex";
  span.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
  return span;
}
$("search-icon").append(icon("search",22));
let partners=[];
const checks=new Map();
const search=$("search"), sort=$("sort"), catalogue=$("catalogue");
const normalized=(s)=>String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"");
const matches=(p,item,query)=>normalized(p.name+" "+p.category+" "+item.name+" "+item.file).includes(normalized(query));
const currentPartner=()=>partners.find(p=>location.hash==="#"+p.id);
const total=()=>partners.reduce((sum,p)=>sum+p.products.length,0);
const plural=(n,word)=>n+" "+word+(n===1?"":"s");
// Encode each segment separately; keep paths relative for GitHub project sites.
function pdfUrl(p,item) {
  const segments=[p.folder,item.file];
  if(segments.some(s=>typeof s!=="string"||!s.trim()||s.includes("/")||s.includes("\\")||s==="."||s==="..")||!/\.pdf$/i.test(item.file)) return null;
  return "./"+segments.map(encodeURIComponent).join("/");
}
function checkPdf(url) {
  if(!url)return Promise.resolve(false);
  if(!checks.has(url)){
    checks.set(url,fetch(url,{method:"HEAD",cache:"no-store"})
      .then(r=>r.ok&&!((r.headers.get("content-type")||"").toLowerCase().includes("text/html")))
      .catch(()=>false));
  }
  return checks.get(url);
}
function partnerCard(p){
  const a=el("a","partner-card");a.href="#"+p.id;
  const top=el("div","card-top"), folder=el("span","folder-icon");
  folder.append(icon("folder",28));top.append(folder,el("span","count",plural(p.products.length,"PDF")));
  const bottom=el("div","card-bottom");bottom.append(el("span",null,"View brochures"),icon("right",18));
  a.append(top,el("h3",null,p.name),el("p",null,p.category),bottom);return a;
}
function pdfAction(kind,label,item){
  const a=el("a","action "+kind);a.append(icon(kind==="preview"?"eye":"download",17),el("span",null,label));
  a.setAttribute("aria-disabled","true");a.setAttribute("aria-label",label+" – "+item.name);
  return a;
}
function productRow(p,item){
  const row=el("article","product-row"), pict=el("div","product-icon");
  pict.append(icon("file",24));
  const info=el("div","product-info");
  const status=el("span","status","Checking PDF…");
  info.append(el("h3",null,item.name),el("p",null,p.name+" · PDF brochure"),status);
  const actions=el("div","actions");
  const view=pdfAction("preview","View PDF",item), download=pdfAction("download","Download",item);
  actions.append(view,download);row.append(pict,info,actions);
  const url=pdfUrl(p,item);
  checkPdf(url).then(ok=>{
    if(ok){
      status.hidden=true;
      view.href=url;view.target="_blank";view.rel="noopener noreferrer";
      download.href=url;download.download=item.file;
      for(const a of [view,download])a.removeAttribute("aria-disabled");
    }else{
      status.textContent="PDF not available yet";
      status.title="Check that the brochure exists at: "+p.folder+"/"+item.file;
    }
  });
  return row;
}
function empty(title,body){
  const block=el("div","empty");block.append(el("h3",null,title),el("p",null,body));catalogue.append(block);
}
function render(){
  const p=currentPartner(), query=search.value.trim(), inResults=Boolean(query||p);
  $("clear").hidden=!search.value;
  $("sort-wrap").hidden=!inResults;
  catalogue.replaceChildren();
  const crumb=$("breadcrumb");crumb.replaceChildren();crumb.hidden=!p;
  if(p){
    const back=el("a",null);back.href="#";back.append(icon("left",17),el("span",null,"All partners"));
    const current=el("span",null,p.name);current.setAttribute("aria-current","page");
    crumb.append(back,el("span",null,"/"),current);
  }
  if(!inResults){
    $("section-title").textContent="Our partners";
    $("summary").textContent=plural(partners.length,"partner")+" · "+plural(total(),"brochure");
    const grid=el("div","partner-grid");partners.forEach(p=>grid.append(partnerCard(p)));catalogue.append(grid);return;
  }
  $("section-title").textContent=p?p.name:"Search results";
  let results=(p?[p]:partners).flatMap(p=>p.products.filter(item=>matches(p,item,query)).map(item=>({p,item})));
  if(sort.value!=="default")results.sort((a,b)=>(sort.value==="az"?1:-1)*a.item.name.localeCompare(b.item.name,undefined,{numeric:true}));
  $("summary").textContent=plural(results.length,"brochure")+(p?" · "+p.category:" found")+(query?" matching your search":"");
  if(!results.length){empty("No matching brochures","Try a different product or partner name.");return;}
  const list=el("div","product-list");results.forEach(({p,item})=>list.append(productRow(p,item)));catalogue.append(list);
}
function clearSearch(){search.value="";render();}
search.addEventListener("input",render);
$("clear").addEventListener("click",()=>{clearSearch();search.focus();});
sort.addEventListener("change",render);
window.addEventListener("hashchange",()=>{search.value="";sort.value="default";render();$("section-title").focus();});
document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener("click",()=>{search.value="";sort.value="default";render();}));
async function init(){
  try{
    const res=await fetch("./products.json",{cache:"no-cache"});
    if(!res.ok)throw Error("Catalogue could not be loaded");
    const data=await res.json();
    if(!Array.isArray(data.partners)||!data.partners.length||
       data.partners.some(p=>!p.id||!p.name||!p.category||!p.folder||!Array.isArray(p.products)||p.products.some(i=>typeof i.name!=="string"||typeof i.file!=="string")))
      throw Error("Invalid catalogue");
    partners=data.partners;render();
  }catch(e){
    $("summary").textContent="Catalogue unavailable";
    catalogue.replaceChildren();empty("Unable to load product list",location.protocol==="file:"?"Open the website using a local HTTP server (see README).":"Check products.json, then reload this page.");
    console.error(e);
  }
}
init();
