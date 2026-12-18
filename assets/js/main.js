
var WA = "201067321531";
var fmt = function(n){ return n.toLocaleString("en-US"); };
var money = function(n){ return fmt(n) + " ج.م"; };

var CATS = [
  {id:"all", label:"الكل"},
  {id:"indoor", label:"كاميرات داخلية"},
  {id:"outdoor", label:"كاميرات خارجية"},
  {id:"ptz", label:"متحركة PTZ"},
  {id:"wifi", label:"واي فاي ذكية"},
  {id:"recorder", label:"أجهزة تسجيل"},
  {id:"alarm", label:"إنذار وتحكّم بالدخول"}
];
var catLabel = function(id){ for(var i=0;i<CATS.length;i++) if(CATS[i].id===id) return CATS[i].label; return id; };

var PRODUCTS = [
 {id:"dome-d5", cat:"indoor", name:"كاميرا قبة داخلية BASIRA D5", img:"assets/img/img-02.jpg", price:1850, was:2300, stock:"in",
  chips:["5MP","رؤية ليلية 30م","ميكروفون مدمج"],
  desc:"قبة داخلية أنيقة للمحلات والمكاتب والعيادات، صورة واضحة بالنهار والليل وتسجيل صوت مع الصورة.",
  specs:[["الدقة","5 ميجابكسل (2560×1920)"],["العدسة","2.8مم — زاوية رؤية 103°"],["الرؤية الليلية","أشعة تحت حمراء حتى 30 متر"],["الصوت","ميكروفون مدمج"],["التوصيل","PoE / 12V — كابل واحد للطاقة والبيانات"],["الحماية","هيكل معدني مقاوم للعبث IK08"],["الضمان","سنتين"]]},
 {id:"turret-t4", cat:"indoor", name:"كاميرا Turret داخلية BASIRA T4", img:"assets/img/img-03.jpg", price:1650, was:1950, stock:"in",
  chips:["4MP","رؤية ليلية 25م","كشف حركة ذكي"],
  desc:"اختيار عملي للمنازل والمحلات الصغيرة، كشف حركة ذكي بيقلّل التنبيهات الكاذبة وبيفرّق بين الإنسان وأي حركة تانية.",
  specs:[["الدقة","4 ميجابكسل (2560×1440)"],["العدسة","2.8مم — زاوية رؤية 100°"],["الرؤية الليلية","حتى 25 متر"],["الذكاء","كشف إنسان ومركبة"],["التوصيل","PoE / 12V"],["الضمان","سنتين"]]},
 {id:"bullet-b5", cat:"outdoor", name:"كاميرا خارجية BASIRA B5 ألوان ليلية", img:"assets/img/img-04.jpg", price:2450, was:2950, stock:"in",
  chips:["5MP","ألوان ليلية","IP67 ضد المطر"],
  desc:"كاميرا خارجية بإضاءة دافئة بتخلي الصورة ملوّنة حتى في الضلمة الكاملة، مثالية لمداخل المحلات والجراجات.",
  specs:[["الدقة","5 ميجابكسل (2880×1620)"],["العدسة","3.6مم — زاوية رؤية 87°"],["الرؤية الليلية","ألوان كاملة حتى 30 متر"],["الحماية","IP67 — مطر وتراب"],["الصوت","ميكروفون مدمج"],["التوصيل","PoE / 12V"],["الضمان","سنتين"]]},
 {id:"bullet-b8", cat:"outdoor", name:"كاميرا خارجية BASIRA B8 بدقة 4K", img:"assets/img/img-05.jpg", price:3650, was:4400, stock:"low",
  chips:["8MP / 4K","زوم بصري","IP67"],
  desc:"أعلى تفاصيل ممكنة لقراءة اللوحات والوجوه من بعيد، للبوابات والمخازن والمساحات الواسعة.",
  specs:[["الدقة","8 ميجابكسل 4K (3840×2160)"],["العدسة","2.8–12مم موتورايزد — زوم بصري"],["الرؤية الليلية","حتى 50 متر"],["الذكاء","كشف إنسان ومركبة وعبور خط"],["الحماية","IP67 — هيكل معدني كامل"],["التوصيل","PoE / 12V"],["الضمان","سنتين"]]},
 {id:"ptz-p25", cat:"ptz", name:"كاميرا متحركة PTZ BASIRA P25 زوم 25×", img:"assets/img/img-06.jpg", price:8900, was:10800, stock:"in",
  chips:["زوم 25×","تتبّع تلقائي","دوران 360°"],
  desc:"كاميرا متحركة بتتبّع الحركة تلقائيًا وتقرّب عليها، تغطي ساحة كاملة لوحدها بدل أربع كاميرات ثابتة.",
  specs:[["الدقة","4 ميجابكسل (2560×1440)"],["الزوم","بصري 25× + رقمي 16×"],["الحركة","دوران 360° وإمالة 90°"],["التتبّع","تتبّع تلقائي للإنسان والمركبة"],["الرؤية الليلية","حتى 100 متر"],["الحماية","IP66 — خارجية"],["الضمان","سنتين"]]},
 {id:"ptz-p10", cat:"ptz", name:"كاميرا متحركة مدمجة BASIRA P10", img:"assets/img/img-07.jpg", price:4950, was:5900, stock:"out",
  chips:["زوم 10×","صوت اتجاهين","IP66"],
  desc:"PTZ مدمجة للمحلات والمداخل، تحكّم كامل من الموبايل وصوت اتجاهين للتحدث مع اللي قدام الكاميرا.",
  specs:[["الدقة","5 ميجابكسل"],["الزوم","بصري 10×"],["الحركة","دوران 355° وإمالة 90°"],["الصوت","سماعة وميكروفون — اتجاهين"],["الرؤية الليلية","حتى 50 متر"],["الحماية","IP66"],["الضمان","سنتين"]]},
 {id:"wifi-w3", cat:"wifi", name:"كاميرا واي فاي داخلية BASIRA W3", img:"assets/img/img-08.jpg", price:1450, was:1800, stock:"in",
  chips:["3MP","دوران 360°","من غير أسلاك"],
  desc:"للبيت والمكتب الصغير: تركيب في دقائق من غير تمديدات، دوران كامل من الموبايل وتنبيه فوري عند أي حركة.",
  specs:[["الدقة","3 ميجابكسل (2304×1296)"],["الحركة","دوران 355° وإمالة 85°"],["التخزين","كارت ميموري حتى 256GB"],["الصوت","اتجاهين — تحدّث واسمع"],["الرؤية الليلية","حتى 10 متر"],["الاتصال","واي فاي 2.4GHz"],["الضمان","سنتين"]]},
 {id:"wifi-solar", cat:"wifi", name:"كاميرا شمسية BASIRA S4 بشريحة 4G", img:"assets/img/img-09.jpg", price:4250, was:5100, stock:"low",
  chips:["طاقة شمسية","شريحة 4G","بطارية مدمجة"],
  desc:"للمزارع والمواقع البعيدة وأي مكان مفيهوش كهربا ولا إنترنت: لوح شمسي وبطارية وشريحة بيانات، ومتابعة من الموبايل.",
  specs:[["الدقة","4 ميجابكسل"],["الطاقة","لوح شمسي 8W + بطارية 10400mAh"],["الاتصال","شريحة 4G — بدون واي فاي"],["الحركة","دوران 355° من الموبايل"],["الرؤية الليلية","ألوان حتى 25 متر"],["الحماية","IP66 — خارجية"],["الضمان","سنتين"]]},
 {id:"nvr-8", cat:"recorder", name:"جهاز تسجيل NVR بصيرة 8 قنوات", img:"assets/img/img-10.jpg", price:4200, was:4950, stock:"in",
  chips:["8 قنوات PoE","حتى 8MP","هارد 2TB"],
  desc:"قلب النظام للمحلات والشركات الصغيرة: 8 منافذ PoE بتشغّل الكاميرات بكابل واحد، وتسجيل متواصل وبحث ذكي في التسجيلات.",
  specs:[["القنوات","8 قنوات PoE مدمجة"],["الدقة المدعومة","حتى 8MP / 4K لكل قناة"],["التخزين","هارد 2TB مرفق — قابل للترقية"],["الضغط","H.265+ لتوفير مساحة التخزين"],["المتابعة","موبايل وكمبيوتر من أي مكان"],["الضمان","سنتين"]]},
 {id:"nvr-16", cat:"recorder", name:"جهاز تسجيل NVR بصيرة 16 قناة", img:"assets/img/img-11.jpg", price:6800, was:7900, stock:"in",
  chips:["16 قناة PoE","حتى 8MP","هارد 4TB"],
  desc:"للمخازن والشركات والمباني الكبيرة: 16 قناة وتخزين واسع لأيام تسجيل أطول، مع صلاحيات مستخدمين متعددة.",
  specs:[["القنوات","16 قناة PoE مدمجة"],["الدقة المدعومة","حتى 8MP / 4K لكل قناة"],["التخزين","هارد 4TB مرفق — مكان لهارد إضافي"],["الضغط","H.265+"],["المستخدمين","صلاحيات متعددة لكل مستخدم"],["المتابعة","موبايل وكمبيوتر"],["الضمان","سنتين"]]},
 {id:"alarm-a1", cat:"alarm", name:"طقم إنذار لاسلكي BASIRA A1", img:"assets/img/img-12.jpg", price:3350, was:3990, stock:"in",
  chips:["حساس حركة وباب","سرينة 110dB","تنبيه موبايل"],
  desc:"طقم إنذار كامل للبيت والمحل: حساس حركة وحساس باب وسرينة قوية وريموت، وتنبيه فوري على موبايلك عند أي محاولة دخول.",
  specs:[["المحتويات","سرينة + حساس حركة + حساس باب + ريموت"],["قوة السرينة","110 ديسيبل"],["الاتصال","واي فاي — تنبيهات موبايل فورية"],["البطارية","احتياطية عند انقطاع الكهربا"],["التوسّع","يدعم حساسات إضافية حتى 30 حساس"],["الضمان","سنتين"]]},
 {id:"lock-l1", cat:"alarm", name:"قفل ذكي بالبصمة BASIRA L1", img:"assets/img/img-13.jpg", price:5450, was:6500, stock:"in",
  chips:["بصمة وكود وكارت","فتح من الموبايل","سجل دخول"],
  desc:"ودّع المفاتيح: فتح بالبصمة أو الكود أو الكارت أو الموبايل، مع سجل كامل بمين دخل وإمتى — للبيوت والمكاتب.",
  specs:[["طرق الفتح","بصمة + كود + كارت + موبايل + مفتاح طوارئ"],["البصمات","حتى 100 بصمة"],["البطارية","حتى 10 شهور + منفذ طوارئ USB"],["السجل","تاريخ دخول كامل على التطبيق"],["التركيب","على الأبواب الخشب والمعدن القياسية"],["الضمان","سنتين"]]}
];

