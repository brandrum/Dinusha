var CONFIG={email:"hello@yourdomain.com",whatsapp:"94000000000",whatsappLabel:"+94 00 000 0000"};
var B="https://dinushachamikara.myportfolio.com/";
/* MEDIA: IMG["slug"]="data:image/jpeg;base64,..."; VID["slug"]="https://youtu.be/..."; REEL="data:..." */
var IMG={},VID={},REEL="";
var W=[
["film","Film, 2023","Apteral","films","#c2410c","#1e1b4b",1],
["film","Film, 2024","A Stranger’s Rhythm","a-strangers-rhythm-2024","#6d28d9","#be185d",1],
["film","Film, 2024","Agonal","agonal-2024","#0f766e","#0f172a",1],
["film","Film, 2026","Nubata Adarei","nubata-adarei-2026","#e11d48","#312e81",0],
["film","Short film","The White Lotus","the-white-lotus","#ca8a04","#14532d",0],
["film","Documentary","Myoshinji Temple, Japan","a-documentry-film-of-myoshinji-temple-japan","#b91c1c","#1e3a5f",0],
["film","Film","Beauty With a Purpose","copy-of-beauty-with-a-purpose-prathibha-liyanaarachchi","#be185d","#1f2937",0],
["music","Music video","Nubata Adarei, Ushain Nirodh","nubata-adarei-ushain-nirodh","#f43f5e","#4c1d95",0],
["music","Music video","Giridevi, RapZilla-LKM &amp; MasterD","giridevi-rapzilla-lkm-masterd","#65a30d","#111827",0],
["music","Music video","Ape Thaale, Azim Ousman and more","ape-thaale-azim-ousman-dkm-kelwiz-nst","#0891b2","#d97706",0],
["music","Music video","Jodu Dama, RapZilla-LKM x Anjali Rajkumar","jodu-dama-rapzilla-lkm-x-anjali-rajkumar","#a21caf","#292524",0],
["music","Music video","Heena Potha, Ramidu","heena-potha-ramidu","#d97706","#1e293b",0],
["music","Music video","Paaduwe, Madhuka Wijesinghe","paaduwe-madhuka-wijesinghe","#4338ca","#9a3412",0],
["music","Music video","Api Aye Hamuwela, Uvindu Ayshcharya","api-aye-hamuwela-uvindu-ayshcharya-ft-at-dilubeats","#059669","#1e1b4b",0],
["music","Music video","Sanda Kathawak, Lavan Abhishek","sanda-kathawak-lavan-abhishek","#dc2626","#18181b",0],
["music","Music video","Arumosum, Hera","arumosum-hera","#2563eb","#78350f",0],
["corp","Corporate","Tradin Organic","tradin-organic","#16a34a","#052e16",0],
["corp","Corporate","Dolcea Italia, Women’s Day","womens-day-dolcea-italia","#db2777","#3b0764",0],
["corp","Corporate","Dolcea Italia, Christmas Market","dolcea-italia-christmas-market","#b91c1c","#14532d",0],
["corp","Corporate","Maass Luxury","maass-luxury","#a16207","#1c1917",0],
["corp","Corporate","Associated Motorways","amw-associated-motorways","#0369a1","#111827",0],
["corp","Corporate","Goodfolks Promo","goodfolks-promo","#c2410c","#3f1d1d",0],
["corp","Corporate","SLIIT Convocation","sliit-convocation","#1d4ed8","#1e1b4b",0]
];
/* DUMMY STILLS: generated cinematic placeholders. Replace by setting IMG["slug"] to a real image. */
function rnd(k){var s=0;for(var i=0;i<k.length;i++)s=(s*31+k.charCodeAt(i))>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function G(k){var r=rnd(k),t=Math.floor(r()*4),hz=240+r()*90,sx=120+r()*560,sr=30+r()*36,i,x,y,d;
var c=['#f3eb55','#ffc44d','#fff2a0','#e6d93a'][Math.floor(r()*4)];
var o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0908"/><stop offset=".65" stop-color="'+c+'" stop-opacity=".5"/><stop offset="1" stop-color="#1a1608"/></linearGradient><radialGradient id="s"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><rect width="800" height="500" fill="url(#g)"/>';
o+='<circle cx="'+sx+'" cy="'+hz+'" r="'+sr*3.2+'" fill="url(#s)" opacity=".75"/><circle cx="'+sx+'" cy="'+(hz-sr*.4)+'" r="'+sr+'" fill="#fff8c4"/>';
for(i=0;i<3;i++){y=hz+20+i*38;d='M0 500 L0 '+y;for(x=0;x<=800;x+=80)d+=' L'+x+' '+(y-r()*(60-i*12));d+=' L800 500Z';o+='<path d="'+d+'" fill="'+['#2a2410','#17130a','#0a0908'][i]+'"/>'}
if(t===1){for(x=0;x<800;x+=34){var bh=50+r()*130;o+='<rect x="'+x+'" y="'+(500-bh)+'" width="32" height="'+bh+'" fill="#0a0908"/>';for(i=0;i<4;i++)if(r()>.5)o+='<rect x="'+(x+6+(i%2)*14)+'" y="'+(500-bh+12+Math.floor(i/2)*22+r()*10)+'" width="6" height="8" fill="#f3eb55" opacity=".85"/>'}}
if(t===2){o+='<path d="M400 500 L430 410 L520 398 L610 404 L650 500Z" fill="#0a0908"/><circle cx="540" cy="346" r="9" fill="#0a0908"/><path d="M531 357 L549 357 L553 398 L529 398Z" fill="#0a0908"/><path d="M547 360 L562 322" stroke="#0a0908" stroke-width="6" stroke-linecap="round"/><circle cx="568" cy="308" r="15" fill="none" stroke="#0a0908" stroke-width="6"/>'}
if(t===3){for(i=0;i<9;i++)o+='<rect x="'+(sx-sr+r()*sr*.4)+'" y="'+(hz+30+i*16)+'" width="'+(sr*(1.8-i*.15))+'" height="3" fill="#fff8c4" opacity=".4"/>'}
o+='<rect width="800" height="34" fill="#000"/><rect y="466" width="800" height="34" fill="#000"/></svg>';
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o)}
W.forEach(function(w){if(!IMG[w[3]])IMG[w[3]]=G(w[3])});if(!REEL)REEL=G('showreel');
var names=["Dolcea Italia","Tradin Organic","Maass Luxury","Associated Motorways","SLIIT","Goodfolks","RapZilla-LKM","Azim Ousman"];
var m=names.map(function(n){return "<span>"+n+"</span><i>✦</i>"}).join("");document.getElementById("mq").innerHTML=m+m;
function link(w){return VID[w[3]]||B+w[3]}
var grid=document.getElementById("grid");
function draw(f){grid.innerHTML=W.filter(function(w){return w[0]===f}).map(function(w){
var P=[['#4a4510','#161415'],['#2b2a24','#7d7516'],['#161415','#a8a026'],['#3a3714','#0c0b0b'],['#5c5618','#231f20']];var p=P[(w[2].length+w[3].length)%5];return '<a class="t'+(w[6]&&f==="film"?" big":"")+'" style="--x:'+p[0]+';--y:'+p[1]+'" href="'+link(w)+'" target="_blank" rel="noopener">'+(IMG[w[3]]?'<img alt="" src="'+IMG[w[3]]+'">':'')+'<span class="go">↗</span><small>'+w[1]+'</small><h3>'+w[2]+'</h3></a>'}).join("")}
draw("film");
document.getElementById("tabs").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
this.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");draw(b.dataset.f)});
if(REEL){document.getElementById("reel").insertAdjacentHTML("afterbegin",'<img alt="" src="'+REEL+'">')}
document.getElementById("em").href="mailto:"+CONFIG.email;document.getElementById("em").textContent=CONFIG.email;
document.getElementById("wa").href="https://wa.me/"+CONFIG.whatsapp;document.getElementById("wa").textContent=CONFIG.whatsappLabel;var cl=document.getElementById("cl");cl.href="tel:+"+CONFIG.whatsapp;cl.textContent=CONFIG.whatsappLabel;
function body(){var g=function(i){return document.getElementById(i).value.trim()};
return "Hi Dinusha, I’d like to enquire about a project.\n\nName: "+g("n")+"\nEmail: "+g("e")+"\nType: "+g("t")+"\nDate: "+(g("d")||"flexible")+"\nBudget: "+(g("b")||"not set")+"\n\n"+g("m")}
function ok(){var f=document.getElementById("f");if(!f.checkValidity()){f.reportValidity();return false}return true}
document.getElementById("sE").onclick=function(){if(!ok())return;location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Project enquiry: "+document.getElementById("t").value)+"&body="+encodeURIComponent(body());document.getElementById("msg").textContent="Opening your email app…"};
document.getElementById("sW").onclick=function(){if(!ok())return;window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(body()),"_blank");document.getElementById("msg").textContent="Opening WhatsApp…"};
