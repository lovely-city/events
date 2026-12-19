
const LANG=((document.querySelector(".lc-dosug")||{}).dataset||{}).lang||(/^\/en(\/|$)/.test(location.pathname)?"en":"ru"), EN=LANG==="en";
const STATIC_EN={"Все предстоящие": "All upcoming", "Сегодня": "Today", "Завтра": "Tomorrow", "Ближайшие выходные": "This weekend", "Свои даты": "Pick dates", "с": "from", "по": "to", "Что": "What", "Вид спорта": "Sport", "Для кого": "For", "Где": "Where", "Поиск": "Search", "События": "Events", "Доступный досуг": "Open any day", "Парки, музеи, выставки, сезонные площадки и кафе — работают в выбранные даты, можно прийти в любой день.": "Parks, museums, exhibitions, seasonal venues and cafés — open on the selected dates, drop in any day.", "Ваша идея может стать новым местом": "Your idea could become a new place", "Расскажите, чего вам не хватает рядом с домом.": "Tell us what you’re missing near home.", "Расскажите, какого досуга вам не хватает": "Tell us what kind of leisure you’re missing", "Мы соберём ответы жителей по районам": "We collect residents’ answers by area", "Покажем их тем, кто открывает студии, клубы и площадки": "And show them to those who open studios, clubs and venues", "Рассказать": "Tell us", "Когда": "When", "Название, место, район…": "Name, venue, area…"};
if(EN){const root=document.querySelector(".lc-dosug"); if(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())){const t=n.nodeValue.trim(); if(t&&STATIC_EN[t]) n.nodeValue=n.nodeValue.replace(t,STATIC_EN[t]);} root.querySelectorAll("[placeholder],[aria-label]").forEach(el=>{["placeholder","aria-label"].forEach(at=>{const v=el.getAttribute(at); if(v&&STATIC_EN[v]) el.setAttribute(at,STATIC_EN[v]);});}); const h=root.querySelector("h1"); if(h&&/Куда/.test(h.textContent)) h.innerHTML='<span class="b">What’s on</span> in Dubai';}}
const T=(ru,en)=>EN?en:ru;
const CITY_EN={"Дубай":"Dubai","Абу-Даби":"Abu Dhabi","Рас-эль-Хайма":"Ras Al Khaimah","Шарджа":"Sharjah"};
const cityName=c=>EN?(CITY_EN[c]||c):c;
const EVENTS = [];
let ITEMS = EVENTS.map(e=>Object.assign({status:"approved"},e));
let DB=null, EDITOR=false, view="site", edOn=false;
const CATS = EN?{newyear:"New Year",camp:"Camps",concert:"Concerts & shows",places:"Places to visit",food:"Where to eat",sport:"Sport",sportev:"Sports events",master:"Workshops",hobby:"Hobbies & courses",expo:"Exhibitions & talks",weekend:"Weekend ideas",date:"Date ideas",games:"Games & socialising"}:{newyear:"Новый год",camp:"Лагеря",concert:"Концерты и шоу",places:"Интересные места",food:"Где поесть",sport:"Спорт",sportev:"Спортивные события",master:"Мастер-классы",hobby:"Хобби и курсы",expo:"Выставки и лекции",weekend:"Куда сходить на выходные",date:"Куда сходить на свидание",games:"Игры и общение"};
const SUBS = EN?{padel:"Padel",tennis:"Tennis",dance:"Dance",yoga:"Yoga & Pilates",water:"Water sports",riding:"Horse riding",winter:"Ice & ski",run:"Running",cycle:"Cycling",fight:"Combat sports",outdoor:"Hiking & trips",other:"Other"}:{padel:"Падел",tennis:"Теннис",dance:"Танцы",yoga:"Йога и пилатес",water:"Водный спорт",riding:"Верховая езда",winter:"Каток и лыжи",run:"Бег",cycle:"Вело",fight:"Единоборства",outdoor:"Хайкинг и выезды",other:"Другое"};
const FSUBS = EN?{promo:"Deals",brunch:"Brunches",music:"Live music",breakfast:"Breakfasts"}:{promo:"Акции",brunch:"Бранчи",music:"Живая музыка",breakfast:"Завтраки"};
const AREAS = EN?{marina:"Marina, JBR, JLT",palm:"Palm Jumeirah",downtown:"Downtown, DIFC, Business Bay",jumeirah:"Jumeirah, Umm Suqeim",barsha:"Al Quoz, Al Barsha",old:"Deira, Bur Dubai, Creek",east:"Mirdif, Festival City, Nad Al Sheba",south:"Dubai Hills, JVC, Sports City",outer:"Expo, Global Village, theme parks",hatta:"Hatta and out-of-town trips",saadiyat:"Saadiyat",yas:"Yas",adcity:"Abu Dhabi City",alain:"Al Ain",dhafra:"Al Dhafra, Liwa"}:{marina:"Marina, JBR, JLT",palm:"Palm Jumeirah",downtown:"Downtown, DIFC, Business Bay",jumeirah:"Jumeirah, Umm Suqeim",barsha:"Al Quoz, Al Barsha",old:"Deira, Bur Dubai, Creek",east:"Mirdif, Festival City, Nad Al Sheba",south:"Dubai Hills, JVC, Sports City",outer:"Expo, Global Village и парки",hatta:"Hatta и выезды за город",saadiyat:"Saadiyat",yas:"Yas",adcity:"Abu Dhabi City",alain:"Al Ain",dhafra:"Al Dhafra, Liwa"};
const AREA_OF_CITY = {"Дубай":["marina","palm","downtown","jumeirah","barsha","old","east","south","outer","hatta"],"Абу-Даби":["saadiyat","yas","adcity","alain","dhafra"]};
const AREA_RULES = [
 ["hatta",/hatta|хатт|wadi |jebel jais|ras al khaimah|рас.эль.хайм|khorfakkan|восточное побережье|kebdah|hebs village|sal shehha|al ruwayyah|al quaa|al qudra|seih al salam|madinat hind|lisaili|al lisaili|marmoom|dubai.al ain road|dubai–al ain|пустын/i,1],
 ["palm",/palm jumeirah|palm west|the palm|five palm|atlantis|zabeel saray|st\.? regis gardens|six senses the palm|bohemia|the penthouse|surf club|club vista mare|nakheel mall|palm jumeirah mall|пальм/i],
 ["marina",/jumeirah lakes|jumeirah beach residence|marina(?! rashid)|jbr|jlt|dmcc|bluewaters|emaar beachfront|dubai harbour|ushua|be beach|media city|media one|internet city|al sufouh|mina seyahi|barsha heights|tecom|the onyx|the greens|p7 arena|the agenda|paddington|playa pacha|pacha icons|five luxe|pure sky|rixos premium|cluster [a-z]|lucky voice|la cantine|delano|dubai college|emirates golf club|sirene beach|little mykonos|марин/i],
 ["south",/jumeirah village|jumeirah park|jumeirah golf|jvc|jvt|dubai hills|sports city|motor city|arabian ranches|damac hills|al barari|studio city|al barsha south|the springs|springs \d|emirates hills|the els club|silicon oasis|miracle garden|me.aisem|academic city|town square|polo & equestrian/i],
 ["downtown",/downtown|dubai mall|burj khalifa|souk al bahar|difc|gate village|gate avenue|brookfield|business bay|бизнес.?бей|za.abeel|zabeel|trade cent|world trade|dwtc|jumeirah emirates towers|emirates towers|museum of the future|dubai opera|coca.cola arena|city walk|al wasl(?! road| rd| plaza)|boulevard|paramount|loop|marriott marquis|sls dubai|hushh|social district|sheikh zayed road|the lofts|frnds|le piaf|raspoutine|shanghai me|ramee dream|bagatelle|sobremesa|harat|billionaire|ce la vi|cé la vi|address sky view|habtoor|blu dubai|one central|cavo|troy|helipad|galleria|даунтаун/i],
 ["jumeirah",/madinat jumeirah|toda|theatre of digital art|jumeirah beach hotel|meyana|burj al arab|mina a.salam|umm suqeim|kite beach|sunset beach|al manara|al safa|pearl jumeira|four seasons resort jumeirah|nammos|mandarin oriental jumeira|al wasl road|al wasl rd|police academy park|jumeirah|джумейр/i],
 ["barsha",/al quoz|alserkal|courtyard playhouse|the junction|mall of the emirates|\bmoe\b|ski dubai|covent garden|al barsha|times square center|msk eastside|scarab|raw coffee|the fridge|аль.куоз/i],
 ["old",/deira|bur dubai|al fahidi|al seef|shindagha|dubai creek|creek harbour|al garhoud|garhoud|wafi|jaddaf|port rashid|mina rashid|qe2|karama|etihad museum|abu hail|rashid stadium|al mamzar|al jalila|creek park|dolphinarium|creek beach|khalid bin al waleed|дейр/i],
 ["east",/mirdif|al nahda|al twar|al tawar|dafza|al khawaneej|al qusais|bowling centre|festival city|nad al sheba|meydan|mushrif|al warqa|safari park/i],
 ["outer",/expo city|al wasl plaza|global village|dubai parks|riverland|legoland|motiongate|img worlds|jafza|dubai investments? park|\bdip\b|jebel ali|dubai south/i],
 ["saadiyat",/saadiyat|саадият/i],
 ["yas",/yas |yas$|yas,|yas island|etihad arena|ferrari world|warner bros|seaworld|yas bay|яс /i],
 ["alain",/al ain|аль.айн|jebel hafit/i],
 ["dhafra",/al dhafra|liwa|tal moreeb|лива/i],
 ["adcity",/emirates palace|corniche|al maryah|reem island|zayed sports city|qasr al watan|sheikh zayed grand mosque|mangrove|al bateen|flavours hub|marina mall|cultural foundation|abu dhabi|абу.даби/i]
];
function areasOf(e){
  if(e.ar) return String(e.ar).split(",").filter(Boolean);
  const own=AREA_OF_CITY[e.city]; if(!own) return [];
  let s=" "+String(e.pl||"").replace(/\(напротив[^)]*\)/ig,"").replace(/;\s*сбор[^;]*/ig,"").replace(/рядом с dubai.?al ain road/ig,"").replace(/(mina rashid|marasi bay) marina/ig,"$1")+" ", out=[];
  for(const [k,re,stop] of AREA_RULES){ if(!own.includes(k)) continue; const g=new RegExp(re.source,"ig"); if(g.test(s)){out.push(k); if(stop) break; s=s.replace(g," ");} }
  if(e.city==="Абу-Даби" && out.length>1) out=out.filter(k=>k!=="adcity");
  return out;
}
const fsOf = e => Array.isArray(e.fs)?e.fs:(e.fs?[e.fs]:[]);
const SUBOF = c => c==="food"?FSUBS:SUBS;
const hasSub = c => c==="sport"||c==="sportev"||c==="food";
const OLD2NEW = {kidsfun:"weekend",kidsdev:"hobby",adults:"date",sport:"sport",yoga:"sport",food:"date",beauty:"date",cowork:"places",other:"weekend"};
const tagsRaw = e => Array.isArray(e.tags)&&e.tags.length ? e.tags : [...new Set((e.cats||[]).map(c=>OLD2NEW[c]||"weekend"))];
const SURVEY = EN?{newyear:"en/entertainment",camp:"en/kidsentertainment",sportev:"en/sport",sport:"en/sport",weekend:"en/kidsentertainment",concert:"en/entertainment",places:"en/entertainment",food:"en/entertainment",master:"en/entertainment",hobby:"en/entertainment",expo:"en/entertainment",date:"en/entertainment",games:"en/entertainment"}:{newyear:"razvlecheniya-dlya-vzroslyh",camp:"razvlecheniya-dlya-detej",sportev:"sport",concert:"razvlecheniya-dlya-vzroslyh",places:"razvlecheniya-dlya-vzroslyh",food:"razvlecheniya-dlya-vzroslyh",sport:"sport",master:"razvlecheniya-dlya-vzroslyh",hobby:"razvlecheniya-dlya-vzroslyh",expo:"razvlecheniya-dlya-vzroslyh",weekend:"razvlecheniya-dlya-detej",date:"razvlecheniya-dlya-vzroslyh",games:"razvlecheniya-dlya-vzroslyh"};
const AUDS = EN?{any:"All",kids:"With kids",adults:"Adults"}:{any:"Все",kids:"С детьми",adults:"Взрослым"};
const MON = EN?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"];
const WD = EN?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["вс","пн","вт","ср","чт","пт","сб"];
const state = {w:"weekend", cat:null, sub:null, ar:null, aud:"any", city:"all", q:"", d1:"", d2:""};
try{const s=JSON.parse(localStorage.getItem("leisure-f")||"null"); if(s){state.w=s.w||state.w; state.aud=s.aud||"any"; state.city=s.city||"all"; if(state.city==="other") state.city="all";}}catch(e){}

