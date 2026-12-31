// ======================================================
// LÓGICA DE LA PÁGINA
// Lee el contenido de datos.js y lo muestra. En general no
// hace falta tocar este archivo para cambiar textos.
// Todo va dentro de { } para que las variables no choquen
// con las de otros archivos.
// ======================================================
{
const notes=DATOS.diario;
const byDate=Object.fromEntries(notes.map((n,i)=>[n[0],i]));
const MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const pad=n=>String(n).padStart(2,"0");

const months=[[2025,10],[2025,11],[2026,0]];
document.getElementById("months").innerHTML=months.map(([y,m])=>{
  const first=(new Date(y,m,1).getDay()+6)%7, len=new Date(y,m+1,0).getDate();
  let cells="LMMJVSD".split("").map(d=>`<div class="wd">${d}</div>`).join("")+"<div></div>".repeat(first);
  for(let d=1;d<=len;d++){
    const key=`${y}-${pad(m+1)}-${pad(d)}`, i=byDate[key];
    cells+= i===undefined?`<div class="day">${d}</div>`
      :`<button class="day on ${notes[i][2]||""}" data-i="${i}" aria-label="${d} de ${MESES[m]}">${d}</button>`;
  }
  return `<div class="month"><h3>${MESES[m][0].toUpperCase()+MESES[m].slice(1)} ${y}</h3><div class="grid">${cells}</div></div>`;
}).join("");

const sheet=document.getElementById("sheet");
let cur=0;
function show(i){
  cur=i;const [k,t]=notes[i];const [y,m,d]=k.split("-").map(Number);const dt=new Date(y,m-1,d);
  document.getElementById("pd").textContent=`${DIAS[dt.getDay()]} ${d} de ${MESES[m-1]} de ${y}`;
  document.getElementById("pt").textContent=t;
  /* Si ese día tiene foto en fotosDiario, se muestra abajo de la nota */
  const pf=document.getElementById("pfoto"),foto=DATOS.fotosDiario[k];
  pf.hidden=!foto;if(foto)pf.src=foto;
  document.getElementById("prev").disabled=i===0;
  document.getElementById("next").disabled=i===notes.length-1;
  sheet.classList.add("open");
}
document.getElementById("months").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)show(+b.dataset.i)});
document.getElementById("prev").onclick=()=>show(cur-1);
document.getElementById("next").onclick=()=>show(cur+1);
const close=()=>sheet.classList.remove("open");
document.getElementById("close").onclick=close;
sheet.addEventListener("click",e=>{if(e.target===sheet)close()});
document.addEventListener("keydown",e=>{
  if(!sheet.classList.contains("open"))return;
  if(e.key==="Escape")close();
  if(e.key==="ArrowLeft"&&cur>0)show(cur-1);
  if(e.key==="ArrowRight"&&cur<notes.length-1)show(cur+1);
});

function diff(from,now){
  let y=now.getFullYear()-from.getFullYear(),m=now.getMonth()-from.getMonth(),d=now.getDate()-from.getDate();
  let rest=(now-from)%86400000;
  if(now.getHours()*3600+now.getMinutes()*60+now.getSeconds()<from.getHours()*3600+from.getMinutes()*60+from.getSeconds())d--;
  if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}
  if(m<0){y--;m+=12}
  const s=Math.floor(rest/1000);
  return [[y,y===1?"año":"años"],[m,m===1?"mes":"meses"],[d,d===1?"día":"días"],[pad(Math.floor(s/3600)),"horas"],[pad(Math.floor(s/60)%60),"min"],[pad(s%60),"seg"]];
}
const counters=[...document.querySelectorAll("[data-contador]")];
function tick(){
  const now=new Date();
  for(const c of counters){
    const parts=diff(new Date(DATOS.contadores[c.dataset.contador]),now);
    c.innerHTML=parts.filter((p,i)=>i>0||p[0]>0).map(([v,l])=>`<div class="unit"><b>${v}</b><span>${l}</span></div>`).join("");
  }
}
tick();setInterval(tick,1000);

const up=document.getElementById("up");
addEventListener("scroll",()=>up.classList.toggle("show",scrollY>600),{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:"smooth"});