var PACKAGES = [
 {id:"pkg-shop", name:"باقة المحل", cams:"CAM × 4", img:"assets/img/img-14.jpg", price:14900, was:18500,
  forText:"للمحلات والصيدليات والعيادات الصغيرة",
  items:["4 كاميرات 5MP (داخلي وخارجي)","جهاز تسجيل 8 قنوات + هارد 2TB","كابلات وتمديد حتى 80 متر","تركيب وتشغيل على الموبايل","ضمان سنتين"]},
 {id:"pkg-company", name:"باقة الشركة", cams:"CAM × 8", img:"assets/img/img-15.jpg", price:27900, was:34000, hot:true,
  forText:"للشركات والمكاتب والمطاعم والمدارس",
  items:["8 كاميرات 5MP ألوان ليلية","جهاز تسجيل 16 قناة + هارد 4TB","كابلات وتمديد حتى 160 متر","تركيب وتشغيل + تدريب فريقك","صلاحيات مستخدمين متعددة","ضمان سنتين"]},
 {id:"pkg-warehouse", name:"باقة المخزن", cams:"CAM × 16", img:"assets/img/img-16.jpg", price:52900, was:64000,
  forText:"للمخازن والمصانع والجراجات الكبيرة",
  items:["16 كاميرا 5MP منها 2 متحركة PTZ","جهاز تسجيل 16 قناة + هارد 8TB","كابلات وتمديد حتى 320 متر","تركيب وتشغيل وغرفة متابعة","عقد صيانة سنة مجانًا","ضمان سنتين"]}
];