const iso = d => d.toISOString().slice(0,10);
const parse = s => new Date(s+"T00:00:00Z");
const add = (s,n) => { const d=parse(s); d.setUTCDate(d.getUTCDate()+n); return iso(d); };
const TODAY = iso(new Date(Date.now()+4*3600e3)); // время Дубая, UTC+4
const FAR = "2099-12-31";

function windowFor(){
  if(state.w==="today") return [TODAY,TODAY];
  if(state.w==="tomorrow"){const t=add(TODAY,1);return [t,t];}
  if(state.w==="weekend"){const g=parse(TODAY).getUTCDay(); if(g===0) return [TODAY,TODAY]; const sat=add(TODAY,(6-g+7)%7); return [sat,add(sat,1)];}
  if(state.w==="custom"){let a=state.d1||TODAY,b=state.d2||a; if(b<a)[a,b]=[b,a]; return [a,b];}
  return [TODAY,FAR];
}
function fmt(s){const d=parse(s);return d.getUTCDate()+" "+MON[d.getUTCMonth()];}
function fmtRange(a,b){ if(!b||a===b) return fmt(a); const A=parse(a),B=parse(b); if(A.getUTCMonth()===B.getUTCMonth()&&A.getUTCFullYear()===B.getUTCFullYear()) return A.getUTCDate()+"–"+B.getUTCDate()+" "+MON[B.getUTCMonth()]; return fmt(a)+" – "+fmt(b);}
function wdOf(s){return WD[parse(s).getUTCDay()];}