const wr=document.getElementById("wr");
const step=d=>wr.scrollBy({left:d*wr.firstElementChild.offsetWidth,behavior:"smooth"});
document.getElementById("wprev").onclick=()=>step(-1);
document.getElementById("wnext").onclick=()=>step(1);
const fmt=n=>n.toLocaleString("es-AR");
const countObs=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;
  const el=e.target,n=+el.dataset.n,t0=performance.now(),dur=Math.min(1600,n*350);
  const run=t=>{const p=Math.min(1,(t-t0)/dur);el.textContent=(el.dataset.pre||"")+fmt(Math.round(n*(1-(1-p)**3)));if(p<1)requestAnimationFrame(run)};
  requestAnimationFrame(run);countObs.unobserve(el)}},{threshold:.6});
/* Los números que salen de una lista de datos.js (data-n-de="nombre") se cuentan solos */
document.querySelectorAll("[data-n-de]").forEach(el=>el.dataset.n=DATOS[el.dataset.nDe].length);
document.querySelectorAll(".big[data-n]").forEach(el=>countObs.observe(el));

/* ---- Galería: muestra una lista de fotos de datos.js a pantalla completa ---- */
const galeria=document.getElementById("galeria"),pista=document.getElementById("galPista"),galCont=document.getElementById("galCont");
function abrirGaleria(nombre){
  const fotos=DATOS[nombre];
  pista.replaceChildren(...fotos.map((f,i)=>{
    const d=document.createElement("div");d.className="galfoto";
    /* Si la foto termina en .mp4 es un video (con controles); si no, una imagen */
    const media=f.foto.endsWith(".mp4")?Object.assign(document.createElement("video"),{src:f.foto,controls:true,playsInline:true,preload:"metadata"})
      :f.foto?Object.assign(document.createElement("img"),{src:f.foto,alt:f.nota||""}):Object.assign(document.createElement("div"),{className:"vacia",textContent:f.icono||`Foto ${i+1}`});
    /* Título: la nota, o si no hay, el lugar. Abajo: fecha y lugar (si el lugar no se usó de título). */
    const t=document.createElement("b");t.textContent=f.nota||f.lugar||`#${i+1}`;
    const s=document.createElement("span");s.textContent=[f.fecha,f.nota?f.lugar:""].filter(Boolean).join(" · ");
    d.append(media,t,s);return d;
  }));
  galeria.classList.add("open");document.body.style.overflow="hidden";
  pista.scrollLeft=0;contarGaleria();
}
function contarGaleria(){const i=Math.round(pista.scrollLeft/pista.clientWidth);galCont.textContent=`${i+1} / ${pista.children.length}`}
pista.addEventListener("scroll",contarGaleria,{passive:true});
const moverGaleria=d=>pista.scrollBy({left:d*pista.clientWidth,behavior:"smooth"});
document.getElementById("galAnt").onclick=()=>moverGaleria(-1);
document.getElementById("galSig").onclick=()=>moverGaleria(1);
const cerrarGaleria=()=>{pista.querySelectorAll("video").forEach(v=>v.pause());galeria.classList.remove("open");document.body.style.overflow=""};
document.getElementById("galCerrar").onclick=cerrarGaleria;
document.addEventListener("keydown",e=>{if(!galeria.classList.contains("open"))return;
  if(e.key==="Escape")cerrarGaleria();if(e.key==="ArrowRight")moverGaleria(1);if(e.key==="ArrowLeft")moverGaleria(-1)});
document.querySelectorAll("[data-galeria]").forEach(b=>b.onclick=()=>abrirGaleria(b.dataset.galeria));

const tabs=[...document.querySelectorAll(".tabs button[data-p]")];
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(b=>{const on=b===t;b.setAttribute("aria-selected",on);document.getElementById(b.dataset.p).hidden=!on})});

/* ---- Guardado compartido ----
   En claude.ai, "db" guarda datos que ven todos los que abren la página (con sesión iniciada).
   Si no está disponible (sin sesión, o abriendo el archivo local), dbP da null y todo queda en este navegador. */
/* window.claude puede llegar un poco después de que arranca el script: lo esperamos hasta 10 segundos */
const dbP=new Promise(res=>{
  let espera=0;
  (function buscar(){
    if(window.claude&&window.claude.use)return res(window.claude.use("db").catch(()=>null));
    if((espera+=200)>10000)return res(null);
    setTimeout(buscar,200);
  })();
});

