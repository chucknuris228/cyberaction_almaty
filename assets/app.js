var WA="77074042021",S=SND,team=null,ammo=30,sCT=0,sT=0;
window.ambient=function(A,out){var n=A.createBufferSource();n.buffer=S.noiseBuf(4);n.loop=true;var f=A.createBiquadFilter();f.type="bandpass";f.frequency.value=180;f.Q.value=.7;var g=A.createGain();g.gain.value=.08;n.connect(f);f.connect(g);g.connect(out);n.start();
 var o=A.createOscillator(),og=A.createGain();o.type="sine";o.frequency.value=55;og.gain.value=.03;o.connect(og);og.connect(out);o.start()};
function shot(){if(!S.on)return;S.noise(.18,"lowpass",2200,.45);S.tone(140,.12,"square",.12,0,50);S.noise(.06,"highpass",5000,.15)}
function kill(msg,cls){var p=document.createElement("p");p.innerHTML=msg;p.className=cls||"";$("#kf").appendChild(p);setTimeout(function(){p.remove()},4600);if($$("#kf p").length>4)$("#kf p").remove()}
/* crosshair + shooting */
var cr=$("#cross");addEventListener("pointermove",function(e){cr.style.left=e.clientX+"px";cr.style.top=e.clientY+"px"});
addEventListener("pointerdown",function(e){if(e.pointerType!="mouse")return;if(e.target.closest("button,a,input,label"))return;
 if(ammo<=0){S.tone(90,.05,"square",.05);toast(T("Перезарядка… R","Қайта оқтау… R"));return}ammo--;$("#ammo").textContent=ammo;shot();cr.classList.add("kick");setTimeout(function(){cr.classList.remove("kick")},90);
 var h=document.createElement("i");h.style.left=(e.pageX)+"px";h.style.top=(e.pageY)+"px";$("#holes").appendChild(h);setTimeout(function(){h.remove()},6000)});
addEventListener("keydown",function(e){if(e.key=="r"||e.key=="R"||e.key=="к"||e.key=="К"){ammo=30;$("#ammo").textContent=ammo;S.noise(.4,"bandpass",900,.15);S.tone(300,.05,"square",.06,.3)}if(e.key=="b"||e.key=="B"||e.key=="и"||e.key=="И"){$("#buy").scrollIntoView({behavior:"smooth"})}});
/* round timer */
var sec=115;setInterval(function(){sec--;if(sec<0){sec=115;S.tone(660,.3,"square",.06)}$("#timer").textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0")},1000);
/* team pick */
$$(".team").forEach(function(b){b.onclick=function(){team=b.dataset.t;$$(".team").forEach(function(x){x.classList.toggle("on",x==b)});
 kill(team=="CT"?'<span class="c">Ты</span> → Counter-Terrorists':'<span class="tt">Ты</span> → Terrorists');
 if(S.on){S.tone(team=="CT"?523:392,.3,"square",.07);S.tone(team=="CT"?784:587,.4,"square",.07,.15)}toast(T("Команда выбрана. Собирай ещё 4 друзей 👊","Команда таңдалды. Тағы 4 дос жина 👊"))}});
/* killfeed of features while scrolling */
var feed=[["Свободное передвижение","Еркін қозғалыс"],["Обзор 360°","360° шолу"],["До 10 игроков · 5 на 5","10 ойыншыға дейін · 5×5"],["Беспроводные шлемы","Сымсыз шлемдер"],["Пробная игра — бесплатно","Сынақ ойын — тегін"],["Дни рождения и корпоративы","Туған күн мен корпоратив"]],fi=0;
var fio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var f=feed[fi++%feed.length],ct=Math.random()<.5;kill((ct?'<span class="c">CT</span>':'<span class="tt">T</span>')+' 🔫 '+T(f[0],f[1]));if(ct)$("#sCT").textContent=++sCT;else $("#sT").textContent=++sT}})},{threshold:.5});
$$("section").forEach(function(s){fio.observe(s)});
/* buy menu */
$$(".it").forEach(function(b){b.onclick=function(){$$(".it").forEach(function(x){x.classList.remove("on")});b.classList.add("on");S.tone(880,.05,"square",.05);S.noise(.1,"highpass",4000,.08,.5,.05)}});
$("#n").oninput=function(){$("#nv").textContent=this.value};$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хотим в CYBER ACTION VR 🎯","Режим: "+$(".it.on").dataset.v,team?"Команда: "+team:"","Игроков: "+$("#n").value,"Дата: "+($("#d").value||"—")]);shot();toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
