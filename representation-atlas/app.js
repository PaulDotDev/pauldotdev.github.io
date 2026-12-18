"use strict";
const copy={
en:{
 skip:"Skip to the explorer",brandSub:"MEWC DESIGN CONCEPT",navExplore:"Explorer",navArchive:"Election archive",navMethods:"Sources & methods",heroTag:"WOMEN • LEADERSHIP • AFRICA",
 heroTitle:"Who has a seat at the table?",heroText:"Explore women’s representation in African parliaments. Compare the numbers, then read the election reporting behind them.",heroCta:"Explore the data",heroArchive:"Read election briefings",heroNote:"Independent demo for Make Every Woman Count. Not an official MEWC publication.",mapAlt:"Illustrated map of Africa highlighting the demo’s seven selected countries",mapTitle:"African parliaments",mapSub:"Selected countries · demo coverage",glance:"At a glance",
 evidence1:"RWANDA · JAN 2026",evidence1Text:"Women held 51 of 80 filled seats in the Chamber of Deputies.",evidence2:"SENEGAL · JAN 2026",evidence2Text:"Women held 68 of 165 filled seats in the National Assembly.",evidence3:"SAME SOURCE, SAME BASIS",evidence3Num:"1 chamber",evidence3Text:"Lower or single houses only. Upper houses and candidate shares are not combined.",
 dataTag:"DATA EXPLORER",dataTitle:"Compare representation",dataIntro:"Compare lower or single chambers at a common date. Fictional candidate data stays separate.",measure:"Measure",region:"Region",period:"Snapshot",country:"Focus country",barView:"Bars",dotView:"Dots",tableView:"Table",countryCol:"Country",countCol:"Count",shareCol:"Share",sourceCol:"Source",download:"Download CSV",reset:"Reset filters",
 archiveTag:"ELECTION MONITORING",archiveTitle:"Read beyond the numbers",archiveIntro:"Selected MEWC briefings put election outcomes in context. This is a sample of the archive, not a complete index.",searchLabel:"Search the sample archive",searchPlaceholder:"Try Rwanda, Senegal, or elections",theme:"Theme",archiveYear:"Report year",methodsTag:"OPEN DATA & METHODS",methodsTitle:"Know what you’re comparing",methodsIntro:"Every published record names its source, date and denominator. Download the rows to reuse them with that context intact.",
 m1:"Published snapshots",m1p:"The explorer uses IPU Parline counts for filled seats in lower or single houses. The dates refer to when the chamber was observed, not when an election took place.",m1link:"Open the Jan. 2026 snapshot",m1link2:"Open the Jan. 2025 snapshot",m2:"Illustrative records",m2p:"The three fictional candidate records are shown only when you choose the sample measure. They are never mixed with published country data.",m2b:"No record is not the same as zero.",m3:"Built for a first review",m3p:"This demo includes English and French interface text, the 55 African Union members on the map, and a small linked archive. It does not include a live feed, full editorial profiles, or a production CMS.",m3link:"Visit the official MEWC site",footer:"Independent design concept for Make Every Woman Count.",back:"Back to top",
 seats:"Women in parliament",candidate:"Women candidates (fictional)",allRegions:"All sample regions",north:"North Africa",west:"West Africa",central:"Central Africa",east:"East Africa",south:"Southern Africa",demoRegion:"Fictional jurisdictions",noCountry:"No focus",snapshot25:"2 January 2025",snapshot26:"1 January 2026",samplePeriod:"Illustrative · no date",published:"Published data · IPU",sample:"Fictional data · not evidence",realMeta:"Share of filled seats held by women, lower or single chamber",sampleMeta:"Share of candidates who are women in three fictional lists",rows:"records",choose:"Select a country in the chart or filter to see its count, chamber and source.",fictionLine:"This is an invented record. Do not cite it as election evidence.",source:"Read the source",sourceText:"IPU Parline",noSource:"No source · fictional",empty:"No records match these filters.",allThemes:"All themes",allYears:"All years",parliament:"Parliamentary election",president:"Presidential election",both:"Presidential and parliamentary elections",readReport:"Read the MEWC briefing (EN)",reports:"briefings",noReports:"No briefings match. Try a different country, theme or year.",seatCount:"filled seats held by women",candidateCount:"candidates are women",of:"of",deltaLabel:"Change from Jan. 2025",pp:"percentage points",noChange:"unchanged"
},fr:{
 skip:"Aller à l’explorateur",brandSub:"CONCEPT POUR MEWC",navExplore:"Explorateur",navArchive:"Archives électorales",navMethods:"Sources et méthodes",heroTag:"FEMMES • LEADERSHIP • AFRIQUE",
 heroTitle:"Qui siège au parlement ?",heroText:"Explorez la représentation des femmes dans les parlements africains. Comparez les chiffres, puis lisez les analyses électorales qui les éclairent.",heroCta:"Explorer les données",heroArchive:"Lire les analyses électorales",heroNote:"Démonstration indépendante pour Make Every Woman Count. Ce n’est pas une publication officielle de MEWC.",mapAlt:"Carte illustrée de l’Afrique indiquant les sept pays de la démonstration",mapTitle:"Parlements africains",mapSub:"Pays sélectionnés · démonstration",glance:"En bref",
 evidence1:"RWANDA · JANV. 2026",evidence1Text:"Les femmes occupaient 51 des 80 sièges pourvus à la Chambre des députés.",evidence2:"SÉNÉGAL · JANV. 2026",evidence2Text:"Les femmes occupaient 68 des 165 sièges pourvus à l’Assemblée nationale.",evidence3:"MÊME SOURCE, MÊME BASE",evidence3Num:"1 chambre",evidence3Text:"Chambres basses ou uniques uniquement. Les chambres hautes et les candidatures ne sont pas agrégées.",
 dataTag:"EXPLORATEUR DE DONNÉES",dataTitle:"Comparer la représentation",dataIntro:"Comparez les sièges à une même date ou consultez un exemple fictif séparé pour voir comment les dénominateurs diffèrent.",measure:"Indicateur",region:"Région",period:"Date d’observation",country:"Pays à examiner",barView:"Barres",dotView:"Points",tableView:"Tableau",countryCol:"Pays",countCol:"Effectif",shareCol:"Part",sourceCol:"Source",download:"Télécharger le CSV",reset:"Réinitialiser",
 archiveTag:"SUIVI ÉLECTORAL",archiveTitle:"Au-delà des chiffres",archiveIntro:"Une sélection d’analyses de MEWC replace les résultats dans leur contexte. Il ne s’agit pas d’un index exhaustif.",searchLabel:"Rechercher dans les archives",searchPlaceholder:"Rwanda, Sénégal ou élections",theme:"Thème",archiveYear:"Année du rapport",methodsTag:"DONNÉES OUVERTES ET MÉTHODES",methodsTitle:"Savoir ce que l’on compare",methodsIntro:"Chaque donnée publiée indique sa source, sa date et son dénominateur. Téléchargez les données avec ce contexte.",
 m1:"Données publiées",m1p:"Les effectifs de l’UIP correspondent aux sièges pourvus dans les chambres basses ou uniques. Les dates indiquent l’observation, pas le scrutin.",m1link:"Ouvrir les données de janvier 2026",m1link2:"Ouvrir les données de janvier 2025",m2:"Données illustratives",m2p:"Les trois exemples de candidatures sont fictifs. Ils n’apparaissent que dans l’indicateur de démonstration et ne sont jamais mélangés aux données publiées.",m2b:"L’absence d’une donnée ne signifie pas zéro.",m3:"Version de démonstration",m3p:"Cette version comprend une interface en français et en anglais, les 55 membres de l’Union africaine sur la carte et une sélection de rapports. Elle ne contient ni flux en direct, ni fiches éditoriales complètes, ni CMS de production.",m3link:"Visiter le site officiel de MEWC",footer:"Concept indépendant pour Make Every Woman Count.",back:"Retour en haut",
 seats:"Femmes au parlement",candidate:"Candidates (données fictives)",allRegions:"Toutes les régions de l’échantillon",north:"Afrique du Nord",west:"Afrique de l’Ouest",central:"Afrique centrale",east:"Afrique de l’Est",south:"Afrique australe",demoRegion:"Territoires fictifs",noCountry:"Aucun pays sélectionné",snapshot25:"2 janvier 2025",snapshot26:"1er janvier 2026",samplePeriod:"Fictif · sans date",published:"Données publiées · UIP",sample:"Données fictives · à ne pas citer",realMeta:"Part des sièges pourvus occupés par des femmes, chambre basse ou unique",sampleMeta:"Part des femmes parmi les candidatures de trois territoires fictifs",rows:"résultats",choose:"Sélectionnez un pays pour voir le nombre de sièges, la chambre et la source.",fictionLine:"Cet exemple est fictif et ne doit pas être cité comme donnée électorale.",source:"Lire la source",sourceText:"UIP Parline",noSource:"Sans source · fictif",empty:"Aucun résultat pour ces filtres.",allThemes:"Tous les thèmes",allYears:"Toutes les années",parliament:"Élections législatives",president:"Élection présidentielle",both:"Élections présidentielle et législatives",readReport:"Lire l’analyse de MEWC (EN)",reports:"analyses",noReports:"Aucune analyse trouvée. Essayez un autre pays, thème ou une autre année.",seatCount:"sièges pourvus occupés par des femmes",candidateCount:"candidatures féminines",of:"sur",deltaLabel:"Variation depuis janvier 2025",pp:"points de pourcentage",noChange:"stable"
}};
const places=atlasPlaces;
let lang="en", mode="bars", current=[];
const $=id=>document.getElementById(id), t=k=>copy[lang][k], s={measure:$("measure"),region:$("region"),year:$("year"),country:$("country"),theme:$("theme"),reportYear:$("report-year")};
const name=d=>d[lang==="en"?1:2], chamber=d=>d[lang==="en"?4:5], isDemo=()=>s.measure.value==="candidate";
const count=v=>new Intl.NumberFormat(lang).format(v), pct=v=>new Intl.NumberFormat(lang,{style:"percent",minimumFractionDigits:1,maximumFractionDigits:1}).format(v/100);
function options(el,opts,preferred){const value=preferred??el.value;el.replaceChildren(...opts.map(([v,label])=>new Option(label,v)));if(opts.some(o=>String(o[0])===value))el.value=value;}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function anchor(url,label){const a=el("a","",label);a.href=url;a.target="_blank";a.rel="noopener";return a;}
function choices(){
 options(s.measure,[["seats",t("seats")],["candidate",t("candidate")]]);
 const sample=isDemo();
 options(s.region,sample?[["demo",t("demoRegion")]]:[["all",t("allRegions")],...["north","west","central","east","south"].map(k=>[k,t(k)])]);
 options(s.year,sample?[["demo",t("samplePeriod")]]:[["2026",t("snapshot26")],["2025",t("snapshot25")]]);
 const avail=(sample?samples:places).filter(d=>(s.region.value==="all"||d[3]===s.region.value)&&(sample||d[s.year.value==="2025"?6:7]));
 options(s.country,[["",t("noCountry")],...avail.map(d=>[d[0],name(d)])]);
 options(s.theme,[["all",t("allThemes")],...["parliament","president","both"].map(k=>[k,t(k)])]);
 options(s.reportYear,[["all",t("allYears")],...["2026","2024","2022"].map(y=>[y,y])]);
 return avail;
}
function draw(restoreFocus){
 const avail=choices(), sample=isDemo(), year=s.year.value;
 current=avail.map(d=>({d,values:d[sample||year==="2025"?6:7]})).sort((a,b)=>b.values[2]-a.values[2]);
 const st=$("status");st.textContent=t(sample?"sample":"published");st.classList.toggle("sample",sample);
 $("result-title").textContent=t(sample?"candidate":"seats");$("result-meta").textContent=t(sample?"sampleMeta":"realMeta")+" · "+t(sample?"samplePeriod":"snapshot"+year.slice(-2));
 $("table-caption").textContent=$("result-meta").textContent;
 $("result-count").textContent=current.length+" "+t("rows");$("download").disabled=!current.length;
 $("table-area").hidden=mode!=="table";$("chart").hidden=mode==="table";
 $("rows").replaceChildren();
 const chart=$("chart");chart.className="chart "+mode;chart.replaceChildren();
 if(!current.length)chart.append(el("p","empty",t("empty")));
 else{
 const axis=el("div","axis");axis.setAttribute("aria-hidden","true");axis.style.marginLeft="clamp(6.8rem,15vw,9.85rem)";
 [0,25,50,75,100].forEach(v=>axis.append(el("span","",v+"%")));chart.append(axis);
 const plot=el("div","plot");chart.append(plot);
 current.forEach(({d,values})=>{
 const [n,total,share]=values;
 const b=el("button","datum");b.type="button";b.dataset.iso=d[0];
 b.setAttribute("aria-pressed",String(s.country.value===d[0]));b.setAttribute("aria-label",name(d)+", "+pct(share)+", "+count(n)+" "+t("of")+" "+count(total));
 const tr=el("span","track"),fill=el("span","fill");tr.setAttribute("aria-hidden","true");fill.style.setProperty("--value",share);tr.append(fill);
 b.append(el("span","country-label",name(d)),tr,el("strong","",pct(share)));plot.append(b);
 b.onclick=()=>{s.country.value=d[0];draw(d[0]);};
 const record=el("tr");record.append(el("th","",name(d)),el("td","",count(n)+" / "+count(total)),el("td","",pct(share)));record.firstChild.scope="row";
 const source=el("td");source.append(sample?document.createTextNode(t("noSource")):anchor(IPU[year],t("sourceText")));record.append(source);$("rows").append(record);
 });
 }
 const hit=current.find(x=>x.d[0]===s.country.value), box=$("insight");box.replaceChildren();
 if(hit){const {d,values:[n,total,share]}=hit;
 box.append(el("strong","",name(d)+" · "+pct(share)+". "),document.createTextNode(chamber(d)+": "+count(n)+" "+t("of")+" "+count(total)+" "+t(sample?"candidateCount":"seatCount")+". "));
 if(sample)box.append(document.createTextNode(t("fictionLine")));
 else{
 if(year==="2026"&&d[6]){const delta=Math.round((share-d[6][2])*10)/10;const num=new Intl.NumberFormat(lang,{maximumFractionDigits:1,signDisplay:"always"}).format(delta);
 box.append(document.createTextNode(t("deltaLabel")+": "+(delta===0?t("noChange"):num+" "+t("pp"))+". "));}
 box.append(anchor(IPU[year],t("source")));
 }
 }else box.append(document.createTextNode(t("choose")));
 if(restoreFocus)chart.querySelector('[data-iso="'+restoreFocus+'"]')?.focus({preventScroll:true});
}
const normalized=str=>str.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function drawReports(){
 const query=normalized($("search").value.trim()),kind=s.theme.value, y=s.reportYear.value;
 const matches=reports.filter(d=>(y==="all"||String(d[2])===y)&&(kind==="all"||d[4]===kind||(d[4]==="both"&&kind!=="both"))&&normalized([d[0],d[1],d[2],t(d[3]),t(d[4]),d[5],d[6]].join(" ")).includes(query));
 const grid=$("reports");grid.replaceChildren();
 matches.forEach((d,i)=>{
 const card=el("article","report"+(i===0?" report-lead":""));
 const mark=el("span","report-year",String(d[2]));mark.setAttribute("aria-hidden","true");
 const inner=el("div","report-copy"), meta=el("span","report-meta",t(d[3])+" · "+d[2]);
 const title=el("h3","",lang==="en"?d[0]:d[1]),kind=el("p","report-kind",t(d[4]));
 const excerpt=el("p","report-dek",lang==="en"?d[5]:d[6]),a=anchor(reportBase+d[7],t("readReport"));a.className="report-link";
 inner.append(meta,title,kind,excerpt,a);card.append(mark,inner);grid.append(card);
 });
 $("archive-count").textContent=matches.length?matches.length+" "+t("reports"):t("noReports");
}
function setLang(next){lang=next;document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll("[data-alt]").forEach(e=>e.alt=t(e.dataset.alt));document.querySelectorAll("[data-placeholder]").forEach(e=>e.placeholder=t(e.dataset.placeholder));document.querySelectorAll("[data-t-aria]").forEach(e=>e.setAttribute("aria-label",t(e.dataset.tAria)));document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));draw();drawReports();}
function csvCell(value){const str=String(value??"");return /[",\r\n]/.test(str)?'"'+str.replace(/"/g,'""')+'"':str;}
function download(){const sample=isDemo(), year=s.year.value, date=sample?"":year==="2026"?"2026-01-01":"2025-01-02";const rows=[["country_code","country","region","chamber","measure","snapshot_date","women_count","total_filled_seats_or_candidates","percent","data_status","source_url"],...current.map(({d,values:[n,total,share]})=>[d[0],d[1],d[3],d[4],sample?"women_candidates":"women_in_lower_or_single_chamber",date,n,total,share,sample?"illustrative_fictional":"published",sample?"":IPU[year]])];const o=URL.createObjectURL(new Blob([rows.map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}));const a=el("a");a.href=o;a.download=sample?"representation-atlas-fictional.csv":"representation-atlas-"+year+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(o),5000);}
$("source25").href=IPU[2025];$("source26").href=IPU[2026];$("download").onclick=download;
for(const b of document.querySelectorAll("[data-lang]"))b.onclick=()=>setLang(b.dataset.lang);
for(const b of document.querySelectorAll("[data-view]"))b.onclick=()=>{mode=b.dataset.view;for(const e of document.querySelectorAll("[data-view]"))e.setAttribute("aria-pressed",String(e===b));draw();};
for(const x of [s.measure,s.region,s.year,s.country])x.onchange=()=>draw();
for(const x of [s.theme,s.reportYear])x.onchange=drawReports;
$("search").oninput=drawReports;
$("reset").onclick=()=>{s.measure.value="seats";choices();s.region.value="all";s.year.value="2026";s.country.value="";draw();};
setLang("en");