const herTop=DATOS.topSofi;
const mine=document.getElementById("mine"),duo=document.getElementById("duo"),turn=document.getElementById("turn");
mine.innerHTML=Array.from({length:10},(_,i)=>`<li><input aria-label="Momento ${i+1}" placeholder="Momento ${i+1}"></li>`).join("");
const inputs=[...mine.querySelectorAll("input")];
const fill=(ol,arr)=>{ol.replaceChildren(...arr.map(t=>{const li=document.createElement("li");li.textContent=t;return li}))};
function showDuo(his){
  fill(document.getElementById("hisList"),his);fill(document.getElementById("herList"),herTop);
  turn.hidden=true;duo.hidden=false;
}
try{const saved=JSON.parse(localStorage.getItem("top10")||"null");if(saved){saved.forEach((v,i)=>inputs[i].value=v);showDuo(saved)}}catch(e){}
document.getElementById("reveal").onclick=()=>{
  const vals=inputs.map(i=>i.value.trim());const missing=vals.filter(v=>!v).length;
  if(missing){document.getElementById("topmsg").textContent=`Te ${missing===1?"falta 1 momento":"faltan "+missing+" momentos"}.`;return}
  try{localStorage.setItem("top10",JSON.stringify(vals))}catch(e){}
  dbP.then(db=>db&&db.doc("top10/mati").set({lista:vals})).catch(()=>{});
  showDuo(vals);
};
/* La lista de Mati guardada para los dos: si ya existe, se muestra apenas llega */
dbP.then(db=>db&&db.doc("top10/mati").onSnapshot(snap=>{
  /* Si en el guardado compartido no hay lista (por ejemplo, después de borrar las pruebas),
     se limpia también la copia local y vuelve a aparecer el formulario vacío */
  if(!snap.exists){
    if(snap.metadata&&snap.metadata.fromCache)return;
    try{localStorage.removeItem("top10")}catch(e){}
    inputs.forEach(i=>i.value="");duo.hidden=true;turn.hidden=false;return;
  }
  const lista=snap.data().lista;lista.forEach((v,i)=>inputs[i].value=v);showDuo(lista);
},()=>{}));
document.getElementById("edit").onclick=()=>{duo.hidden=true;turn.hidden=false};

/* ---- Los 12 meses ---- */
const NOMBRES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const sobres=document.getElementById("sobres"),carta=document.getElementById("carta");
const simple=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
const porMes=Object.fromEntries(DATOS.meses.map(m=>[m.mes,m]));
sobres.innerHTML=NOMBRES.map((n,i)=>{
  const m=porMes[i+1];
  return m?`<button class="sobre" data-mes="${i+1}"><span class="sello">${m.titulo.split(" ").pop()}</span><span class="nom">${n}</span></button>`
          :`<button class="sobre" disabled><span class="sello">pronto</span><span class="nom">${n}</span></button>`;
}).join("");
let mesAbierto=null;
function mostrarPoema(m){
  document.getElementById("cartaPreg").hidden=true;
  document.getElementById("cartaCuerpo").hidden=false;
  /* Las fotos del mes: una <img> por cada ruta de m.fotos; si termina en .mp4, un <video> */
  const tira=document.getElementById("cartaFotos");
  tira.replaceChildren(...m.fotos.map(src=>src.endsWith(".mp4")
    ?Object.assign(document.createElement("video"),{src,controls:true,playsInline:true,preload:"metadata"})
    :Object.assign(document.createElement("img"),{src,alt:"",loading:"lazy"})));
  tira.hidden=m.fotos.length===0;tira.scrollLeft=0;
  /* El poema; si tiene la marca [foto], ahí se mete la imagen de m.fotoPoema */
  const [antes,despues]=m.poema.split("[foto]");
  const poema=document.getElementById("cartaPoema");
  poema.replaceChildren(antes.trimEnd());
  if(despues!==undefined){
    /* La foto va como polaroid: la imagen arriba y el texto escrito abajo, en el borde blanco */
    const pol=document.createElement("figure");pol.className="polaroid";
    pol.append(Object.assign(document.createElement("img"),{src:m.fotoPoema,alt:""}),
      Object.assign(document.createElement("figcaption"),{textContent:m.textoPolaroid||""}));
    poema.append(pol,despues.trimStart());
  }
  const c=document.getElementById("cartaCancion");c.hidden=!m.cancion;if(m.cancion)c.href=m.cancion;
}
function abrirMes(n){
  const m=porMes[n];mesAbierto=m;
  document.getElementById("cartaTit").textContent=m.titulo;
  document.getElementById("pregPista").textContent="";
  document.getElementById("pregInput").value="";
  let abierto=false;try{abierto=localStorage.getItem("mes"+n)==="1"}catch(e){}
  if(m.pregunta&&!abierto){
    document.getElementById("cartaCuerpo").hidden=true;
    document.getElementById("cartaPreg").hidden=false;
    document.getElementById("pregTxt").textContent=m.pregunta;
  }else mostrarPoema(m);
  carta.classList.add("open");
}
sobres.addEventListener("click",e=>{const b=e.target.closest("[data-mes]");if(b)abrirMes(+b.dataset.mes)});
document.getElementById("cartaPreg").addEventListener("submit",e=>{
  e.preventDefault();
  if(simple(document.getElementById("pregInput").value).includes(simple(mesAbierto.respuesta))){
    try{localStorage.setItem("mes"+mesAbierto.mes,"1")}catch(e){}
    mostrarPoema(mesAbierto);
  }else document.getElementById("pregPista").textContent="Casi… probá de nuevo";
});
const cerrarCarta=()=>{carta.classList.remove("open");carta.querySelectorAll("video").forEach(v=>v.pause())};
document.getElementById("cartaCerrar").onclick=cerrarCarta;
carta.addEventListener("click",e=>{if(e.target===carta)cerrarCarta()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&carta.classList.contains("open"))cerrarCarta()});

