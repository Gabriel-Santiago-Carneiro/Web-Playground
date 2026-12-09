function fechaMenus(){[].forEach.call(document.querySelectorAll(".mn.open"),function(m){m.classList.remove("open");m.querySelector(".mt").setAttribute("aria-expanded","false");});}
document.addEventListener("click",function(e){
  var t=e.target,mt=t.closest&&t.closest(".mt");
  if(mt){var mn=mt.parentNode,ab=mn.classList.contains("open");fechaMenus();
    if(!ab){mn.classList.add("open");mt.setAttribute("aria-expanded","true");mn.querySelector(".md").style.top=window.innerWidth<820?document.querySelector("header").getBoundingClientRect().bottom+"px":"";}
    return;}
  if((t.closest&&t.closest(".md button:not([data-keep])"))||!(t.closest&&t.closest(".mn")))fechaMenus();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&document.querySelector(".mn.open")){e.stopPropagation();var t=document.querySelector(".mn.open .mt");fechaMenus();if(t)t.focus();}
},true);
$("run2").onclick=function(){executar();};

var FSK="compilador-fs",WK="compilador-wrap",FS=13.5,WRAP=false,ERR={},MAPA=[];
try{var f0=+localStorage.getItem(FSK);if(f0>=9&&f0<=32)FS=f0;WRAP=localStorage.getItem(WK)==="1";}catch(e){}
function prefs(rec){
  document.documentElement.style.setProperty("--fs",FS+"px");$("app").classList.toggle("wrap",WRAP);
  $("fz-v").textContent=FS+" px";$("wr").textContent="Quebra de linha: "+(WRAP?"ligada":"desligada");$("wr").setAttribute("aria-checked",WRAP);
  try{localStorage.setItem(FSK,FS);localStorage.setItem(WK,WRAP?"1":"0");}catch(e){}
  if(rec)renderEditor();
}
$("fz-m").onclick=function(){FS=Math.max(9,FS-1);prefs(1);};
$("fz-p").onclick=function(){FS=Math.min(32,FS+1);prefs(1);};
$("wr").onclick=function(){WRAP=!WRAP;prefs(1);};
window.addEventListener("resize",function(){if(ED&&WRAP)ED.atual();});
prefs(0);

var nE=0,nW=0,t0=0,pend=null;
function estado(s){$("sb-st").textContent=s;}
function cont(){$("sb-er").textContent=nE+(nE===1?" erro":" erros");$("sb-wr").textContent=nW+(nW===1?" aviso":" avisos");$("sb-er").className=nE?"bad":"";$("sb-wr").className=nW?"wrn":"";}
function posSb(ta,a){var ls=ta.value.slice(0,ta.selectionStart).split("\n");$("sb-pos").textContent="Ln "+ls.length+", Col "+(ls[ls.length-1].length+1);$("sb-tab").textContent=a.nome;}
function iniExec(){t0=performance.now();estado("Executando…");ERR={};if(ED)ED.err(0);snapshot("execução");}
$("fr").addEventListener("load",function(){
  if(!t0)return;
  $("sb-ms").textContent=Math.round(performance.now()-t0)+" ms";t0=0;estado(nE?"Erro":"Concluído");
  if(pend){var p=pend;pend=null;p();}
});

function mapear(b){
  MAPA=[];var L=b.split("\n"),re=/\/\*@cw:(\w+)\*\//;
  L.forEach(function(l,i){var m=re.exec(l);if(!m)return;var j=i;while(j<L.length&&!/<\/script/i.test(L[j]))j++;MAPA.push({id:m[1],ini:i+1,fim:j+1});});
}
function alvo(l){var r=null;MAPA.forEach(function(x){if(l>=x.ini&&l<=x.fim)r={id:x.id,ln:l-x.ini+1};});return r;}
window.addEventListener("message",function(e){
  var d=e.data;if(!(d&&d.cw&&e.source===$("fr").contentWindow))return;
  if(d.a){mostraA11y(d.m);return;}
  var m=d.m;
  if(d.t==="e"&&d.l){
    var r=alvo(d.l),ab=null;
    if(r)st.abas.forEach(function(x){if(x.id===r.id)ab=x;});
    if(ab){m+="  ("+ab.nome+", linha "+r.ln+")";ERR={};ERR[ab.id]=r.ln;if(ab.id===st.ativa&&ED)ED.err(r.ln);}
    else m+="  (linha "+d.l+" da página)";
  }
  log(d.t,m);
});