function matches(e,a,b){
  if(e.ty==="venue") return (!e.st || e.st<=b) && (!e.en || e.en>=a);
  const st=e.st||"1900-01-01", en=e.en||(e.ty==="recurring"?FAR:st);
  if(st>b||en<a) return false;
  if(e.ty!=="recurring" && !(e.wd&&e.wd.length)) return true;
  let from = a>st?a:st, to = b<en?b:en, n=0;
  for(let d=from; d<=to && n<8; d=add(d,1), n++) if(e.wd.includes(parse(d).getUTCDay())) return true;
  return false;
}
function weekendWin(){const g=parse(TODAY).getUTCDay(); if(g===0) return [TODAY,TODAY]; const sat=add(TODAY,(6-g+7)%7); return [sat,add(sat,1)];}
const NY_OFF=Date.now()>=new Date(2027,0,1).getTime();
function tagsOf(e){const s=new Set(tagsRaw(e)); if(NY_OFF) s.delete("newyear"); return s;}
const AREA_NAMES={marina:["Marina","JBR","JLT"],palm:["Palm Jumeirah"],downtown:["Downtown","DIFC","Business Bay"],jumeirah:["Jumeirah","Umm Suqeim"],barsha:["Al Quoz","Al Barsha"],old:["Deira","Bur Dubai","Creek"],east:["Mirdif","Festival City","Nad Al Sheba"],south:["Dubai Hills","JVC","Sports City"],outer:["Expo","Global Village"],hatta:["Hatta"],saadiyat:["Saadiyat"],yas:["Yas"],adcity:["Abu Dhabi City"],alain:["Al Ain"],dhafra:["Al Dhafra","Liwa"]};
let AR_OPTS=[];
function arShow(q){const L=document.getElementById("arList"); if(!L) return; q=(q||"").trim().toLowerCase();
  const m=AR_OPTS.filter(o=>!q||o.n.toLowerCase().split(/[\s,]+/).concat([o.n.toLowerCase()]).some(w=>w.startsWith(q)));
  L.innerHTML=m.length?m.map(o=>`<li class="chip" data-ar="${esc(o.k)}" data-arn="${esc(o.n)}" style="display:block;margin:0;border:0;border-radius:0;text-align:left;cursor:pointer">${esc(o.n)}${(AREA_NAMES[o.k]||[]).length>1?` <span style="opacity:.55;font-weight:400">· ${esc(AREAS[o.k])}</span>`:""}<span class="n">${o.c}</span></li>`).join(""):`<li style="padding:8px 14px;opacity:.6">${T("Ничего не найдено","No matches")}</li>`; L.hidden=false;}