/* ---- El cielo del 12/4/2025, 3:00 (06:00 UTC), Costanera Norte ---- */
const LST=15.48676*15, LAT=-34.57, R=Math.PI/180;
function altaz(ra,dec){
  const ha=(LST-ra)*R,d=dec*R,la=LAT*R;
  const alt=Math.asin(Math.sin(d)*Math.sin(la)+Math.cos(d)*Math.cos(la)*Math.cos(ha));
  const az=Math.atan2(-Math.sin(ha)*Math.cos(d),Math.cos(la)*Math.sin(d)-Math.sin(la)*Math.cos(d)*Math.cos(ha));
  return [alt/R,((az/R)+360)%360];
}
/* [nombre, AR en horas, Dec, magnitud] */
const STARS={
acrux:[12.443,-63.099,.8],mimosa:[12.795,-59.689,1.3],gacrux:[12.519,-57.113,1.6],dcru:[12.252,-58.749,2.8],
acen:[14.660,-60.834,-.3],bcen:[14.064,-60.373,.6],menkent:[14.111,-36.370,2.1],ecen:[13.665,-53.466,2.3],
antares:[16.490,-26.432,1.1],acrab:[16.091,-19.805,2.6],dschubba:[16.006,-22.622,2.3],pisco:[15.981,-26.114,2.9],sigsco:[16.353,-25.593,2.9],tausco:[16.598,-28.216,2.8],epssco:[16.836,-34.293,2.3],musco:[16.864,-38.047,3],zetsco:[16.910,-42.362,3.6],etasco:[17.202,-43.239,3.3],sargas:[17.622,-42.998,1.9],iotsco:[17.793,-40.127,3],kapsco:[17.708,-39.030,2.4],shaula:[17.560,-37.104,1.6],
spica:[13.420,-11.161,1],porrima:[12.694,-1.449,2.7],vindem:[13.036,10.959,2.8],delvir:[12.927,3.397,3.4],zetvir:[13.578,-.596,3.4],betvir:[11.845,1.765,3.6],etavir:[12.332,-.667,3.9],
zuben:[14.848,-16.042,2.8],zubens:[15.283,-9.383,2.6],siglib:[15.068,-25.282,3.3],
gamcrv:[12.263,-17.542,2.6],betcrv:[12.573,-23.397,2.7],delcrv:[12.498,-16.515,3],epscrv:[12.169,-22.620,3],
kaus:[18.403,-34.385,1.9],nunki:[18.921,-26.297,2.1],delsgr:[18.350,-29.828,2.7],lamsgr:[18.466,-25.421,2.8],phisgr:[18.761,-26.991,3.2],tausgr:[19.115,-27.670,3.3],zetsgr:[19.043,-29.880,2.6],gamsgr:[18.097,-30.424,3],
arcturus:[14.261,19.182,0],canopus:[6.399,-52.696,-.7],vega:[18.616,38.784,0],altair:[19.846,8.868,.8],regulus:[10.140,11.967,1.4],alphard:[9.460,-8.659,2],
atria:[16.811,-69.028,1.9],peacock:[20.427,-56.735,1.9],avior:[8.375,-59.510,1.9],miaplac:[9.220,-69.717,1.7],delvel:[8.745,-54.709,2],suhail:[9.133,-43.433,2.2],achernar:[1.629,-57.237,.5],fomalhaut:[22.961,-29.622,1.2],alnair:[22.137,-46.961,1.7],denebola:[11.818,14.572,2.1],rasalhague:[17.582,12.560,2.1],sabik:[17.173,-15.725,2.4],
};
const LINES=[["acrux","gacrux"],["mimosa","dcru"],["acen","bcen"],
["acrab","dschubba"],["dschubba","pisco"],["dschubba","sigsco"],["sigsco","antares"],["antares","tausco"],["tausco","epssco"],["epssco","musco"],["musco","zetsco"],["zetsco","etasco"],["etasco","sargas"],["sargas","iotsco"],["iotsco","kapsco"],["kapsco","shaula"],
["betvir","etavir"],["etavir","porrima"],["porrima","delvir"],["delvir","vindem"],["porrima","spica"],["delvir","zetvir"],["zetvir","spica"],
["zuben","zubens"],["zuben","siglib"],["gamcrv","delcrv"],["delcrv","betcrv"],["betcrv","epscrv"],["epscrv","gamcrv"],
["gamsgr","delsgr"],["delsgr","kaus"],["kaus","zetsgr"],["zetsgr","phisgr"],["phisgr","delsgr"],["delsgr","lamsgr"],["lamsgr","phisgr"],["phisgr","nunki"],["nunki","tausgr"],["tausgr","zetsgr"]];
const MOON=[192.53/15,-7.03];
function proj(ra,dec,cx,cy,r){const [alt,az]=altaz(ra*15,dec);const k=r*(90-alt)/90;return {x:cx+k*Math.sin(az*R),y:cy+k*Math.cos(az*R),alt}}
function galPlane(){ /* plano galáctico (b=0) en coordenadas ecuatoriales */
  const aG=192.85948*R,dG=27.12825*R,lN=122.93192*R,pts=[];
  for(let l=0;l<=360;l+=4){const L=l*R;const sd=Math.cos(dG)*Math.cos(lN-L);
    const ra=aG+Math.atan2(Math.sin(lN-L),-Math.sin(dG)*Math.cos(lN-L));pts.push([((ra/R+360)%360)/15,Math.asin(sd)/R])}
  return pts;
}
(function drawChart(){
  const cx=200,cy=200,r=180,svg=document.getElementById("chart");
  let h=`<defs><filter id="mwb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><clipPath id="dome"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>`;
  h+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0f33" stroke="#3a3f80" stroke-width="1.5"/>`;
  let seg=[],segs=[];for(const [ra,dec] of galPlane()){const p=proj(ra,dec,cx,cy,r);if(p.alt>-2){seg.push(p)}else if(seg.length){segs.push(seg);seg=[]}}if(seg.length)segs.push(seg);
  h+=`<g clip-path="url(#dome)">`+segs.map(s=>`<polyline points="${s.map(p=>p.x.toFixed(1)+","+p.y.toFixed(1)).join(" ")}" fill="none" stroke="#b9a8ff" stroke-width="42" stroke-linecap="round" opacity=".22" filter="url(#mwb)"/>`).join("")+`</g>`;
  h+=LINES.map(([a,b])=>{const p=proj(STARS[a][0],STARS[a][1],cx,cy,r),q=proj(STARS[b][0],STARS[b][1],cx,cy,r);return p.alt>0&&q.alt>0?`<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="#ffd66e" stroke-width=".8" opacity=".55"/>`:""}).join("");
  h+=Object.values(STARS).map(([ra,dec,m])=>{const p=proj(ra,dec,cx,cy,r);return p.alt>0?`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${Math.max(1,3.4-m*.75).toFixed(2)}" fill="#fff"/>`:""}).join("");
  const m=proj(...MOON,cx,cy,r);
  h+=`<circle cx="${m.x}" cy="${m.y}" r="16" fill="#ffd9d9" opacity=".25"/><circle cx="${m.x}" cy="${m.y}" r="8" fill="#fff6ef"/>`;
  const lab=(t,x,y,a="middle")=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" fill="#f4e3b5" font-size="17" font-family="Nunito Sans,sans-serif" font-weight="700">${t}</text>`;
  const S=id=>proj(STARS[id][0],STARS[id][1],cx,cy,r);const cr=S("gacrux"),an=S("antares"),sp=S("spica");
  h+=lab("Luna",m.x,m.y-16)+lab("Cruz del Sur",cr.x,cr.y-16)+lab("Escorpio",an.x,an.y-16)+lab("Virgo",sp.x,sp.y+26);
  const card=[["S",cx,cy-r-8],["N",cx,cy+r+18],["E",cx+r+12,cy+4],["O",cx-r-12,cy+4]];
  h+=card.map(([t,x,y])=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#8f8aa8" font-size="17" font-weight="700" font-family="Nunito Sans,sans-serif">${t}</text>`).join("");
  svg.innerHTML=h;
})();
(function drawVirgo(){
  const ids=["betvir","etavir","porrima","delvir","vindem","zetvir","spica"],pts={};
  const ras=ids.map(i=>STARS[i][0]).concat(MOON[0]),decs=ids.map(i=>STARS[i][1]).concat(MOON[1]);
  const rmin=Math.min(...ras),rmax=Math.max(...ras),dmin=Math.min(...decs),dmax=Math.max(...decs);
  const P=(ra,dec)=>({x:270-(ra-rmin)/(rmax-rmin)*240,y:25+(dmax-dec)/(dmax-dmin)*210});
  ids.forEach(i=>pts[i]=P(STARS[i][0],STARS[i][1]));
  const m=P(...MOON);
  let h=LINES.filter(([a,b])=>pts[a]&&pts[b]).map(([a,b])=>`<line x1="${pts[a].x}" y1="${pts[a].y}" x2="${pts[b].x}" y2="${pts[b].y}" stroke="#ffd66e" stroke-width="1.5" opacity=".6"/>`).join("");
  h+=ids.map(i=>`<circle cx="${pts[i].x}" cy="${pts[i].y}" r="${i==="spica"?6:3.2}" fill="#fff"/>`).join("");
  h+=`<circle cx="${m.x}" cy="${m.y}" r="30" fill="#ffd9d9" opacity=".18"/><circle cx="${m.x}" cy="${m.y}" r="15" fill="#fff6ef"/>`;
  h+=`<text x="${pts.spica.x}" y="${pts.spica.y+24}" text-anchor="middle" fill="#f4e3b5" font-size="14" font-weight="700" font-family="Nunito Sans,sans-serif">Spica</text>`;
  h+=`<text x="${m.x}" y="${m.y+36}" text-anchor="middle" fill="#f4e3b5" font-size="14" font-weight="700" font-family="Nunito Sans,sans-serif">Luna</text>`;
  document.getElementById("virgo").innerHTML=h;
})();
const firstFull=Date.UTC(2025,3,13,0,22),syn=29.530589*864e5;
document.getElementById("moons").textContent=Math.floor((Date.now()-firstFull)/syn)+1;

const sky=document.getElementById("sky"),slides=[...document.querySelectorAll("#slides .slide")],bars=document.getElementById("bars"),sun=document.getElementById("sun");
bars.innerHTML=slides.map(()=>"<i></i>").join("");
let si=0,raf=null;
function go(i){
  if(i<0)return; if(i>=slides.length){closeSky();return}
  si=i;slides.forEach((s,k)=>s.classList.toggle("on",k===i));
  [...bars.children].forEach((b,k)=>b.classList.toggle("on",k<=i));
  sun.classList.toggle("on","sun" in slides[i].dataset);
}
const cv=document.getElementById("stars"),cx2=cv.getContext("2d");let dots=[];
function sizeStars(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;
  dots=Array.from({length:Math.round(innerWidth*innerHeight/2600)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:(Math.random()*1.2+.3)*devicePixelRatio,p:Math.random()*6}))}
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function twinkle(t){cx2.clearRect(0,0,cv.width,cv.height);
  for(const d of dots){cx2.globalAlpha=still?.8:.45+.45*Math.sin(t/900+d.p);cx2.beginPath();cx2.arc(d.x,d.y,d.r,0,7);cx2.fillStyle="#fff";cx2.fill()}
  if(!still)raf=requestAnimationFrame(twinkle)}