var ATK="compilador-auto-ms",ATR=1000;
try{var a0=+localStorage.getItem(ATK);if(a0>=100&&a0<=5000)ATR=a0;}catch(e){}
$("atraso").value=String(ATR);if($("atraso").value!==String(ATR)){ATR=1000;$("atraso").value="1000";}
$("atraso").onchange=function(){ATR=+this.value;try{localStorage.setItem(ATK,ATR);}catch(e){}if(auto)agendar();};

function mescla(b,x){var n={};x.forEach(function(s){n[s[0]]=1;});return x.concat(b.filter(function(s){return !n[s[0]];}));}
var XJ=[["addEventListener","addEventListener(\"§\", function (e) {\n  §\n});"],
["fetch","fetch(\"§\")\n  .then((r) => r.json())\n  .then((dados) => {\n    §\n  })\n  .catch(console.error);"],
["fetch-async","async function §() {\n  const resposta = await fetch(\"§\");\n  const dados = await resposta.json();\n  console.log(dados);\n}"],
["querySelector","const § = document.querySelector(\"§\");"],
["querySelectorAll","document.querySelectorAll(\"§\").forEach((el) => {\n  §\n});"],
["DOMContentLoaded","document.addEventListener(\"DOMContentLoaded\", () => {\n  §\n});"],
["classList.add",".classList.add(\"§\")"],["classList.remove",".classList.remove(\"§\")"]];
SN.js=mescla(SN.js,XJ);SN.ts=mescla(SN.ts,XJ);
SN.html=mescla(SN.html,[["a","<a href=\"§\">§</a>"],["img","<img src=\"§\" alt=\"§\">"],["campo","<label for=\"§\">§</label>\n<input type=\"text\" id=\"§\">"],
["meta-viewport","<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"],
["table","<table>\n  <thead>\n    <tr><th>§</th></tr>\n  </thead>\n  <tbody>\n    <tr><td></td></tr>\n  </tbody>\n</table>"],
["select","<select id=\"§\">\n  <option value=\"\">§</option>\n</select>"],["textarea","<textarea id=\"§\" rows=\"4\"></textarea>"],
["video","<video src=\"§\" controls></video>"],["canvas","<canvas id=\"§\" width=\"300\" height=\"150\"></canvas>"],["article","<article>\n  §\n</article>"],["details","<details>\n  <summary>§</summary>\n  \n</details>"],
["class","class=\"§\"",1],["id","id=\"§\"",1],["href","href=\"§\"",1],["src","src=\"§\"",1],["alt","alt=\"§\"",1],["type","type=\"§\"",1],["placeholder","placeholder=\"§\"",1],
["aria-label","aria-label=\"§\"",1],["data-","data-§=\"\"",1],["required","required",1],["onclick","onclick=\"§\"",1],["target","target=\"_blank\" rel=\"noopener\"",1]]);
SN.css=mescla(SN.css,[[".classe",".§ {\n  \n}"],["#id","#§ {\n  \n}"],[":hover",":hover {\n  §\n}"],["::before","::before {\n  content: \"§\";\n}"],[":nth-child",":nth-child(§) {\n  \n}"],
[":root",":root {\n  --§: ;\n}"],["var","var(--§)"],["@keyframes","@keyframes § {\n  from { }\n  to { }\n}"],["@dark","@media (prefers-color-scheme: dark) {\n  §\n}"],
["grid-areas","grid-template-areas:\n  \"§\";"],["flex-wrap","flex-wrap: §;"],["line-height","line-height: §;"],["z-index","z-index: §;"],["min-height","min-height: §;"],
["aspect-ratio","aspect-ratio: §;"],["object-fit","object-fit: §;"],["animation","animation: § 1s ease infinite;"]]);
SN.scss=mescla(SN.scss,SN.css.slice(0,16));

function exportarHtml(){
  if(!st.abas.length){msg("Nada para exportar","Crie uma aba primeiro.");return;}
  var ts=st.abas.filter(function(x){return x.tipo==="ts";});
  (ts.length?carregarTS().then(function(){var m={};ts.forEach(function(x){m[x.id]=window.ts.transpileModule(x.cod,{compilerOptions:{target:"ES2019"}}).outputText;});return m;}):Promise.resolve({}))
  .then(function(m){baixar(new Blob([montar(m,true)],{type:"text/html;charset=utf-8"}),"html");toast("HTML único exportado");})
  .catch(function(er){msg("Não foi possível exportar",er.message);});
}
$("exh").onclick=exportarHtml;
