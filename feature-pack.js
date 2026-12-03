/* KisanBandhu AI feature pack v1.
   Adds dynamic language coverage, crop/pest search, exact-crop photo lookup,
   and source links for verified university advisories. */
(function(){
"use strict";
window.KB_FEATURE_PACK_VERSION="1.0.0";
const ur={
"Season / growing context:":"موسم اور کاشت کا ماحول:","Practical cultivation:":"عملی کاشتکاری:","Fertilizer & nutrition":"کھاد اور غذائیت","Common diseases to watch":"عام بیماریاں جن پر نظر رکھیں","Common pests to monitor":"عام کیڑے جن کی نگرانی کریں","Seasonal work plan":"موسمی کام کا منصوبہ","General guidance only. Confirm exact fertilizer doses, spacing, sowing dates and plant-protection actions with the current local package of practices and district advisory.":"یہ عمومی رہنمائی ہے۔ کھاد کی درست مقدار، فاصلہ، بوائی کی تاریخ اور پودوں کے تحفظ کے طریقے موجودہ مقامی سفارشات اور ضلعی ہدایات سے تصدیق کریں۔",
"Fruit guide":"پھل کی رہنمائی","Vegetable guide":"سبزی کی رہنمائی","Fruit":"پھل","Vegetable":"سبزی","Type:":"قسم:","Stage:":"مرحلہ:","Source date:":"ماخذ کی تاریخ:","Archived official reference. Not a live spray alert; do not spray by calendar alone.":"محفوظ شدہ سرکاری حوالہ؛ یہ تازہ اسپرے الرٹ نہیں۔ صرف کیلنڈر کے مطابق اسپرے نہ کریں۔",
"Feels like:":"محسوس ہونے والا درجہ حرارت:","Humidity:":"نمی:","Wind:":"ہوا:","Precipitation now:":"اس وقت بارش:","Rain:":"بارش:","7-day forecast":"سات دن کی پیش گوئی","Conditions":"حالات","Min / Max":"کم سے کم / زیادہ سے زیادہ","Rain chance":"بارش کا امکان",
"Apple":"سیب","Pear":"ناشپاتی","Peach":"آڑو","Plum":"آلوچہ","Cherry":"چیری","Apricot":"خوبانی","Walnut":"اخروٹ","Almond":"بادام","Grape":"انگور","Strawberry":"اسٹرابیری","Potato":"آلو","Tomato":"ٹماٹر","Onion":"پیاز","Garlic":"لہسن","Cabbage":"بند گوبھی","Cauliflower":"پھول گوبھی","Broccoli":"بروکلی","Peas":"مٹر","French bean":"فرنچ بین","Carrot":"گاجر","Cucumber":"کھیرا","Brinjal":"بینگن","Capsicum":"شملہ مرچ","Chilli":"مرچ","Quince":"بہی","Mulberry":"شہتوت","Fig":"انجیر","Persimmon":"جاپانی پھل","Blueberry":"بلیو بیری","Raspberry":"رسبری","Blackberry":"بلیک بیری","Currant":"کرنٹ","Gooseberry":"آملہ نما بیری","Litchi":"لیچی","Olive":"زیتون","Dragon fruit":"ڈریگن فروٹ","Amla":"آملہ","Ber":"بیری","Custard apple":"شریفہ","Lemon":"لیموں","Orange":"سنگترہ","Kinnow":"کینو","Sweet corn":"مکئی","Maize":"مکئی","Beetroot":"چقندر","Celery":"سیلری","Kale":"کیل","Kohlrabi":"گانٹھ گوبھی","Knol-khol":"گانٹھ گوبھی","Mustard greens":"سرسوں کا ساگ","Fenugreek":"میتھی","Coriander":"دھنیا","Mint":"پودینہ","Parsley":"اجمود","Leek":"لیک","Spring onion":"ہرا پیاز","Sweet pepper":"میٹھی مرچ","Zucchini":"زچینی","Bottle squash":"لوکی","Ridge gourd":"توری","Sponge gourd":"گھیا توری","Snake gourd":"چچنڈا","Watermelon":"تربوز","Muskmelon":"خربوزہ","Sweet potato":"شکر قندی","Taro":"اروی","Yam":"رتالو","Lentil":"مسور","Chickpea":"چنا","Broad bean":"باقلا","Amaranth":"چولائی","Swiss chard":"سوئس چارڈ","Asparagus":"اسپراگس","Mushroom":"کھمبی","Alternaria leaf blight":"الٹرنیریا پتوں کی بیماری","Black rot / bacterial leaf disease":"بلیک روٹ / بیکٹیریائی بیماری","Foliar leaf spots / foliar diseases":"پتوں کی پھپھوندی / دھبوں کی بیماریاں","Seed-borne diseases":"بیج سے پھیلنے والی بیماریاں","Seed treatment":"بیج کا علاج","Seed or planting-material treatment":"بیج یا پودے لگانے کے مواد کا علاج","Seed hygiene":"بیج کی صفائی","Food safety / PHI":"خوراک کی حفاظت / قبل از برداشت وقفہ","All vegetables":"تمام سبزیاں","Cabbage and cauliflower":"بند گوبھی اور پھول گوبھی","Leafy vegetables (kale, knol-khol, spinach)":"ساگ والی سبزیاں (کیل، گانٹھ گوبھی، پالک)","Root vegetables (carrot, radish, turnip)":"جڑ والی سبزیاں (گاجر، مولی، شلجم)","Onion and garlic":"پیاز اور لہسن","Tomato, chilli, capsicum and brinjal (seed crops)":"ٹماٹر، مرچ، شملہ مرچ اور بینگن (بیج کی فصلیں)","At first symptoms; remove affected leaves":"ابتدائی علامات پر متاثرہ پتے ہٹائیں","At initial symptoms; increase monitoring in humid weather":"ابتدائی علامات پر، مرطوب موسم میں نگرانی بڑھائیں","Before sowing; seed treatment only":"بوائی سے پہلے؛ صرف بیج کا علاج","Before harvest and after any pesticide application":"کٹائی سے پہلے اور دوا کے استعمال کے بعد"
};
const ks={
"Season / growing context:":"موسم تہٕ کاشتُک ماحول:","Practical cultivation:":"عملی کاشت:","Fertilizer & nutrition":"کھاد تہٕ غذا","Common diseases to watch":"عام بیمارۍ یمَن پٮ۪ٹھ نظر تھاوِو","Common pests to monitor":"عام کیڑٕ یمَن ہنز نگرانی کرِو","Seasonal work plan":"موسمی کامُک منصوبہ","General guidance only. Confirm exact fertilizer doses, spacing, sowing dates and plant-protection actions with the current local package of practices and district advisory.":"یہ عام رہنمائی چھِ۔ کھاد ہنز صحیح مقدار، فاصلہ، بوٲی ہنز تاریخ تہٕ پودن ہنز حفاظت موجودہ مقامی سفارشات تہٕ ضلع ہدایات سٟتۍ تصدیق کریو۔",
"Fruit guide":"پھل ہنز رہنمائی","Vegetable guide":"ترکاری ہنز رہنمائی","Fruit":"پھل","Vegetable":"ترکاری","Type:":"قسم:","Stage:":"مرحلہ:","Source date:":"ماخذ تاریخ:","Feels like:":"محسوس گژھن وول درجہ حرارت:","Humidity:":"نمی:","Wind:":"ہوا:","Precipitation now:":"آجُک بارش:","Rain:":"بارش:","7-day forecast":"ساتھ دۄہن ہنز پیش گوئی","Conditions":"حالات","Min / Max":"کم / زیادٕ","Rain chance":"بارش امکان",
"Apple":"سیب","Pear":"ناشپاتی","Peach":"آڑو","Plum":"آلوچہ","Cherry":"چیری","Apricot":"زرد آلو","Walnut":"اخروٹ","Almond":"بادام","Grape":"انگور","Strawberry":"اسٹرابیری","Potato":"آلو","Tomato":"ٹماٹر","Onion":"پیاز","Garlic":"لہسن","Cabbage":"بند گوبھی","Cauliflower":"پھول گوبھی","Broccoli":"بروکلی","Peas":"مٹر","French bean":"فرنچ بین","Carrot":"گاجر","Cucumber":"کھیرا","Brinjal":"وانگن","Capsicum":"شملہ مرچ","Chilli":"مرچ","Quince":"بہی","Mulberry":"توت","Fig":"انجیر","Persimmon":"جاپانی پھل","Blueberry":"بلیو بیری","Raspberry":"رسبری","Blackberry":"بلیک بیری","Litchi":"لیچی","Olive":"زیتون","Dragon fruit":"ڈریگن فروٹ","Amla":"آملہ","Ber":"بیر","Custard apple":"شریفہ","Lemon":"لیموں","Orange":"مالٹا","Kinnow":"کینو","Sweet corn":"مکئی","Maize":"مکئی","Beetroot":"چقندر","Celery":"سیلری","Kale":"کیل","Kohlrabi":"گانٹھ گوبھی","Knol-khol":"گانٹھ گوبھی","Mustard greens":"سرسوں ساگ","Fenugreek":"میتھ","Coriander":"دھنیا","Mint":"پودینہ","Parsley":"اجمود","Leek":"لیک","Spring onion":"ہرا پیاز","Zucchini":"زچینی","Bottle squash":"لوکی","Ridge gourd":"توری","Sponge gourd":"گھیا توری","Snake gourd":"چچنڈا","Watermelon":"تربوز","Muskmelon":"خربوزہ","Sweet potato":"شکر قندی","Taro":"اروی","Yam":"رتالو","Lentil":"مسور","Chickpea":"چنا","Broad bean":"باقلا","Amaranth":"چولائی","Swiss chard":"سوئس چارڈ","Asparagus":"اسپراگس","Mushroom":"مشروم","Alternaria leaf blight":"الٹرنیریا پتوں بیماری","Black rot / bacterial leaf disease":"بلیک روٹ / بیکٹیریا بیماری","Foliar leaf spots / foliar diseases":"پتہٕ داغ تہٕ پھپھوندی بیمارۍ","Seed-borne diseases":"بیجس پیٹھ پھیلَن واجن بیمارۍ","Seed treatment":"بیج علاج","Seed or planting-material treatment":"بیج یا پودے لگان موادُک علاج","Seed hygiene":"بیج صفٲی","Food safety / PHI":"خوراک حفاظت / کٹائی برونہہ وقفہ","All vegetables":"تمام ترکارۍ","Cabbage and cauliflower":"بند گوبھی تہٕ پھول گوبھی","Leafy vegetables (kale, knol-khol, spinach)":"ساگ ترکارۍ (کیل، گانٹھ گوبھی، پالک)","Root vegetables (carrot, radish, turnip)":"جڑ ترکارۍ (گاجر، مولی، شلجم)","Onion and garlic":"پیاز تہٕ لہسن","Tomato, chilli, capsicum and brinjal (seed crops)":"ٹماٹر، مرچ، شملہ مرچ تہٕ وانگن (بیج فصل)","At first symptoms; remove affected leaves":"ابتدٲی علامتن پٮ۪ٹھ متاثر پتے ہٹٲوِو","At initial symptoms; increase monitoring in humid weather":"ابتدٲی علامتن پٮ۪ٹھ، نم موسمَس منز نگرانی زیادٕ کریو","Before sowing; seed treatment only":"بوٲی برونہہ؛ صرف بیج علاج","Before harvest and after any pesticide application":"کٹائی برونہہ تہٕ دوا استعمال کرنہٕ پتہٕ"
};
try{Object.assign(UI_TRANSLATIONS.ur,ur);Object.assign(UI_TRANSLATIONS.ks,ks);}catch(e){}
function activeLang(){return document.getElementById("language")?.value||"en";}
function refreshDynamicLanguage(){const v=activeLang();if(v!=="en"&&typeof window.setLanguage==="function")window.setLanguage(v);}
if(typeof window.setLanguage==="function"){
 const base=window.setLanguage;
 window.setLanguage=function(v){base(v);};
}
if(typeof window.showCropDetail==="function"){
 const base=window.showCropDetail;
 window.showCropDetail=function(i){base(i);refreshDynamicLanguage();};
}
if(typeof window.renderSprayGuide==="function"){
 const base=window.renderSprayGuide;
 window.renderSprayGuide=function(){base();refreshDynamicLanguage();addOfficialLinks();};
}
if(typeof window.loadWeather==="function"){
 const base=window.loadWeather;
 window.loadWeather=async function(){await base();refreshDynamicLanguage();};
}
function addOfficialLinks(){
 const host=document.getElementById("sprayResults");if(!host||host.querySelector(".kb-official-sources"))return;
 const box=document.createElement("aside");box.className="kb-official-sources spray-record";
 box.innerHTML='<h3>Official SKUAST-K references</h3><p>Use dated recommendations only for the crop and growth stage stated in the advisory. Check current registration, label dose, pre-harvest interval and district instructions before spraying.</p><p><a href="https://skuastkashmir.ac.in/" target="_blank" rel="noopener">SKUAST-K latest advisories</a> · <a href="https://skuastkashmir.ac.in/frmPDF.aspx?FN=GKMS_English_Kashmir-6-11-2026-Sf+061120260155.pdf#page=4" target="_blank" rel="noopener">Vegetable advisory, 6 Nov 2026</a> · <a href="https://skuastkashmir.ac.in/frmPDF.aspx?FN=Adhoc+Advisory+Apple+Leaf.pdf" target="_blank" rel="noopener">Apple leaf blotch miner 2026 advisory</a> · <a href="https://skuastkashmir.ac.in/frmPDF.aspx?FN=June01062026.pdf" target="_blank" rel="noopener">SKUAST-K June 2026 crop protection workshop</a></p>';
 host.appendChild(box);
}
async function replaceCropPhotos(){
 const imgs=[...document.querySelectorAll("#cropGrid img,#cropDetail img")];
 await Promise.all(imgs.map(async img=>{
  const name=(img.alt||"").trim();if(!name||img.dataset.kbWikiTried==="1")return;img.dataset.kbWikiTried="1";
  try{
   const res=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(name),{mode:"cors"});
   if(!res.ok)return;const data=await res.json();
   const title=(data.title||"").toLowerCase(),needle=name.toLowerCase();
   if(data.thumbnail?.source&&(title===needle||title.startsWith(needle+" ("))){img.src=data.thumbnail.source;}
  }catch(e){}
 }));
}
let photoTimer=0;
const observer=new MutationObserver(()=>{clearTimeout(photoTimer);photoTimer=setTimeout(replaceCropPhotos,180);});
if(document.body)observer.observe(document.body,{childList:true,subtree:true});
replaceCropPhotos();
const spraySearch=document.getElementById("spraySearch");
if(spraySearch){spraySearch.addEventListener("input",()=>setTimeout(addOfficialLinks,0));}
document.addEventListener("DOMContentLoaded",()=>{refreshDynamicLanguage();addOfficialLinks();replaceCropPhotos();});
window.KB_REFRESH_LANGUAGE=refreshDynamicLanguage;
})();

