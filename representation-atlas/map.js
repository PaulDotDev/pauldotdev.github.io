"use strict";
(() => {
const trans={
 en:{kicker:"AFRICA’S POLITICAL REPRESENTATION ATLAS",title:"Who holds the seats?",intro:"Explore women’s representation in national parliaments across Africa, one country at a time.",independent:"INDEPENDENT CONCEPT FOR MEWC",exploreLink:"Open the data explorer",nav:"Africa map",country:"Find a country",snapshot:"Snapshot",depth:"3D depth",zoom:"Zoom to selected country",unzoom:"Show the whole map",short25:"Jan 2025",short26:"Jan 2026",legend:"Women’s share of filled seats",noData:"No figure",mapHelp:"Hover to preview. Click or tap to keep a country selected. On the keyboard, enter the map and use arrow keys and Enter.",profile:"COUNTRY BRIEF",compare:"Compare in explorer",source:"View IPU source",archiveLink:"See related MEWC briefings",share:"Copy country link",copied:"Country link copied",copyFail:"Link updated in the address bar",profileNote:"Lower or single houses only. Published snapshots, not live election results.",mapNote:"Country coverage follows the African Union’s 55-member list. Boundaries are illustrative and do not express a position on status or sovereignty.",scope:"ATLAS COVERAGE",scopeNote:"African Union members on the map.",published:"PUBLISHED DATA",publishedNote:"Countries with figures in the January 2026 snapshot.",context:"CONTEXT FIRST",contextWord:"1 chamber",contextNote:"Compare only lower or single houses on the same date.",geoSource:"Map geometry: Natural Earth",regionsSource:"Member regions: African Union",missing:"No figure in this snapshot",missingDesc:"The source does not give a comparable value here. Missing is not zero.",mapLabel:"Interactive map of Africa. Use the country menu or arrow keys on the map.",count:(n,total)=>n+" of "+total+" filled seats held by women.",was:(n,pc)=>pc+" compared with "+n+" in Jan. 2025.",equal:"Unchanged since Jan. 2025.",pp:"percentage points",noCompare:"No comparable chart value for this snapshot."},
 fr:{kicker:"ATLAS DE LA REPRÉSENTATION POLITIQUE EN AFRIQUE",title:"Qui occupe les sièges ?",intro:"Explorez la représentation des femmes au sein des parlements nationaux d’Afrique, pays par pays.",independent:"CONCEPT INDÉPENDANT POUR MEWC",exploreLink:"Ouvrir l’explorateur de données",nav:"Carte de l’Afrique",country:"Trouver un pays",snapshot:"Date d’observation",depth:"Relief 3D",zoom:"Agrandir le pays sélectionné",unzoom:"Afficher la carte entière",short25:"Janv. 2025",short26:"Janv. 2026",legend:"Part des sièges pourvus occupés par des femmes",noData:"Sans donnée",mapHelp:"Survolez pour prévisualiser. Cliquez ou touchez pour fixer le choix. Au clavier, utilisez les flèches puis Entrée sur la carte.",profile:"FICHE PAYS",compare:"Comparer dans l’explorateur",source:"Consulter la source UIP",archiveLink:"Voir les analyses de MEWC",share:"Copier le lien du pays",copied:"Lien du pays copié",copyFail:"Lien mis à jour dans la barre d’adresse",profileNote:"Chambres basses ou uniques uniquement. Données publiées, et non résultats en direct.",mapNote:"La couverture suit la liste des 55 membres de l’Union africaine. Les frontières sont illustratives et ne prennent pas position sur le statut ou la souveraineté.",scope:"COUVERTURE DE L’ATLAS",scopeNote:"Membres de l’Union africaine sur la carte.",published:"DONNÉES PUBLIÉES",publishedNote:"Pays disposant de données en janvier 2026.",context:"COMPARER AVEC PRÉCAUTION",contextWord:"1 chambre",contextNote:"Comparez les chambres basses ou uniques à une même date.",geoSource:"Géométrie de la carte : Natural Earth",regionsSource:"Régions : Union africaine",missing:"Aucune donnée à cette date",missingDesc:"La source ne donne pas de valeur comparable ici. Une donnée absente n’est pas un zéro.",mapLabel:"Carte interactive de l’Afrique. Utilisez le menu des pays ou les flèches du clavier.",count:(n,total)=>n+" des "+total+" sièges pourvus sont occupés par des femmes.",was:(n,pc)=>pc+" par rapport à "+n+" en janv. 2025.",equal:"Stable depuis janvier 2025.",pp:"points de pourcentage",noCompare:"Aucune valeur comparable dans le graphique pour cette date."}
};
const A=k=>trans[lang][k], svgNS="http://www.w3.org/2000/svg";
const ge=$("map-countries"),pins=$("map-pins"), shadows=$("map-shadows"), map=$("africa-map"), chooser=$("map-country"), yearbox=$("map-year"), tip=$("map-tooltip");
const byCode=new Map(atlasPlaces.map(d=>[d[0],d]));
const init=new URL(location.href).searchParams.get("country")?.toUpperCase();
let selected=byCode.has(init)?init:"RWA", hover=null, focusCode=selected, yr="2026", order=[], depth=true, zoom=false;
const small=new Set(["CPV","COM","SYC","MUS","STP","DJI","GMB","GNQ","LSO","SWZ","RWA","BDI"]);
const mapFaces=new Map(), pinNodes=new Map();
const make=(name,attrs)=>{const n=document.createElementNS(svgNS,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
const values=d=>d[yr==="2025"?6:7];
const color=v=>!v?"url(#no-data)":v[2]<20?"#615584":v[2]<40?"#a56377":v[2]<60?"#db9563":"#ffd993";
const announce=d=>name(d)+" · "+(values(d)?pct(values(d)[2]):A("noData"));
function showProfile(code){
 const d=byCode.get(code),v=values(d);
 $("profile-code").textContent=code==="ESH"?"":code;
 $("profile-region").textContent=t(d[3]);$("profile-name").textContent=name(d);
 const metric=$("profile-metric");metric.textContent=v?pct(v[2]):A("missing");metric.classList.toggle("is-missing",!v);
 const ruler=$("profile-ruler");ruler.hidden=!v;if(v)ruler.style.setProperty("--share",Math.max(0,Math.min(100,v[2]))+"%");
 $("profile-count").textContent=v?A("count")(count(v[0]),count(v[1])):A("missingDesc");$("profile-change").textContent="";
 if(v&&yr==="2026"&&d[6]){const delta=Math.round((v[2]-d[6][2])*10)/10;const number=new Intl.NumberFormat(lang,{maximumFractionDigits:1,signDisplay:"always"}).format(delta);
 $("profile-change").textContent=delta===0?A("equal"):A("was")(pct(d[6][2]),number+" "+A("pp"));}
 $("profile-source").href=IPU[yr];$("profile-archive").hidden=!reports.some(r=>r[0]===d[1]);
}
function repaint(){
 for(const [code,n] of mapFaces){
  const d=byCode.get(code),v=values(d);n.setAttribute("fill",color(v));n.setAttribute("aria-label",announce(d));n.setAttribute("tabindex",code===focusCode?"0":"-1");n.setAttribute("aria-pressed",String(code===selected));
  n.classList.toggle("is-picked",code===selected);n.classList.toggle("is-hot",code===hover);
  const pin=pinNodes.get(code);if(pin){pin.classList.toggle("is-picked",code===selected);pin.classList.toggle("is-hot",code===hover);}
 }
 chooser.value=selected;showProfile(selected);
}
function hint(code){
 const d=byCode.get(code);tip.replaceChildren();
 const title=document.createElement("strong"),detail=document.createElement("span");
 title.textContent=name(d);detail.textContent=t(d[3])+" · "+(values(d)?pct(values(d)[2]):A("noData"));
 tip.append(title,detail);tip.hidden=false;
 const [,x,y]=atlasGeo[code];const pt=map.createSVGPoint();pt.x=x;pt.y=y;const m=map.getScreenCTM();
 if(!m){tip.hidden=true;return;}
 const b=$("map-canvas").getBoundingClientRect(),at=pt.matrixTransform(m);
 const half=Math.min(tip.offsetWidth/2,b.width/2);
 tip.style.left=Math.max(half+5,Math.min(b.width-half-5,at.x-b.left))+"px";
 tip.style.top=Math.max(38,at.y-b.top-8)+"px";
}
function preview(code){hover=code;repaint();hint(code);}
function clear(){hover=null;tip.hidden=true;repaint();}
function setZoom(){
 const b=$("map-zoom");b.setAttribute("aria-pressed",String(zoom));b.setAttribute("aria-label",A(zoom?"unzoom":"zoom"));b.title=A(zoom?"unzoom":"zoom");b.firstElementChild.textContent=zoom?"−":"+";
 if(!zoom){map.setAttribute("viewBox","80 24 705 505");return;}
 const [,x,y]=atlasGeo[selected]; const ww=402, hh=288;
 const left=Math.max(78,Math.min(x-ww/2,786-ww)),top=Math.max(12,Math.min(y-hh/2,545-hh));
 map.setAttribute("viewBox",[left,top,ww,hh].join(" "));
}
function select(code){if(!byCode.has(code))return;selected=code;focusCode=code;repaint();tip.hidden=true;if(zoom)setZoom();history.replaceState(null,"",urlFor(code));}
function urlFor(code){const u=new URL(location.href);u.searchParams.set("country",code);return u;}
function activate(n,code){
 n.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")preview(code);});
 n.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")clear();});
 n.addEventListener("click",()=>select(code));
}
for(const d of atlasPlaces){
 const code=d[0],[path,x,y]=atlasGeo[code];
 if(path){for(const yy of [16,12,8,4])shadows.append(make("path",{d:path,class:"map-relief",transform:"translate("+yy*.26+" "+yy+")"}));}
 const n=path?make("path",{d:path,class:"map-face"}):make("circle",{cx:x,cy:y,r:"6",class:"map-face"});
 n.setAttribute("role","button");n.dataset.country=code;
 activate(n,code);
 n.addEventListener("focus",()=>{focusCode=code;preview(code);});
 n.addEventListener("blur",clear);
 n.addEventListener("keydown",e=>{
  if(e.key==="Enter"||e.key===" "){e.preventDefault();select(code);}
  if(e.key==="Escape"){tip.hidden=true;hover=null;repaint();}
  if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){
   e.preventDefault();let i=order.indexOf(code);
   i=e.key==="Home"?0:e.key==="End"?order.length-1:(i+(["ArrowLeft","ArrowUp"].includes(e.key)?-1:1)+order.length)%order.length;
   mapFaces.get(order[i])?.focus({preventScroll:true});
  }
 });
 mapFaces.set(code,n);ge.append(n);
 if(small.has(code)&&path){const pin=make("circle",{cx:x,cy:y,r:"6.8",class:"map-pin","aria-hidden":"true"});pin.dataset.pin=code;activate(pin,code);pinNodes.set(code,pin);pins.append(pin);}
}
function localize(){
 document.querySelectorAll("[data-map-t]").forEach(n=>{n.textContent=A(n.dataset.mapT);});
 const extra=lang==="fr"?{workbench:"ATELIER DE RECHERCHE",shape:"Affiner la comparaison",filterNote:"Comparez des lieux pour un même indicateur et à la même date.",footTag:"FEMMES · LEADERSHIP · AFRIQUE"}:{workbench:"RESEARCH WORKBENCH",shape:"Shape your comparison",filterNote:"Choose the same measure and snapshot to compare places fairly.",footTag:"WOMEN · LEADERSHIP · AFRICA"};
 document.querySelectorAll("[data-style-t]").forEach(n=>n.textContent=extra[n.dataset.styleT]);
 map.setAttribute("aria-label",A("mapLabel"));
 order=atlasPlaces.slice().sort((a,b)=>name(a).localeCompare(name(b),lang)).map(d=>d[0]);
 options(chooser,order.map(code=>[code,name(byCode.get(code))]),selected);
 options(yearbox,[["2026",A("short26")],["2025",A("short25")]],yr);
 repaint();setZoom();
}
$("map-zoom").onclick=()=>{zoom=!zoom;tip.hidden=true;setZoom();};
chooser.onchange=()=>select(chooser.value);
yearbox.onchange=()=>{yr=yearbox.value;clear();};
$("map-depth").onclick=()=>{depth=!depth;$("map-depth").setAttribute("aria-pressed",String(depth));$("map-canvas").classList.toggle("flat",!depth);};
$("profile-explore").onclick=()=>{
 s.measure.value="seats";choices();s.region.value=byCode.get(selected)[3];s.year.value=yr;choices();
 s.country.value=values(byCode.get(selected))?selected:"";draw();
 if(!values(byCode.get(selected)))$("insight").textContent=A("noCompare");
};
$("profile-archive").onclick=()=>{$("search").value=name(byCode.get(selected));s.theme.value="all";s.reportYear.value="all";drawReports();};
$("profile-share").onclick=async()=>{const url=urlFor(selected);url.hash="map";try{await navigator.clipboard.writeText(url.href);$("share-status").textContent=A("copied");}catch{history.replaceState(null,"",url);$("share-status").textContent=A("copyFail");}const b=$("profile-share");b.textContent=$("share-status").textContent;setTimeout(()=>b.textContent=A("share"),1800);};
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",localize));
localize();
})();