var CAM_TILES = [
 {img:"assets/img/img-17.jpg", tag:"CAM 01", place:"مدخل المحل", detect:true},
 {img:"assets/img/img-18.jpg", tag:"CAM 02", place:"المخزن — ممر 3"},
 {img:"assets/img/img-19.jpg", tag:"CAM 03", place:"المكتب الرئيسي"},
 {img:"assets/img/img-20.jpg", tag:"CAM 04", place:"الجراج"}
];

var FAQS = [
 ["التركيب بياخد وقت قد إيه؟","باقة المحل 4 كاميرات بتتركب وتشتغل في نفس اليوم غالبًا. الباقات الأكبر (8 و16 كاميرا) من يوم ليومين حسب طبيعة المكان ومسارات الكابلات، وده بيتحدد في المعاينة قبل ما نبدأ."],
 ["أقدر أشوف الكاميرات من الموبايل وأنا برّه؟","أيوه، كل أنظمتنا بتتوصّل بتطبيق موبايل للبث المباشر ومراجعة التسجيلات واستقبال تنبيهات الحركة من أي مكان فيه إنترنت، وبنظبطه لك على موبايلك يوم التركيب."],
 ["التسجيلات بتفضل محفوظة قد إيه؟","حسب عدد الكاميرات وحجم الهارد. باقة المحل بهارد 2TB بتحفظ حوالي أسبوعين تسجيل متواصل، وباقة الشركة 4TB حوالي 3 أسابيع، وتقدر تزود الهارد في أي وقت."],
 ["الدفع إزاي؟ وفيه تقسيط؟","الدفع عند الاستلام بعد التركيب والتجربة. وللباقات الكبيرة ممكن تقسيم المبلغ على دفعات بالاتفاق قبل التنفيذ، كلّمنا واتساب وهنظبطها معاك."],
 ["الضمان بيغطي إيه؟","ضمان سنتين على الكاميرات وأجهزة التسجيل ضد عيوب الصناعة، واستبدال فوري لأي قطعة فيها عيب في أول 14 يوم. الكابلات والتركيب عليهم ضمان سنة."],
 ["عندي كاميرات قديمة، ينفع تطوّروها؟","في حالات كتير أيوه. بنعاين النظام الحالي ونقولك إيه اللي ينفع يكمل وإيه اللي يستاهل يتغيّر، عشان متدفعش في حاجة مش محتاجها."]
];

/* ---------- ticker / clock / camera wall ---------- */
(function(){
  var items = ["<b>تركيب احترافي</b> وتشغيل على الموبايل","ضمان <b>سنتين</b> مكتوب","<b>الدفع عند الاستلام</b>","معاينة وتحديد أماكن الكاميرات","شحن لجميع المحافظات","<i>●</i> بث مباشر وتنبيهات حركة لحظية"];
  var html = "";
  for(var r=0;r<2;r++) for(var i=0;i<items.length;i++) html += "<span>"+items[i]+"</span><span aria-hidden='true'>◆</span>";
  document.getElementById("tickerTrack").innerHTML = html;

  var grid = document.getElementById("camGrid");
  grid.innerHTML = CAM_TILES.map(function(c){
    return "<div class='cam'><img src='"+c.img+"' alt='بث كاميرا "+c.place+"'>"
      + (c.detect ? "<span class='detect'></span>" : "")
      + "<div class='hud'><span class='tag'>"+c.tag+" <b>● LIVE</b></span>"
      + "<span class='time cam-time'>--:--:--</span>"
      + "<span class='place'>"+c.place+"</span>"
      + "<span class='corner c1'></span><span class='corner c2'></span><span class='corner c3'></span><span class='corner c4'></span>"
      + "</div></div>";
  }).join("");

  function tickClock(){
    var d = new Date();
    var p = function(n){ return (n<10?"0":"")+n; };
    var t = p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());
    document.getElementById("wallClock").textContent = t;
    var els = document.querySelectorAll(".cam-time");
    for(var i=0;i<els.length;i++) els[i].textContent = t;
  }
  tickClock(); setInterval(tickClock, 1000);
  document.getElementById("year").textContent = new Date().getFullYear();
})();