/* Dynamic-content translation fix: translate crop details, search results,
   weather cards and advisory content added after the initial page render. */
(function(){
 "use strict";
 const selector=document.getElementById("language");
 const originals=new WeakMap();
 const dictFor=()=>((selector&&selector.value==="ur")?UI_TRANSLATIONS.ur:(selector&&selector.value==="ks")?UI_TRANSLATIONS.ks:{});
 function translateNode(node){
  if(!node||node.nodeType!==Node.TEXT_NODE)return;
  if(!originals.has(node))originals.set(node,node.nodeValue);
  const original=originals.get(node);
  const dict=dictFor();
  const trimmed=original.trim();
  if(!trimmed)return;
  const translated=dict[trimmed];
  if(translated)node.nodeValue=original.replace(trimmed,translated);
 }
 function translateTree(root){
  if(!root)return;
  if(root.nodeType===Node.TEXT_NODE){translateNode(root);return;}
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())translateNode(walker.currentNode);
  if(root.querySelectorAll)root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el=>{
   ["placeholder","title","aria-label"].forEach(attr=>{
    const value=el.getAttribute(attr);
    if(!value)return;
    const key="data-kb-original-"+attr;
    if(!el.hasAttribute(key))el.setAttribute(key,value);
    const original=el.getAttribute(key),translated=dictFor()[original];
    if(translated)el.setAttribute(attr,translated);
   });
  });
 }
 function apply(){
  const dict=dictFor();
  document.querySelectorAll("body *").forEach(el=>{
   if(el.children.length===0&&el.childNodes.length===1&&el.firstChild.nodeType===Node.TEXT_NODE){
    const node=el.firstChild;
    if(!originals.has(node))originals.set(node,node.nodeValue);
    const raw=originals.get(node),key=raw.trim();
    node.nodeValue=dict[key]?raw.replace(key,dict[key]):raw;
   }
  });
  translateTree(document.body);
 }
 const base=window.setLanguage;
 if(typeof base==="function"){
  window.setLanguage=function(v){base(v);if(selector)selector.value=v;apply();};
 }
 if(selector)selector.addEventListener("change",()=>setTimeout(apply,0));
 const observer=new MutationObserver(records=>{
  for(const record of records){
   record.addedNodes.forEach(node=>translateTree(node));
   if(record.type==="characterData")translateNode(record.target);
  }
 });
 if(document.body)observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 apply();
 window.KB_TRANSLATION_REFRESH=apply;
})();