function arCombo(opts){AR_OPTS=opts; const box=document.getElementById("areas"); if(!box) return;
  if(!document.getElementById("arInp")){box.innerHTML=`<div style="position:relative;display:inline-flex;gap:6px;align-items:center"><input id="arInp" type="text" autocomplete="off" placeholder="${T("Начните вводить район","Start typing an area")}" style="font:inherit;padding:8px 12px;border:1px solid #ddd;min-width:240px"><button type="button" class="chip" data-ar="" id="arClr" aria-label="${T("Сбросить район","Clear area")}">×</button><ul id="arList" hidden style="position:absolute;left:0;top:100%;z-index:30;background:#fff;border:1px solid #ddd;list-style:none;margin:4px 0 0;padding:4px 0;max-height:280px;overflow:auto;min-width:240px;box-shadow:0 4px 14px rgba(0,0,0,.08)"></ul></div>`;
    const inp=document.getElementById("arInp");
    inp.addEventListener("focus",()=>arShow(inp.value===(state.arName||"")?"":inp.value));
    inp.addEventListener("input",()=>arShow(inp.value));
    inp.addEventListener("keydown",ev=>{if(ev.key==="Enter"){const f=document.querySelector("#arList li[data-ar]"); if(f){ev.preventDefault(); f.click();}} if(ev.key==="Escape"){document.getElementById("arList").hidden=true; inp.blur();}});
    inp.addEventListener("blur",()=>setTimeout(()=>{const L=document.getElementById("arList"); if(L) L.hidden=true; inp.value=state.arName||"";},180));}
  const inp=document.getElementById("arInp"); if(document.activeElement!==inp) inp.value=state.ar?(state.arName||AREAS[state.ar]||""):"";
  document.getElementById("arClr").hidden=!state.ar;}