/* ---------- products ---------- */
var activeCat = "all", searchQ = "";
var stockMeta = {
  "in":  {cls:"",     label:"متوفر — جاهز للشحن والتركيب"},
  "low": {cls:" low", label:"كمية محدودة — اطلب قبل النفاد"},
  "out": {cls:" out", label:"نفدت الكمية — كلّمنا لموعد التوفر"}
};
function findItem(id){
  var all = PRODUCTS.concat(PACKAGES);
  for(var i=0;i<all.length;i++) if(all[i].id===id) return all[i];
  return null;
}
function discount(p){ return p.was ? Math.round((1 - p.price/p.was)*100) : 0; }

function renderFilters(){
  document.getElementById("filters").innerHTML = CATS.map(function(c){
    return "<button type='button' role='tab' class='filter-btn"+(c.id===activeCat?" active":"")+"' data-cat='"+c.id+"'>"+c.label+"</button>";
  }).join("");
  document.getElementById("footCats").innerHTML = CATS.slice(1).map(function(c){
    return "<li><a href='#products' data-foot-cat='"+c.id+"'>"+c.label+"</a></li>";
  }).join("");
}
function renderProducts(){
  var list = PRODUCTS.filter(function(p){
    if(activeCat!=="all" && p.cat!==activeCat) return false;
    if(searchQ && (p.name+" "+p.chips.join(" ")).indexOf(searchQ)===-1) return false;
    return true;
  });
  document.getElementById("resultCount").textContent = list.length ? ("عرض "+list.length+" من "+PRODUCTS.length+" منتج") : "";
  var grid = document.getElementById("productGrid");
  if(!list.length){
    grid.innerHTML = "<div class='empty'><b>مفيش منتجات مطابقة</b>جرّب كلمة بحث تانية أو اختار تصنيف مختلف.</div>";
    return;
  }
  grid.innerHTML = list.map(function(p){
    var s = stockMeta[p.stock], d = discount(p);
    return "<article class='card'>"
      + "<div class='card-img' data-qv='"+p.id+"' role='button' tabindex='0' aria-label='تفاصيل "+p.name+"'>"
      +   (d ? "<span class='badge'>خصم "+d+"%</span>" : "")
      +   "<span class='badge-cat'>"+catLabel(p.cat)+"</span>"
      +   "<img src='"+p.img+"' alt='"+p.name+"' loading='lazy'>"
      + "</div>"
      + "<div class='card-body'>"
      +   "<h3 data-qv='"+p.id+"'>"+p.name+"</h3>"
      +   "<ul class='card-specs'>"+p.chips.map(function(c){return "<li>"+c+"</li>";}).join("")+"</ul>"
      +   "<span class='stock"+s.cls+"'><i></i>"+s.label+"</span>"
      +   "<div class='price-row'><span class='price'>"+fmt(p.price)+" <small>ج.م</small></span>"
      +   (p.was ? "<span class='was'>"+fmt(p.was)+" ج.م</span>" : "")+"</div>"
      +   "<div class='card-actions'>"
      +     "<button class='btn btn-gold' data-add='"+p.id+"'"+(p.stock==="out"?" disabled":"")+">"+(p.stock==="out"?"غير متوفر حاليًا":"أضف للسلة")+"</button>"
      +     "<button class='btn btn-ghost' data-qv='"+p.id+"'>التفاصيل</button>"
      +   "</div>"
      + "</div></article>";
  }).join("");
}
document.getElementById("filters").addEventListener("click", function(e){
  var b = e.target.closest("[data-cat]"); if(!b) return;
  activeCat = b.getAttribute("data-cat"); renderFilters(); renderProducts();
});
document.getElementById("footCats").addEventListener("click", function(e){
  var a = e.target.closest("[data-foot-cat]"); if(!a) return;
  activeCat = a.getAttribute("data-foot-cat"); renderFilters(); renderProducts();
});
document.getElementById("searchInput").addEventListener("input", function(e){
  searchQ = e.target.value.trim(); renderProducts();
});

/* ---------- packages ---------- */
function renderPackages(){
  var check = "<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='m4.5 12.5 5 5 10-11'/></svg>";
  document.getElementById("pkgGrid").innerHTML = PACKAGES.map(function(p){
    return "<article class='pkg"+(p.hot?" hot":"")+" reveal'>"
      + (p.hot ? "<span class='hot-tag'>الأكثر طلبًا</span>" : "")
      + "<span class='cams'>"+p.cams+"</span>"
      + "<h3>"+p.name+"</h3><p class='for'>"+p.forText+"</p>"
      + "<ul>"+p.items.map(function(it){return "<li>"+check+"<span>"+it+"</span></li>";}).join("")+"</ul>"
      + "<div class='price-row'><span class='price'>"+fmt(p.price)+" <small>ج.م</small></span>"
      + "<span class='was'>"+fmt(p.was)+" ج.م</span></div>"
      + "<button class='btn "+(p.hot?"btn-gold":"btn-ghost")+"' data-add='"+p.id+"'>اطلب الباقة — الدفع عند الاستلام</button>"
      + "<p class='note'>السعر شامل التركيب داخل نطاق التغطية، والمعاينة بتأكّد التفاصيل قبل التنفيذ.</p>"
      + "</article>";
  }).join("");
}