function openSky(){sky.classList.add("open");document.body.style.overflow="hidden";sizeStars();twinkle(0);go(0)}
function closeSky(){sky.classList.remove("open");document.body.style.overflow="";cancelAnimationFrame(raf)}
document.getElementById("openSky").onclick=openSky;
document.getElementById("skyClose").onclick=closeSky;
document.getElementById("sNext").onclick=document.getElementById("tapR").onclick=()=>go(si+1);
document.getElementById("sPrev").onclick=document.getElementById("tapL").onclick=()=>go(si-1);
addEventListener("resize",()=>{if(sky.classList.contains("open"))sizeStars()});
document.addEventListener("keydown",e=>{if(!sky.classList.contains("open"))return;
  if(e.key==="Escape")closeSky();if(e.key==="ArrowRight")go(si+1);if(e.key==="ArrowLeft")go(si-1)});

const lock=document.getElementById("lock"),hint=document.getElementById("hint");
const paso1=document.getElementById("paso1"),paso2=document.getElementById("paso2");
let tries=0;
/* "2" = pasó los dos pasos en este navegador, así no se lo pide cada vez */
try{if(localStorage.getItem("golazo")==="2")lock.classList.add("gone")}catch(e){}
const sacudir=f=>{f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake")};
document.getElementById("lockform").addEventListener("submit",e=>{
  e.preventDefault();
  const v=document.getElementById("answer").value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  if(v.includes("golazo")){
    paso1.hidden=true;paso2.hidden=false;hint.textContent="";
  }else{
    tries++;sacudir(e.target);
    hint.textContent=tries>=2?"Pista: 1 de enero, en una cancha. Empieza con G.":"Casi... probá de nuevo";
  }
});
/* El input de tipo fecha devuelve siempre AAAA-MM-DD, elija como elija la fecha */
document.getElementById("fechaform").addEventListener("submit",e=>{
  e.preventDefault();
  if(document.getElementById("fechaClave").value==="2025-04-12"){
    try{localStorage.setItem("golazo","2")}catch(e){}
    lock.classList.add("gone");confetti();
  }else{
    sacudir(e.target);hint.textContent="Esa no es... pensalo bien 💛";
  }
});
function confetti(){
  const box=document.getElementById("confetti"),cols=["#0b3f8c","#e6b84a","#0b3f8c","#f3c43a","#ffffff"];
  box.innerHTML=Array.from({length:80},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.8}s;animation-duration:${2+Math.random()*1.5}s"></i>`).join("");
  setTimeout(()=>box.innerHTML="",4000);
}

/* ---- Frasco de planes ----
   Cada plan tiene un estado guardado en el navegador: "cumplido", "planificado", "pendiente" o nada (= está en el frasco).
   Los planificados además guardan su fecha. Solo se sacan papelitos de los que siguen en el frasco, así no se repiten. */
{
  const g=document.getElementById("frascoPapeles"),btns=document.getElementById("frascoBtns"),
        out=document.getElementById("papelito"),acc=document.getElementById("papelAcc"),
        pop=document.getElementById("papelPop"),card=document.getElementById("papelCard"),
        fechaBox=document.getElementById("fechaBox"),fechaPlan=document.getElementById("fechaPlan");
  let estados={},fechas={},actual=null;
  try{estados=JSON.parse(localStorage.getItem("frasco"))||{};fechas=JSON.parse(localStorage.getItem("frascoFechas"))||{}}catch(e){}
  const guardar=()=>{try{localStorage.setItem("frasco",JSON.stringify(estados));localStorage.setItem("frascoFechas",JSON.stringify(fechas))}catch(e){}};
  /* "2027-02-14" → "14/02/2027" */
  const dmy=f=>f.split("-").reverse().join("/");
  const cerrarPapel=()=>{pop.hidden=true};

  /* Muestra el papelito en el popup, con el color de su categoría */
  function mostrarPapel(plan,c=DATOS.frasco.find(x=>x.planes.includes(plan))){
    actual=plan;
    out.textContent=plan||(c.planes?"No quedan papelitos de este color 💛":"El frasco está vacío 💛");
    if(plan&&fechas[plan]&&estados[plan]==="planificado")out.textContent+=` · ${dmy(fechas[plan])}`;
    acc.hidden=!plan;fechaBox.hidden=true;
    /* Se ocultan las opciones que no cambian nada. "Planificado" siempre está, para poder cambiar la fecha. */
    acc.querySelectorAll("button").forEach(b=>b.hidden=b.dataset.estado!=="planificado"&&b.dataset.estado===(estados[plan]||""));
    card.style.borderTopColor=c.color;pop.hidden=false;
  }

  function dibujar(){
    /* Papelitos: uno por cada plan que sigue en el frasco */
    let n=0;g.innerHTML="";
    DATOS.frasco.forEach(c=>c.planes.filter(p=>!estados[p]).forEach(()=>{
      const x=44+(n*37)%104,y=206-Math.floor(n/4)*9,r=(n*53)%60-30;n++;
      g.insertAdjacentHTML("beforeend",`<rect x="${x}" y="${y}" width="22" height="12" rx="2" fill="${c.color}" transform="rotate(${r} ${x+11} ${y+6})"/>`);
    }));
    /* Las tres listas; tocando un plan se abre su papelito para cambiarle el estado */
    for(const est of ["cumplido","planificado","pendiente"]){
      const ul=document.getElementById("lista"+est[0].toUpperCase()+est.slice(1));
      let planes=Object.keys(estados).filter(p=>estados[p]===est);
      if(est==="planificado")planes.sort((x,y)=>(fechas[x]||"9").localeCompare(fechas[y]||"9"));  /* por fecha, sin fecha al final */
      ul.replaceChildren(...planes.map(p=>{
        const li=document.createElement("li");
        li.textContent=est==="planificado"&&fechas[p]?`${p} · ${dmy(fechas[p])}`:p;
        li.title="Tocá para cambiarle el estado";li.onclick=()=>mostrarPapel(p);
        return li;
      }));
    }
  }

  DATOS.frasco.forEach(c=>{
    const b=document.createElement("button");b.textContent=c.nombre;b.style.background=c.color;
    b.onclick=()=>{
      const quedan=c.planes.filter(p=>!estados[p]);
      mostrarPapel(quedan.length?quedan[Math.floor(Math.random()*quedan.length)]:null,c);
    };
    btns.append(b);
  });

  /* Tocando el frasco sale un papelito de cualquier color, al azar */
  const jar=document.querySelector("#frasco .jar");
  jar.onclick=()=>{
    const quedan=DATOS.frasco.flatMap(c=>c.planes.filter(p=>!estados[p]));
    if(quedan.length)mostrarPapel(quedan[Math.floor(Math.random()*quedan.length)]);
    else mostrarPapel(null,{color:"var(--gold)"});
  };

  /* Cada plan es un documento "frasco/<id>"; el id sale del texto: "Escapada a Tandil" → "escapada-a-tandil" */
  const idPlan=p=>p.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const cambiar=est=>{
    const plan=actual;
    if(est)estados[plan]=est;else delete estados[plan];
    if(est!=="planificado")delete fechas[plan];
    guardar();cerrarPapel();dibujar();
    dbP.then(db=>{if(!db)return;const ref=db.doc("frasco/"+idPlan(plan));
      return est?ref.set({plan,estado:est,fecha:fechas[plan]||""}):ref.delete()}).catch(()=>{});
  };
  acc.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    /* Planificado primero pide la fecha */
    if(b.dataset.estado==="planificado"){fechaPlan.value=fechas[actual]||"";fechaBox.hidden=false;fechaPlan.focus();return}
    cambiar(b.dataset.estado);
  });
  document.getElementById("fechaOk").onclick=()=>{
    if(fechaPlan.value)fechas[actual]=fechaPlan.value;else delete fechas[actual];
    cambiar("planificado");
  };
  /* Se cierra con la ×, tocando afuera del papelito o con Escape, sin cambiar nada */
  document.getElementById("papelCerrar").onclick=cerrarPapel;
  pop.onclick=e=>{if(e.target===pop)cerrarPapel()};
  document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrarPapel()});
  dibujar();
  /* Lo guardado para los dos manda: cuando llega, reemplaza lo de este navegador */
  dbP.then(db=>db&&db.collection("frasco").onSnapshot(snap=>{
    if(snap.metadata&&snap.metadata.fromCache&&!snap.docs.length)return;
    estados={};fechas={};
    snap.docs.forEach(d=>{const x=d.data();if(x.estado){estados[x.plan]=x.estado;if(x.fecha)fechas[x.plan]=x.fecha}});
    guardar();dibujar();
  },()=>{}));
}
}