const areaKeys = e => state.city==="other" ? [e.city] : areasOf(e);
const areaLabel = k => state.city==="other" ? cityName(k) : (AREAS[k]||k);
function passFilters(e,{cat=true,ar=true}={}){
  if(cat && state.cat && !tagsOf(e).has(state.cat)) return false;
  if(cat && (state.cat==="sport"||state.cat==="sportev") && state.sub && e.sub!==state.sub) return false;
  if(cat && state.cat==="food" && state.sub && !fsOf(e).includes(state.sub)) return false;
  if(state.aud==="kids" && !(e.aud==="kids"||e.aud==="all")) return false;
  if(state.aud==="adults" && !(e.aud==="adults"||e.aud==="all")) return false;
  if(state.city==="dubai" && e.city!=="Дубай") return false;
  if(state.city==="ad" && e.city!=="Абу-Даби") return false;
  if(state.city==="sharjah" && e.city!=="Шарджа") return false;
  if(state.city==="rak" && e.city!=="Рас-эль-Хайма") return false;
  if(ar && state.ar && state.city!=="all" && !areaKeys(e).includes(state.ar)) return false;
  if(state.q){const h=(e.ti+" "+e.pl+" "+e.sm+" "+e.city+" "+areasOf(e).map(k=>AREAS[k]).join(" ")).toLowerCase(); if(!h.includes(state.q)) return false;}
  return true;
}
const esc = s => String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function dateCell(e,a){
  if(e.ty==="venue") return e.st&&e.st>TODAY?`${T("с","from")} ${fmt(e.st)}<small>${e.en?T("до ","until ")+fmt(e.en):T("откроется","opening")}</small>`:(e.en?`${T("работает","open")}<small>${T("до","until")} ${fmt(e.en)}</small>`:(e.st&&e.st>=add(TODAY,-21)?`${T("открыто","now open")}<small>${T("с","since")} ${fmt(e.st)}</small>`:T(`в любой день`,`any day`)));
  if(e.ty==="recurring"){const days=e.wd.length===7?T("ежедневно","daily"):e.wd.map(x=>WD[x]).join(", "); return `${days}<small>${e.en?T("до ","until ")+fmt(e.en):T("регулярно","regular")}</small>`;}
  const st=e.st,en=e.en||st, now = st<TODAY && en>=TODAY;
  let h = fmtRange(st,en) + `<small>${st===en?wdOf(st):wdOf(st)+" – "+wdOf(en)}</small>`;
  if(now) h += `<span class="now">${T("идёт сейчас","on now")}</span>`; else if(st===TODAY) h+=`<span class="now">${T("сегодня","today")}</span>`;
  return h;
}
function card(e,a){
  const audT = e.aud==="kids"?T("детям","kids"):e.aud==="adults"?T("взрослым","adults"):T("всей семье","all ages");
  const links = [];
  // гостям — только ссылка на само событие или организатора; пост в Telegram видит только редактор
  const u=String(e.u||"");
  const LBL=T("Перейти на сайт ↗","Go to website ↗");
  if(e.src==="pl") { if(u) links.push(`<a href="${esc(u)}" target="_blank" rel="noopener">${LBL}</a>`); }
  else {
    if(u && !/t\.me\/c\//.test(u)) links.push(`<a href="${esc(u)}" target="_blank" rel="noopener">${LBL}</a>`);
    if(EDITOR && e.s && e.p) links.push(`<a href="https://t.me/${esc(e.s)}/${esc(e.p)}" target="_blank" rel="noopener">Источник в Telegram (видно только вам) ↗</a>`);
  }
  return `<article class="item" data-id="${esc(e.id)}"><div class="date">${dateCell(e,a)}</div><div style="min-width:0">
    <h3>${esc(e.ti)}</h3><div class="meta">${esc(e.pl)}${e.city&&!String(e.pl).includes(e.city)&&!String(e.pl).includes(cityName(e.city))?" · "+esc(cityName(e.city)):""}</div>
    <p>${esc(e.sm)}</p>
    ${EDITOR?`<div class="tags">${[...tagsOf(e)].map(c=>`<span class="tag">${c==="sport"&&e.sub&&SUBS[e.sub]?SUBS[e.sub]:c==="food"&&fsOf(e).length?CATS[c]+": "+fsOf(e).map(k=>FSUBS[k]||k).join(", "):CATS[c]}</span>`).join("")}<span class="tag">${audT}</span>${e.pr?`<span class="tag price">${esc(e.pr)}</span>`:""}</div>`:(e.pr?`<div class="meta">${esc(e.pr)}</div>`:"")}
    <div class="links">${links.join("")}</div>${(EDITOR&&(edOn||view!=="site"))?editor(e):""}</div></article>`;
}

function editor(e){
  const id=esc(e.id);
  const tg=tagsRaw(e);
  const chips=Object.keys(CATS).map(k=>`<button class="chip" data-act="cat" data-id="${id}" data-c="${k}" aria-pressed="${tg.includes(k)}">${CATS[k]}</button>`).join("")
    + ((tg.includes("sport")||tg.includes("sportev"))?`<select aria-label="Вид спорта" data-act="f" data-f="sub" data-id="${id}">${Object.entries(SUBS).map(([k,v])=>`<option value="${k}"${(e.sub||"other")===k?" selected":""}>${v}</option>`).join("")}</select>`:"")
    + (tg.includes("food")?`<div style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px"><span style="font-size:12px;opacity:.7">Где поесть:</span>${Object.entries(FSUBS).map(([k,v])=>`<button class="chip" data-act="fs" data-id="${id}" data-v="${k}" aria-pressed="${fsOf(e).includes(k)}">${v}</button>`).join("")}</div>`:"");
  const st=e.status||"approved";
  const acts = st==="approved" ? `<button class="btn no" data-act="status" data-id="${id}" data-s="rejected">Снять с сайта</button>`
    : st==="pending" ? `<button class="btn ok" data-act="status" data-id="${id}" data-s="approved">Опубликовать</button><button class="btn no" data-act="status" data-id="${id}" data-s="rejected">Отклонить</button>`
    : `<button class="btn" data-act="status" data-id="${id}" data-s="pending">Вернуть на проверку</button>`;
  return `<div class="ed">
    <div class="row"><span class="st ${st}">${st==="approved"?"на сайте":st==="pending"?"на проверке":"отклонено"}</span><input type="text" aria-label="Название" data-act="f" data-f="ti" data-id="${id}" value="${esc(e.ti)}"></div>
    <div class="row">${chips}</div>
    ${AREA_OF_CITY[e.city]?`<div class="row"><label>Район</label><select aria-label="Район" data-act="f" data-f="ar" data-id="${id}"><option value=""${e.ar?"":" selected"}>авто: ${esc(areasOf(Object.assign({},e,{ar:""})).map(k=>AREAS[k]).join(", ")||"не определён")}</option>${AREA_OF_CITY[e.city].map(k=>`<option value="${k}"${e.ar===k?" selected":""}>${AREAS[k]}</option>`).join("")}</select></div>`:""}
    <div class="row"><label>Ссылка организатора</label><input type="text" aria-label="Ссылка организатора" data-act="f" data-f="u" data-id="${id}" value="${esc(e.u)}" placeholder="https://…"></div>
    <div class="row"><label>Для кого</label><select data-act="f" data-f="aud" data-id="${id}">${[["all","всей семье"],["kids","детям"],["adults","взрослым"]].map(([v,l])=>`<option value="${v}"${e.aud===v?" selected":""}>${l}</option>`).join("")}</select>
      ${e.ty==="venue"?"":`<label>с</label><input type="date" data-act="f" data-f="st" data-id="${id}" value="${esc(e.st)}"><label>по</label><input type="date" data-act="f" data-f="en" data-id="${id}" value="${esc(e.en)}">`}</div>
    <div class="row">${acts}<span class="saving" data-saving="${id}"></span></div></div>`;
}
const chains={};
function save(id,patch){
  const it=ITEMS.find(x=>x.id===id); if(!it) return;
  Object.assign(it,patch); render();
  if(!DB) return;
  const el=()=>document.querySelector(`[data-saving="${CSS.escape(id)}"]`);
  chains[id]=(chains[id]||Promise.resolve()).then(()=>DB.collection("items").doc(id).update(Object.assign({},patch,{updatedAt:new Date().toISOString()})))
    .then(()=>{const s=el(); if(s) s.textContent="Сохранено";})
    .catch(err=>{const s=el(); if(s) s.textContent="Не сохранилось: "+(err&&err.code||"ошибка")+". Обновите страницу и попробуйте ещё раз.";});
}
function onEdit(ev){
  const t=ev.target.closest("[data-act]"); if(!t||!EDITOR) return;
  const id=t.dataset.id, it=ITEMS.find(x=>x.id===id); if(!it) return;
  if(ev.type==="click"&&t.dataset.act==="cat"){const c=t.dataset.c, cur=tagsRaw(it); let cs=cur.includes(c)?cur.filter(x=>x!==c):[...cur,c]; if(!cs.length) return; const p={tags:cs}; if((c==="sport"||c==="sportev")&&cs.includes(c)&&!it.sub) p.sub="other"; save(id,p);}
  if(ev.type==="click"&&t.dataset.act==="fs") {const a=fsOf(it),v=t.dataset.v; save(id,{fs:a.includes(v)?a.filter(x=>x!==v):[...a,v]});}
  if(ev.type==="click"&&t.dataset.act==="status") save(id,{status:t.dataset.s});
  if(ev.type==="change"&&t.dataset.act==="f"){const v=t.value.trim(); if(t.dataset.f==="ti"&&!v) return; save(id,{[t.dataset.f]:v});}
}
["events","venues","queue"].forEach(k=>{const el=document.getElementById(k); el.addEventListener("click",onEdit); el.addEventListener("change",onEdit);});
function renderEditor(){
  const bar=document.getElementById("edbar"); bar.hidden=!EDITOR; if(!EDITOR) return;
  bar.querySelectorAll(".seg").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===view));
  const pend=ITEMS.filter(e=>e.status==="pending"), rej=ITEMS.filter(e=>e.status==="rejected");
  document.getElementById("nPend").textContent=pend.length; document.getElementById("nRej").textContent=rej.length;
  document.getElementById("siteBox").hidden = view!=="site";
  document.getElementById("queueBox").hidden = view==="site";
  if(view!=="site"){
    const list=(view==="pending"?pend:rej).slice().sort((x,y)=>(y.d||"").localeCompare(x.d||""));
    document.getElementById("qH").textContent = view==="pending"?"На проверке":"Отклонено";
    document.getElementById("qSub").textContent = view==="pending"?"Новые находки из каналов. Отметьте категории, поправьте название или даты и опубликуйте или отклоните.":"Карточки, которые не попадут на сайт. Любую можно вернуть на проверку.";
    document.getElementById("queue").innerHTML = list.map(e=>card(e,TODAY)).join("") || `<div class="empty">${view==="pending"?"Очередь пуста. Новые находки появятся после ежедневного обновления.":"Отклонённых нет."}</div>`;
  }
}
function render(){
  renderEditor();
  const [a,b]=windowFor();
  document.querySelectorAll(".seg").forEach(x=>x.setAttribute("aria-pressed",x.dataset.w===state.w));
  document.getElementById("rangeBox").hidden = state.w!=="custom";
  document.getElementById("span").textContent = b===FAR ? T(`с ${fmt(a)} и дальше`,`from ${fmt(a)} onwards`) : (a===b?`${fmt(a)}, ${wdOf(a)}`:`${fmtRange(a,b)} · ${wdOf(a)}–${wdOf(b)}`);
  if(state.w==="weekend" && state.cat==="weekend") state.cat=null;
  const inWin = ITEMS.filter(e=>(e.status||"approved")==="approved" && matches(e,a,b));
  // счётчики категорий по текущему окну и прочим фильтрам
  const base = inWin.filter(e=>passFilters(e,{cat:false}));
  const cnt={}, scnt={}; base.forEach(e=>{const t=tagsOf(e); t.forEach(c=>cnt[c]=(cnt[c]||0)+1); if(state.cat&&t.has(state.cat)){const ks=state.cat==="food"?fsOf(e):[e.sub||"other"]; ks.forEach(k=>scnt[k]=(scnt[k]||0)+1);}});
  document.getElementById("cats").innerHTML = `<button class="chip" data-cat="" aria-pressed="${!state.cat}">${T("Все","All")}</button>` + Object.keys(CATS).filter(k=>(cnt[k]||state.cat===k) && !(k==="weekend"&&state.w==="weekend")).map(k=>`<button class="chip" data-cat="${k}" aria-pressed="${state.cat===k}">${CATS[k]}<span class="n">${cnt[k]||0}</span></button>`).join("");
  document.getElementById("subRow").hidden = !hasSub(state.cat) || (!Object.keys(scnt).length && !state.sub); {const l=document.querySelector("#subRow .lbl"); if(l) l.textContent = state.cat==="food"?T("Что ищете","Looking for"):T("Вид спорта","Sport");}
  document.getElementById("subs").innerHTML = `<button class="chip" data-sub="" aria-pressed="${!state.sub}">${state.cat==="food"?T("Всё","All"):T("Все виды","All sports")}</button>` + Object.keys(SUBOF(state.cat)).filter(k=>scnt[k]||state.sub===k).map(k=>`<button class="chip" data-sub="${k}" aria-pressed="${state.sub===k}">${SUBOF(state.cat)[k]}<span class="n">${scnt[k]||0}</span></button>`).join("");
  document.getElementById("auds").innerHTML = Object.entries(AUDS).map(([k,v])=>`<button class="chip" data-aud="${k}" aria-pressed="${state.aud===k}">${v}</button>`).join("");
  document.getElementById("cities").innerHTML = [["all",T("Все","All")],["dubai",T("Дубай","Dubai")],["ad",T("Абу-Даби","Abu Dhabi")],["sharjah",T("Шарджа","Sharjah")],["rak",T("Рас-эль-Хайма","Ras Al Khaimah")]].map(([k,v])=>`<button class="chip" data-city="${k}" aria-pressed="${state.city===k}">${v}</button>`).join("");
  {let r=document.getElementById("areaRow"); if(!r){const c=document.getElementById("cities"); r=document.createElement("div"); r.className="row"; r.id="areaRow"; r.innerHTML=`<span class="lbl">${T("Район","Area")}</span><div class="row" id="areas"></div>`; (c.closest(".filters > .row")||c.parentNode).insertAdjacentElement("afterend",r);}
   const acnt={}; if(state.city!=="all") inWin.filter(e=>passFilters(e,{ar:false})).forEach(e=>areaKeys(e).forEach(k=>acnt[k]=(acnt[k]||0)+1));
   const order = state.city==="dubai"?AREA_OF_CITY["Дубай"]:state.city==="ad"?AREA_OF_CITY["Абу-Даби"]:Object.keys(acnt).sort();
   const keys = order.filter(k=>acnt[k]||state.ar===k);
   r.hidden = state.city==="all" || !keys.length;
   arCombo(keys.flatMap(k=>(AREA_NAMES[k]||[areaLabel(k)]).map(n=>({n,k,c:acnt[k]||0}))));}
  const shown = inWin.filter(passFilters);
  const evs = shown.filter(e=>e.ty!=="venue").sort((x,y)=>{const xs=(x.st||"")<a?a:x.st, ys=(y.st||"")<a?a:y.st; return xs<ys?-1:xs>ys?1:(x.en||x.st||"").localeCompare(y.en||y.st||"");});
  const vns = shown.filter(e=>e.ty==="venue").sort((x,y)=>(y.st||y.d).localeCompare(x.st||x.d));
  document.getElementById("evSub").textContent = evs.length ? (EN?`${evs.length} event${evs.length===1?"":"s"} on the selected dates`:`${evs.length} ${plural(evs.length,"событие","события","событий")} в выбранные даты`) : "";
  document.getElementById("events").innerHTML = evs.map(e=>card(e,a)).join("") || `<div class="empty">${T("В эти даты событий не нашлось. Попробуйте другие дни или уберите фильтры — места ниже открыты всегда.","No events on these dates. Try other days or clear the filters — the places below are open any day.")}</div>`;
  document.getElementById("venues").innerHTML = vns.map(e=>card(e,a)).join("") || `<div class="empty">${T("Под эти фильтры мест нет.","No places match these filters.")}</div>`;
  const one = state.cat;
  document.getElementById("ctaA").href = "https://lovely.city/"+(one?SURVEY[one]+"/":(EN?"en/":"")); document.querySelectorAll(".ctaB").forEach(x=>x.href=document.getElementById("ctaA").href);
  
  try{localStorage.setItem("leisure-f",JSON.stringify({w:state.w,aud:state.aud,city:state.city}));}catch(e){}
}
function plural(n,a,b,c){const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c;}