/* ---------- FAQ ---------- */
function renderFaq(){
  document.getElementById("faqList").innerHTML = FAQS.map(function(f,i){
    return "<div class='faq-item'><button type='button' data-faq='"+i+"' aria-expanded='false'>"+f[0]
      + "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg></button>"
      + "<div class='faq-a'><p>"+f[1]+"</p></div></div>";
  }).join("");
}
document.getElementById("faqList").addEventListener("click", function(e){
  var b = e.target.closest("[data-faq]"); if(!b) return;
  var item = b.parentElement, ans = item.querySelector(".faq-a"), open = item.classList.contains("open");
  document.querySelectorAll(".faq-item.open").forEach(function(it){
    it.classList.remove("open"); it.querySelector(".faq-a").style.maxHeight = "0";
    it.querySelector("button").setAttribute("aria-expanded","false");
  });
  if(!open){
    item.classList.add("open"); ans.style.maxHeight = ans.scrollHeight + "px";
    b.setAttribute("aria-expanded","true");
  }
});

/* ---------- cart ---------- */
var cart = {}; // id -> qty
var drawerView = "cart"; // cart | checkout
var FREE_SHIP = 20000;
var GOVS = [
  {id:"fayoum", label:"الفيوم وبني سويف", ship:100},
  {id:"cairo", label:"القاهرة والجيزة والقليوبية", ship:150},
  {id:"delta", label:"محافظات الدلتا والإسكندرية", ship:200},
  {id:"upper", label:"الصعيد والبحر الأحمر", ship:250},
  {id:"other", label:"محافظة أخرى", ship:250}
];
var selectedGov = "fayoum";

function cartEntries(){
  return Object.keys(cart).map(function(id){ return {item:findItem(id), qty:cart[id]}; })
    .filter(function(e){ return e.item && e.qty>0; });
}
function cartCount(){ return cartEntries().reduce(function(s,e){return s+e.qty;},0); }
function cartSubtotal(){ return cartEntries().reduce(function(s,e){return s+e.item.price*e.qty;},0); }
function shippingCost(){
  var sub = cartSubtotal(); if(!sub) return 0;
  if(sub >= FREE_SHIP) return 0;
  for(var i=0;i<GOVS.length;i++) if(GOVS[i].id===selectedGov) return GOVS[i].ship;
  return 250;
}
var toastTimer = null;
function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2600);
}
function addToCart(id, qty){
  qty = qty || 1;
  cart[id] = (cart[id]||0) + qty;
  updateCartBadge(); renderDrawer();
  var item = findItem(id);
  toast("تمت إضافة «"+item.name+"» للسلة ✓");
}
function updateCartBadge(){
  var n = cartCount(), badge = document.getElementById("cartCount");
  badge.textContent = n; badge.hidden = n===0;
}

var drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
function openDrawer(view){
  drawerView = view || "cart";
  renderDrawer();
  drawer.classList.add("open"); scrim.classList.add("show");
  drawer.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeDrawer(){
  drawer.classList.remove("open"); scrim.classList.remove("show");
  drawer.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
document.getElementById("cartBtn").addEventListener("click", function(){ openDrawer("cart"); });
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
scrim.addEventListener("click", function(){ closeDrawer(); closeModal(); });

function totalsHtml(){
  var sub = cartSubtotal(), ship = shippingCost();
  var gov = GOVS.filter(function(g){return g.id===selectedGov;})[0];
  return "<dl class='totals'>"
    + "<div><dt>المجموع الفرعي</dt><dd>"+money(sub)+"</dd></div>"
    + "<div><dt>الشحن ("+gov.label+")</dt><dd>"+(ship===0?"مجاني":money(ship))+"</dd></div>"
    + "<div class='grand'><dt>الإجمالي عند الاستلام</dt><dd>"+money(sub+ship)+"</dd></div></dl>"
    + (sub>0 && sub<FREE_SHIP ? "<p class='free-ship'>ضيف منتجات بـ "+money(FREE_SHIP-sub)+" كمان والشحن يبقى مجاني</p>" : "")
    + (sub>=FREE_SHIP ? "<p class='free-ship'>✓ الشحن مجاني لطلبك</p>" : "");
}

function renderDrawer(){
  var body = document.getElementById("drawerBody"), foot = document.getElementById("drawerFoot");
  var entries = cartEntries();
  document.getElementById("drawerTitle").textContent = drawerView==="checkout" ? "إتمام الطلب" : "سلة التسوق";
  document.getElementById("drawerCount").textContent = entries.length ? "("+cartCount()+" قطعة)" : "";

  if(!entries.length){
    body.innerHTML = "<div class='cart-empty'>"
      + "<svg width='54' height='54' viewBox='0 0 24 24' fill='none' stroke='#6d82a0' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round' style='margin-inline:auto'><circle cx='9' cy='20' r='1.6'/><circle cx='17' cy='20' r='1.6'/><path d='M3 3h2l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6'/></svg>"
      + "<b>سلتك فاضية لسه</b><p>اختار كاميرا أو باقة جاهزة وابدأ تأمين مكانك.</p></div>";
    foot.innerHTML = "<button class='btn btn-gold' id='emptyBrowse'>تصفّح المنتجات</button>";
    document.getElementById("emptyBrowse").addEventListener("click", function(){
      closeDrawer(); document.getElementById("products").scrollIntoView({behavior:"smooth"});
    });
    return;
  }

  if(drawerView === "cart"){
    body.innerHTML = entries.map(function(e){
      return "<div class='cart-item'><img src='"+e.item.img+"' alt='"+e.item.name+"'>"
        + "<div class='info'><h4>"+e.item.name+"</h4><span class='unit'>"+money(e.item.price)+" للقطعة</span><br>"
        + "<span class='qty'><button type='button' data-dec='"+e.item.id+"' aria-label='تقليل الكمية'>−</button>"
        + "<b>"+e.qty+"</b>"
        + "<button type='button' data-inc='"+e.item.id+"' aria-label='زيادة الكمية'>+</button></span></div>"
        + "<div class='side'><span class='line-total'>"+money(e.item.price*e.qty)+"</span>"
        + "<button class='remove' data-remove='"+e.item.id+"'>حذف</button></div></div>";
    }).join("")
    + "<div class='co-field' style='margin-top:20px'><label for='govSelect'>محافظة التوصيل / التركيب</label>"
    + "<select id='govSelect'>"+GOVS.map(function(g){
        return "<option value='"+g.id+"'"+(g.id===selectedGov?" selected":"")+">"+g.label+" — شحن "+g.ship+" ج.م</option>";
      }).join("")+"</select></div>";
    foot.innerHTML = totalsHtml()
      + "<button class='btn btn-gold' id='toCheckout'>إتمام الطلب — الدفع عند الاستلام</button>"
      + "<button class='back' id='keepShopping'>أو كمّل تسوّق</button>";
    document.getElementById("govSelect").addEventListener("change", function(e){
      selectedGov = e.target.value; renderDrawer();
    });
    document.getElementById("toCheckout").addEventListener("click", function(){ drawerView="checkout"; renderDrawer(); document.getElementById("drawerBody").scrollTop=0; });
    document.getElementById("keepShopping").addEventListener("click", closeDrawer);
  } else {
    body.innerHTML =
      "<div class='cod-note'><svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' style='flex-shrink:0;margin-top:2px'><rect x='2.5' y='6' width='19' height='12' rx='2.5'/><circle cx='12' cy='12' r='2.8'/></svg>"
      + "<span><b>الدفع عند الاستلام.</b> املأ بياناتك وهنبعت الطلب واتساب، وهنأكّد معاك الموعد قبل التنفيذ.</span></div>"
      + "<form id='coForm' novalidate>"
      + "<div class='co-field' id='f-name'><label for='coName'>الاسم بالكامل *</label><input id='coName' type='text' autocomplete='name' placeholder='مثال: محمد أحمد'><p class='err'>من فضلك اكتب الاسم</p></div>"
      + "<div class='co-field' id='f-phone'><label for='coPhone'>رقم الموبايل (واتساب) *</label><input id='coPhone' type='tel' inputmode='numeric' autocomplete='tel' placeholder='01xxxxxxxxx' dir='ltr' style='text-align:right'><p class='err'>اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01</p></div>"
      + "<div class='co-field'><label for='coGov'>المحافظة *</label><select id='coGov'>"
      + GOVS.map(function(g){ return "<option value='"+g.id+"'"+(g.id===selectedGov?" selected":"")+">"+g.label+"</option>"; }).join("")
      + "</select></div>"
      + "<div class='co-field' id='f-address'><label for='coAddress'>العنوان بالتفصيل *</label><input id='coAddress' type='text' autocomplete='street-address' placeholder='المدينة / الحي / الشارع / علامة مميزة'><p class='err'>من فضلك اكتب العنوان</p></div>"
      + "<div class='co-field'><label for='coNotes'>ملاحظات (اختياري)</label><textarea id='coNotes' rows='2' placeholder='نوع المكان، موعد مناسب للمعاينة أو التركيب…'></textarea></div>"
      + "</form>"
      + "<h4 style='font-family:Cairo;font-weight:900;margin:6px 0 4px'>ملخص الطلب</h4>"
      + entries.map(function(e){
          return "<div style='display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dashed rgba(148,178,219,.16);font-size:.93rem'><span>"+e.item.name+" × "+e.qty+"</span><b>"+money(e.item.price*e.qty)+"</b></div>";
        }).join("");
    foot.innerHTML = totalsHtml()
      + "<button class='btn btn-wa' id='sendOrder'>تأكيد الطلب وإرساله واتساب</button>"
      + "<button class='back' id='backToCart'>رجوع للسلة</button>";
    document.getElementById("coGov").addEventListener("change", function(e){
      selectedGov = e.target.value;
      var keep = {name:document.getElementById("coName").value, phone:document.getElementById("coPhone").value,
                  address:document.getElementById("coAddress").value, notes:document.getElementById("coNotes").value};
      renderDrawer();
      document.getElementById("coName").value = keep.name;
      document.getElementById("coPhone").value = keep.phone;
      document.getElementById("coAddress").value = keep.address;
      document.getElementById("coNotes").value = keep.notes;
    });
    document.getElementById("backToCart").addEventListener("click", function(){ drawerView="cart"; renderDrawer(); });
    document.getElementById("sendOrder").addEventListener("click", submitOrder);
  }
}

function submitOrder(){
  var name = document.getElementById("coName").value.trim();
  var phone = document.getElementById("coPhone").value.replace(/[\s-]/g,"");
  var address = document.getElementById("coAddress").value.trim();
  var notes = document.getElementById("coNotes").value.trim();
  var gov = GOVS.filter(function(g){return g.id===selectedGov;})[0];
  var ok = true;
  [["f-name", name.length>=2], ["f-phone", /^01[0125]\d{8}$/.test(phone)], ["f-address", address.length>=5]]
    .forEach(function(pair){
      document.getElementById(pair[0]).classList.toggle("invalid", !pair[1]);
      if(!pair[1]) ok = false;
    });
  if(!ok){ toast("راجع البيانات المظللة بالأحمر"); return; }
  var sub = cartSubtotal(), ship = shippingCost();
  var lines = ["طلب جديد من متجر BASIRA — بصيرة", "——————————"];
  cartEntries().forEach(function(e, i){
    lines.push((i+1)+") "+e.item.name+" × "+e.qty+" = "+money(e.item.price*e.qty));
  });
  lines.push("——————————");
  lines.push("المجموع الفرعي: "+money(sub));
  lines.push("الشحن ("+gov.label+"): "+(ship===0?"مجاني":money(ship)));
  lines.push("الإجمالي عند الاستلام: "+money(sub+ship));
  lines.push("——————————");
  lines.push("الاسم: "+name);
  lines.push("الموبايل: "+phone);
  lines.push("المحافظة: "+gov.label);
  lines.push("العنوان: "+address);
  if(notes) lines.push("ملاحظات: "+notes);
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")), "_blank");
  toast("تم تجهيز طلبك — أكّد الإرسال في واتساب ✓");
}

document.getElementById("drawerBody").addEventListener("click", function(e){
  var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if(inc){ cart[inc.getAttribute("data-inc")]++; }
  else if(dec){ var id = dec.getAttribute("data-dec"); cart[id]--; if(cart[id]<=0) delete cart[id]; }
  else if(rem){ delete cart[rem.getAttribute("data-remove")]; }
  else return;
  updateCartBadge(); renderDrawer();
});

/* add-to-cart + quick view triggers (delegated) */
document.addEventListener("click", function(e){
  var add = e.target.closest("[data-add]");
  if(add && !add.disabled){ addToCart(add.getAttribute("data-add")); return; }
  var qv = e.target.closest("[data-qv]");
  if(qv){ openQuickView(qv.getAttribute("data-qv")); }
});
document.addEventListener("keydown", function(e){
  if(e.key === "Escape"){ closeDrawer(); closeModal(); }
  if(e.key === "Enter" && e.target.matches && e.target.matches("[data-qv]")) openQuickView(e.target.getAttribute("data-qv"));
});

/* ---------- quick view ---------- */
var modal = document.getElementById("modal"), qvQty = 1, qvId = null;
function openQuickView(id){
  var p = findItem(id); if(!p) return;
  qvId = id; qvQty = 1;
  var s = p.stock ? stockMeta[p.stock] : null, d = discount(p);
  document.getElementById("modalBody").innerHTML =
    "<div class='qv'><div class='qv-img'><img src='"+p.img+"' alt='"+p.name+"'></div>"
    + "<div class='qv-body'>"
    + "<span class='cat'>"+(p.cat?catLabel(p.cat):"باقة جاهزة شاملة التركيب")+"</span>"
    + "<h3>"+p.name+"</h3>"
    + "<p class='desc'>"+(p.desc||p.forText)+"</p>"
    + (p.specs ? "<table class='spec-table'>"+p.specs.map(function(r){return "<tr><th>"+r[0]+"</th><td>"+r[1]+"</td></tr>";}).join("")+"</table>" : "")
    + (p.items ? "<table class='spec-table'>"+p.items.map(function(it){return "<tr><td colspan='2'>✓ "+it+"</td></tr>";}).join("")+"</table>" : "")
    + (s ? "<span class='stock"+s.cls+"' style='margin-bottom:14px'><i></i>"+s.label+"</span>" : "")
    + "<div class='price-row' style='margin-bottom:18px'><span class='price' style='font-size:1.8rem'>"+fmt(p.price)+" <small>ج.م</small></span>"
    + (p.was ? "<span class='was'>"+fmt(p.was)+" ج.م</span>" : "")
    + (d ? "<span class='badge' style='position:static'>خصم "+d+"%</span>" : "")+"</div>"
    + "<div class='qv-buy'><span class='qty'><button type='button' id='qvDec' aria-label='تقليل الكمية'>−</button><b id='qvQtyOut'>1</b><button type='button' id='qvInc' aria-label='زيادة الكمية'>+</button></span>"
    + "<button class='btn btn-gold' id='qvAdd'"+(p.stock==="out"?" disabled":"")+">"+(p.stock==="out"?"غير متوفر حاليًا":"أضف للسلة")+"</button></div>"
    + "</div></div>";
  modal.classList.add("show"); scrim.classList.add("show");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  document.getElementById("qvInc").addEventListener("click", function(){ qvQty = Math.min(qvQty+1, 99); document.getElementById("qvQtyOut").textContent = qvQty; });
  document.getElementById("qvDec").addEventListener("click", function(){ qvQty = Math.max(qvQty-1, 1); document.getElementById("qvQtyOut").textContent = qvQty; });
  var addBtn = document.getElementById("qvAdd");
  if(addBtn && !addBtn.disabled) addBtn.addEventListener("click", function(){
    addToCart(qvId, qvQty); closeModal(); openDrawer("cart");
  });
}
function closeModal(){
  modal.classList.remove("show"); modal.setAttribute("aria-hidden","true");
  if(!drawer.classList.contains("open")){ scrim.classList.remove("show"); document.body.style.overflow = ""; }
}
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", function(e){ if(e.target === modal) closeModal(); });

/* ---------- calculator ---------- */
var PLACES = [
 {id:"shop", label:"محل", coverage:30, min:2, outdoorRatio:.25,
  icon:"<path d='M4 7 5.5 3h13L20 7M4 7v13h16V7M4 7h16M9.5 20v-6h5v6'/>"},
 {id:"office", label:"شركة / مكتب", coverage:45, min:4, outdoorRatio:.2,
  icon:"<path d='M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4'/>"},
 {id:"warehouse", label:"مخزن", coverage:80, min:6, outdoorRatio:.3,
  icon:"<path d='M3 21V9l9-5 9 5v12M3 21h18M8 21v-8h8v8M8 17h8'/>"},
 {id:"villa", label:"فيلا / منزل", coverage:60, min:4, outdoorRatio:.45,
  icon:"<path d='m3 11 9-7 9 7M5.5 9.5V21h13V9.5M10 21v-6h4v6'/>"},
 {id:"clinic", label:"صيدلية / عيادة", coverage:25, min:3, outdoorRatio:.25,
  icon:"<path d='M12 4v16M4 12h16'/>"}
];
var calc = {place:"shop", area:120, entrances:1, quality:"std"};

function renderPlaceOpts(){
  document.getElementById("placeOpts").innerHTML = PLACES.map(function(p){
    return "<button type='button' class='place-opt"+(p.id===calc.place?" active":"")+"' data-place='"+p.id+"'>"
      + "<svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'>"+p.icon+"</svg>"
      + p.label+"</button>";
  }).join("");
}
function calcResult(){
  var place = PLACES.filter(function(p){return p.id===calc.place;})[0];
  var cams = Math.max(place.min, Math.ceil(calc.area / place.coverage) + (calc.entrances - 1));
  cams = Math.min(cams, 64);
  var outdoor = Math.max(1, Math.round(cams * place.outdoorRatio));
  var indoor = cams - outdoor;
  var pro = calc.quality === "pro";
  var indoorPrice = pro ? 2450 : 1850, outdoorPrice = pro ? 3650 : 2450;
  var camsCost = indoor*indoorPrice + outdoor*outdoorPrice;
  var nvr = cams<=4 ? {label:"جهاز تسجيل 8 قنوات + هارد 2TB", price:4200, days:"حوالي 14 يوم"}
          : cams<=8 ? {label:"جهاز تسجيل 16 قناة + هارد 4TB", price:6800, days:"حوالي 21 يوم"}
          : cams<=16 ? {label:"جهاز تسجيل 16 قناة + هارد 8TB", price:9800, days:"حوالي 30 يوم"}
          : cams<=32 ? {label:"جهاز تسجيل 32 قناة + هارد 16TB", price:17500, days:"حوالي 30 يوم"}
          : {label:"نظام تسجيل مركزي 64 قناة", price:32900, days:"حوالي 30 يوم"};
  var install = cams * 450, cables = cams * 300;
  var total = Math.round((camsCost + nvr.price + install + cables) / 100) * 100;
  return {place:place, cams:cams, indoor:indoor, outdoor:outdoor, pro:pro,
          camsCost:camsCost, nvr:nvr, install:install, cables:cables, total:total};
}
function renderCalc(){
  var r = calcResult();
  document.getElementById("areaOut").textContent = fmt(calc.area) + " متر²";
  document.getElementById("calcCams").textContent = r.cams;
  document.getElementById("calcSplit").textContent = r.indoor+" داخلية + "+r.outdoor+" خارجية"+(r.pro?" · دقة 8MP/4K":" · دقة 5MP");
  document.getElementById("calcCode").textContent = "SYS-" + r.place.id.toUpperCase() + "-" + r.cams + "CAM";
  document.getElementById("calcRows").innerHTML =
      "<div><dt>الكاميرات ("+r.cams+")</dt><dd>"+money(r.camsCost)+"</dd></div>"
    + "<div><dt>"+r.nvr.label+"</dt><dd>"+money(r.nvr.price)+"</dd></div>"
    + "<div><dt>كابلات وملحقات</dt><dd>"+money(r.cables)+"</dd></div>"
    + "<div><dt>تركيب وتشغيل على الموبايل</dt><dd>"+money(r.install)+"</dd></div>"
    + "<div><dt>مدة حفظ التسجيلات</dt><dd>"+r.nvr.days+"</dd></div>";
  document.getElementById("calcTotal").textContent = money(r.total);
}
document.getElementById("placeOpts").addEventListener("click", function(e){
  var b = e.target.closest("[data-place]"); if(!b) return;
  calc.place = b.getAttribute("data-place"); renderPlaceOpts(); renderCalc();
});
document.getElementById("areaRange").addEventListener("input", function(e){
  calc.area = parseInt(e.target.value, 10); renderCalc();
});
function segWire(id, key, parse){
  document.getElementById(id).addEventListener("click", function(e){
    var b = e.target.closest("button[data-v]"); if(!b) return;
    this.querySelectorAll("button").forEach(function(x){ x.classList.remove("active"); });
    b.classList.add("active");
    calc[key] = parse(b.getAttribute("data-v"));
    renderCalc();
  });
}
segWire("entranceSeg", "entrances", function(v){ return parseInt(v,10); });
segWire("qualitySeg", "quality", function(v){ return v; });
document.getElementById("calcWa").addEventListener("click", function(){
  var r = calcResult();
  var lines = [
    "أهلًا بصيرة، استخدمت حاسبة الكاميرات في المتجر وعايز معاينة:",
    "نوع المكان: " + r.place.label,
    "المساحة: " + fmt(calc.area) + " متر²",
    "عدد المداخل: " + calc.entrances,
    "الكاميرات المقترحة: " + r.cams + " (" + r.indoor + " داخلية + " + r.outdoor + " خارجية)",
    "الدقة: " + (r.pro ? "8MP / 4K" : "5MP"),
    "التكلفة التقديرية شاملة التركيب: " + money(r.total)
  ];
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")), "_blank");
});

/* ---------- reveal on scroll ---------- */
function wireReveal(){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold:.12});
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el){ io.observe(el); });
}

/* ---------- init ---------- */
renderFilters();
renderProducts();
renderPackages();
renderFaq();
renderPlaceOpts();
renderCalc();
renderDrawer();
updateCartBadge();
wireReveal();