document.querySelector(".when").addEventListener("click",ev=>{const t=ev.target.closest(".seg"); if(!t) return; state.w=t.dataset.w; if(state.w==="custom"&&!state.d1){state.d1=TODAY; state.d2=add(TODAY,6); d1.value=state.d1; d2.value=state.d2;} render();});
document.querySelector(".filters").addEventListener("click",ev=>{const t=ev.target.closest(".chip"); if(!t) return;
  if(t.dataset.cat!==undefined){const k=t.dataset.cat||null; state.cat = state.cat===k?null:k; state.sub=null;}
  if(t.dataset.sub!==undefined){state.sub=t.dataset.sub||null;}
  if(t.dataset.aud) state.aud=t.dataset.aud;
  if(t.dataset.city){ if(state.city!==t.dataset.city){ state.ar=null; state.arName=null; } state.city=t.dataset.city; }
  if(t.dataset.ar!==undefined){ state.ar=t.dataset.ar||null; state.arName=t.dataset.arn||null; const L=document.getElementById("arList"); if(L) L.hidden=true; const i=document.getElementById("arInp"); if(i) i.blur(); }
  render();});
const d1=document.getElementById("d1"), d2=document.getElementById("d2");
d1.addEventListener("change",()=>{state.d1=d1.value; render();});
d2.addEventListener("change",()=>{state.d2=d2.value; render();});
document.getElementById("q").addEventListener("input",ev=>{state.q=ev.target.value.trim().toLowerCase(); render();});
if(state.w==="custom"){state.d1=TODAY;state.d2=add(TODAY,6);d1.value=state.d1;d2.value=state.d2;}
render();
document.getElementById("edbar").addEventListener("click",ev=>{const t=ev.target.closest(".seg"); if(!t) return; view=t.dataset.v; render();});
document.getElementById("edOn").addEventListener("change",ev=>{edOn=ev.target.checked; render();});
(async()=>{
  try{
    const c=window.claude; if(!c||!c.use) return;
    const [db,user]=await Promise.all([c.use("db"),c.use("user")]);
    if(!db) return;
    DB=db;
    EDITOR = !!(user && ((await user.isOwner()) || (await user.canEdit())));
    db.collection("items").onSnapshot(snap=>{
      if(snap.empty){ render(); return; }
      ITEMS = snap.docs.map(d=>Object.assign({id:d.id},d.data())).filter(e=>Array.isArray(e.tags)||Array.isArray(e.cats));
      render();
    },()=>{});
    render();
  }catch(e){}
})();

(async()=>{try{const h=Math.floor(Date.now()/3600e3), base="https://raw.githubusercontent.com/lovely-city/events/main/";
const d=await fetch(base+"events.json?t="+h,{cache:"no-store"}).then(r=>r.json());
let tr={}; if(EN){try{tr=await fetch(base+"tr.json?t="+h,{cache:"no-store"}).then(r=>r.json());}catch(e){}}
if(Array.isArray(d)&&!DB){ITEMS=d.map(e=>Object.assign({status:"approved"},e,EN&&tr[e.id]?tr[e.id]:{}));render();}}catch(e){}})();
