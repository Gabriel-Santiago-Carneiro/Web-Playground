var SJ=[["console.log","console.log(§);"],["console.error","console.error(§);"],
["document.getElementById","document.getElementById(\"§\")"],["document.querySelector","document.querySelector(\"§\")"],["document.querySelectorAll","document.querySelectorAll(\"§\")"],["document.createElement","document.createElement(\"§\")"],
["addEventListener","addEventListener(\"click\", function (e) {\n  §\n});"],
["function","function nome() {\n  §\n}"],["arrow","const nome = () => {\n  §\n};"],
["fetch","fetch(\"§\")\n  .then(function (r) { return r.json(); })\n  .then(function (dados) {\n    console.log(dados);\n  });"],
["map",".map(function (item) {\n  return §;\n})"],["filter",".filter(function (item) {\n  return §;\n})"],["forEach",".forEach(function (item) {\n  §\n});"],["reduce",".reduce(function (acc, item) {\n  return §;\n}, 0)"],
["for","for (let i = 0; i < 10; i++) {\n  §\n}"],["if","if (§) {\n  \n}"],
["setTimeout","setTimeout(function () {\n  §\n}, 1000);"],["setInterval","setInterval(function () {\n  §\n}, 1000);"],
["JSON.stringify","JSON.stringify(§)"],["JSON.parse","JSON.parse(§)"],
["localStorage.setItem","localStorage.setItem(\"§\", \"\");"],["localStorage.getItem","localStorage.getItem(\"§\")"],
["innerHTML",".innerHTML = \"§\";"],["textContent",".textContent = \"§\";"],["classList.toggle",".classList.toggle(\"§\")"],
["try","try {\n  §\n} catch (erro) {\n  console.error(erro);\n}"]];
var SN={
html:[["html5","<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>§</title>\n</head>\n<body>\n  \n</body>\n</html>"],
["div","<div>§</div>"],["span","<span>§</span>"],["p","<p>§</p>"],["a","<a href=\"§\"></a>"],["img","<img src=\"§\" alt=\"\">"],
["h1","<h1>§</h1>"],["h2","<h2>§</h2>"],["ul","<ul>\n  <li>§</li>\n</ul>"],["li","<li>§</li>"],
["button","<button id=\"§\">Clique</button>"],["input","<input type=\"text\" id=\"§\">"],["label","<label for=\"§\"></label>"],
["form","<form>\n  §\n</form>"],["section","<section>\n  §\n</section>"],["header","<header>§</header>"],["footer","<footer>§</footer>"],["nav","<nav>§</nav>"],["main","<main>\n  §\n</main>"],
["script","<script src=\"§\"><\/script>"],["link","<link rel=\"stylesheet\" href=\"§\">"],["style","<style>\n  §\n</style>"]],
css:[["color","color: §;"],["background","background: §;"],["background-color","background-color: §;"],["display","display: §;"],
["flex-center","display: flex;\njustify-content: center;\nalign-items: center;"],["flex-direction","flex-direction: §;"],["justify-content","justify-content: §;"],["align-items","align-items: §;"],["gap","gap: §;"],
["margin","margin: §;"],["padding","padding: §;"],["border","border: 1px solid §;"],["border-radius","border-radius: §;"],
["font-size","font-size: §;"],["font-family","font-family: §;"],["font-weight","font-weight: §;"],["text-align","text-align: §;"],
["width","width: §;"],["height","height: §;"],["max-width","max-width: §;"],["position","position: §;"],["top","top: §;"],["left","left: §;"],
["grid-cols","display: grid;\ngrid-template-columns: repeat(§, 1fr);"],["box-shadow","box-shadow: 0 2px 8px §;"],["transition","transition: § 0.2s;"],["transform","transform: §;"],
["cursor","cursor: pointer;"],["opacity","opacity: §;"],["overflow","overflow: §;"],["@media","@media (max-width: 600px) {\n  §\n}"]],
js:SJ,
ts:SJ.concat([["interface","interface Nome {\n  §\n}"],["type","type Nome = §;"]]),
json:[["objeto","{\n  \"§\": \"\"\n}"],["chave","\"§\": \"\""],["lista","[\n  §\n]"],["true","true"],["false","false"],["null","null"]],
php:[["<?php","<?php\n§\n"],["echo","echo \"§\";"],["var","$§ = ;"],["foreach","foreach ($§ as $item) {\n  \n}"],["function","function nome() {\n  §\n}"],["if","if (§) {\n  \n}"],
["$_GET","$_GET[\"§\"]"],["$_POST","$_POST[\"§\"]"],["isset","isset($§)"],["array","[§]"],["var_dump","var_dump($§);"],["include","include \"§\";"]],
md:[["titulo","# §"],["subtitulo","## §"],["negrito","**§**"],["italico","*§*"],["codigo","`§`"],["bloco","```\n§\n```"],["link","[§](https://)"],["imagem","![§](https://)"],["lista","- §"],["citacao","> §"],["linha","---"]]
};
SN.py=[["flask","from flask import Flask, jsonify, request, render_template"],["app","app = Flask(__name__)"],
["@app.route","@app.route(\"/§\")\ndef nome():\n    return \"\""],["@app.post","@app.route(\"/§\", methods=[\"POST\"])\ndef nome():\n    dados = request.get_json()\n    return jsonify(dados)"],
["jsonify","return jsonify(§)"],["request.args","request.args.get(\"§\")"],["request.json","request.get_json()"],["render_template","return render_template(\"§.html\")"],
["main","if __name__ == \"__main__\":\n    app.run(debug=True)"],["def","def nome():\n    §"],["print","print(§)"],["for","for item in §:\n    "],["if","if §:\n    "],
["class","class Nome:\n    def __init__(self):\n        §"],["try","try:\n    §\nexcept Exception as erro:\n    print(erro)"],["import","import §"],
["open","with open(\"§\", \"r\", encoding=\"utf-8\") as f:\n    conteudo = f.read()"],["listcomp","[§ for item in lista]"]];
SN.node=[["require","const § = require(\"\");"],
["http","const http = require(\"http\");\n\nconst servidor = http.createServer((req, res) => {\n  res.writeHead(200, { \"Content-Type\": \"text/plain; charset=utf-8\" });\n  res.end(\"§\");\n});\n\nservidor.listen(3000);"],
["express","const express = require(\"express\");\nconst app = express();\n\napp.get(\"/\", (req, res) => {\n  res.send(\"§\");\n});\n\napp.listen(3000);"],
["app.get","app.get(\"/§\", (req, res) => {\n  res.json({});\n});"],["app.post","app.post(\"/§\", (req, res) => {\n  res.json(req.body);\n});"],
["fs.readFile","fs.readFile(\"§\", \"utf8\", (erro, dados) => {\n  if (erro) throw erro;\n  console.log(dados);\n});"],["fs.writeFileSync","fs.writeFileSync(\"§\", \"\");"],
["path.join","path.join(__dirname, \"§\")"],["process.env","process.env.§"],["module.exports","module.exports = §;"],
["async","async function nome() {\n  §\n}"],["await","const dados = await §;"]].concat(SJ);
SN.scss=[["$var","$§: ;"],["@mixin","@mixin nome($§) {\n  \n}"],["@include","@include §;"],["@use","@use \"§\";"],["@extend","@extend §;"],
["&:hover","&:hover {\n  §\n}"],["aninhar","§ {\n  \n}"],["lighten","lighten($§, 10%)"],["darken","darken($§, 10%)"],
["@each","@each $item in § {\n  \n}"],["@if","@if § {\n  \n}"]].concat(SN.css);
SN.svg=[["svg","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\">\n  §\n</svg>"],
["rect","<rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"§\" />"],["circle","<circle cx=\"100\" cy=\"100\" r=\"§\" fill=\"\" />"],
["ellipse","<ellipse cx=\"100\" cy=\"100\" rx=\"§\" ry=\"40\" fill=\"\" />"],["line","<line x1=\"0\" y1=\"0\" x2=\"100\" y2=\"100\" stroke=\"§\" />"],
["path","<path d=\"M10 10 L90 90§\" fill=\"none\" stroke=\"\" />"],["polygon","<polygon points=\"§\" fill=\"\" />"],
["text","<text x=\"10\" y=\"20\" font-size=\"16\">§</text>"],["g","<g transform=\"translate(§)\">\n  \n</g>"],["defs","<defs>\n  §\n</defs>"],
["linearGradient","<linearGradient id=\"§\" x1=\"0\" x2=\"1\">\n  <stop offset=\"0\" stop-color=\"#38c4bb\" />\n  <stop offset=\"1\" stop-color=\"#0b7a75\" />\n</linearGradient>"],
["animate","<animate attributeName=\"§\" from=\"0\" to=\"100\" dur=\"2s\" repeatCount=\"indefinite\" />"]];
SN.xml=[["xml","<?xml version=\"1.0\" encoding=\"UTF-8\"?>"],["elemento","<nome atributo=\"§\">\n  \n</nome>"],["vazio","<§ />"],["comentario","<!-- § -->"],["cdata","<![CDATA[§]]>"],["atributo","nome=\"§\""]];
SN.yaml=[["chave","§: "],["lista","- §"],["objeto","nome:\n  §: "],["bloco","texto: |\n  §"],["true","true"],["false","false"],["null","null"],["comentario","# §"],
["docker","version: \"3\"\nservices:\n  app:\n    image: §\n    ports:\n      - \"3000:3000\""],["ancora","base: &base\n  §"]];
SN.sql=[["select","SELECT § FROM tabela;"],["select-where","SELECT * FROM § WHERE ;"],["insert","INSERT INTO § (coluna) VALUES ('');"],["update","UPDATE § SET coluna = '' WHERE ;"],["delete","DELETE FROM § WHERE ;"],
["create-table","CREATE TABLE § (\n  id SERIAL PRIMARY KEY,\n  nome TEXT NOT NULL\n);"],["alter","ALTER TABLE § ADD COLUMN ;"],["drop","DROP TABLE IF EXISTS §;"],
["join","INNER JOIN § ON a.id = b.id"],["left-join","LEFT JOIN § ON a.id = b.id"],["group-by","GROUP BY §"],["order-by","ORDER BY § DESC"],["limit","LIMIT §"],
["count","COUNT(§)"],["like","LIKE '%§%'"],["index","CREATE INDEX § ON tabela (coluna);"],["primary-key","id SERIAL PRIMARY KEY"],["case","CASE WHEN § THEN '' ELSE '' END"]];

var tapT=0,tapId=null,H={},scH=null,ED=null,quieto=false,IM=[];try{IM=JSON.parse(localStorage.getItem("compilador-web-img-salvo")||"[]");if(!Array.isArray(IM))IM=[];}catch(e){IM=[];}
function hist(a){return H[a.id]||(H[a.id]={p:[{v:a.cod,s:0,e:0}],i:0,t:0});}
function renderEditor(){
  ED=null;var ed=$("ed");ed.innerHTML="";var a=ativa();
  if(!a){$("sb-tab").textContent="—";$("sb-pos").textContent="";ed.innerHTML='<div class="empty">Nenhuma aba aberta.<br>Toque em <b>+ Nova</b> para começar.</div>';return;}
  var h=hist(a),ult={s:0,e:0},nl="",erroLn=ERR[a.id]||0,snip=null,len0=0;
  ed.innerHTML=(EXEC[a.tipo]?"":'<div class="aviso" role="note">Este tipo não roda no navegador: o arquivo só entra no ZIP.</div>')+'<div class="edbox"><div class="gut mono" aria-hidden="true"></div><div class="cod"><pre class="hl mono" aria-hidden="true"><code></code><i class="eln" hidden></i></pre><div class="meas mono" aria-hidden="true"></div><textarea class="ta mono" wrap="'+(WRAP?"soft":"off")+'" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"></textarea></div></div><div class="chips" role="toolbar" aria-label="Sugestões e histórico"></div>';
  var gut=ed.querySelector(".gut"),code=ed.querySelector("code"),pre=ed.querySelector(".hl"),ta=ed.querySelector("textarea"),bar=ed.querySelector(".chips");
  ta.value=a.cod;ta.setAttribute("aria-label","Código de "+a.nome);
  var ms=ed.querySelector(".meas"),eln=ed.querySelector(".eln");

  function sync(){pre.style.paddingRight=WRAP?(12+ta.offsetWidth-ta.clientWidth)+"px":"";pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop;}
  function veCaret(){
    var lh=parseFloat(getComputedStyle(ta).lineHeight)||21,ln=ta.value.slice(0,ta.selectionStart).split("\n").length-1,top=12+ln*lh;
    if(WRAP){var hs=medir();top=12;for(var q=0;q<ln;q++)top+=hs[q];}
    if(top<ta.scrollTop)ta.scrollTop=Math.max(0,top-lh);
    else if(top+lh+12>ta.scrollTop+ta.clientHeight)ta.scrollTop=top+lh+12-ta.clientHeight;
    sync();
  }
  function sugestoes(){
    var base=SN[a.tipo]||[],v=ta.value,p=ta.selectionStart,e=ta.selectionEnd;
    if(p!==e)return {lista:base,ini:p,fim:e,key:""};
    var pref=/<?[\w.$@-]*$/.exec(v.slice(0,p))[0],key=pref.replace(/^</,""),usado=pref;
    function achar(k){var x1=[],x2=[],lk=k.toLowerCase();base.forEach(function(s){var i=s[0].toLowerCase().indexOf(lk);if(i===0)x1.push(s);else if(i>0)x2.push(s);});return x1.concat(x2);}
    if(!key)return {lista:base,ini:p-pref.length,fim:p,key:""};
    var lista=achar(key);
    if(!lista.length&&key.indexOf(".")>=0){var d=key.slice(key.lastIndexOf(".")+1);if(d){lista=achar(d);usado=d;key=d;}}
    return {lista:lista.slice(0,12),ini:p-usado.length,fim:p,key:key};
  }
  function chips(){posSb(ta,a);
    var q=sugestoes();bar.innerHTML="";
    function bt(txt,rot,fn,off){var b=document.createElement("button");b.type="button";b.textContent=txt;b.setAttribute("aria-label",rot);b.title=rot;b.disabled=!!off;
      b.onmousedown=function(ev){ev.preventDefault();};b.onclick=fn;bar.appendChild(b);return b;}
    bt("↶","Desfazer (Ctrl+Z)",function(){desfazer(-1);ta.focus();},h.i<=0);
    bt("↷","Refazer (Ctrl+Y)",function(){desfazer(1);ta.focus();},h.i>=h.p.length-1);
    var sp=document.createElement("span");sp.className="sep";bar.appendChild(sp);
    q.lista.forEach(function(s,i){
      var b=bt(s[2]?s[0]+"=":(a.tipo==="html"||a.tipo==="svg")?"<"+s[0]+">":s[0],"Inserir "+s[0],function(){var r=sugestoes();inserir(s[1],r.ini,r.fim);ta.focus();});
      b.className="chip"+(i===0&&q.key?" p1":"");
    });
    if(!q.lista.length){var n=document.createElement("span");n.className="nada";n.textContent="Sem sugestões para essa palavra";bar.appendChild(n);}
  }
  function medir(){
    ms.style.width=(ta.clientWidth-24)+"px";ms.innerHTML="";
    var L=ta.value.split("\n"),r=[],i;
    L.forEach(function(l){var d=document.createElement("div");d.textContent=l||"\u200b";ms.appendChild(d);});
    for(i=0;i<L.length;i++)r.push(ms.children[i].offsetHeight);
    return r;
  }
  function atualizar(){
    code.innerHTML=hl(ta.value,a.tipo)+"\n\n\u00a0";
    var n=ta.value.split("\n").length,sig=n+"|"+erroLn+"|"+FS,hs=null,i,gh=[],top=12,lh=parseFloat(getComputedStyle(ta).lineHeight)||21,ht;
    if(WRAP){hs=medir();sig+="|"+hs.join(",");}
    if(sig!==nl){nl=sig;
      for(i=1;i<=n;i++){var sn=i===erroLn?'<b class="ge">'+i+"</b>":i;gh.push(hs?'<div style="height:'+hs[i-1]+'px">'+sn+"</div>":sn);}
      gut.innerHTML=hs?gh.join("")+'<div style="height:5em"></div>':gh.join("\n")+"\n\n\u00a0";
      gut.style.width="calc("+Math.max(2,String(n).length)+"ch + 18px)";}
    if(erroLn&&erroLn<=n){ht=lh;if(hs){for(i=0;i<erroLn-1;i++)top+=hs[i];ht=hs[erroLn-1];}else top+=(erroLn-1)*lh;eln.style.top=top+"px";eln.style.height=ht+"px";eln.hidden=false;}else eln.hidden=true;
    sync();chips();
  }
  function snap(forte){
    var now=Date.now(),top=h.p[h.i];if(top.v===ta.value)return;
    h.p=h.p.slice(0,h.i+1);
    var novo={v:ta.value,s:ta.selectionStart,e:ta.selectionEnd};
    if(!forte&&h.i>0&&now-h.t<700){h.p[h.i]=novo;}
    else{top.s=ult.s;top.e=ult.e;h.p.push(novo);h.i=h.p.length-1;if(h.p.length>300){h.p.shift();h.i--;}}
    h.t=forte?0:now;
  }
  function mudou(forte){a.cod=ta.value;salvar();snap(forte);atualizar();agendar();}
  function desfazer(dir){snip=null;
    var j=h.i+dir;if(j<0||j>=h.p.length)return;
    h.i=j;h.t=0;var s=h.p[j];
    ta.value=s.v;ta.selectionStart=s.s;ta.selectionEnd=s.e;
    a.cod=s.v;salvar();atualizar();veCaret();agendar();
  }
  function inserir(v,ini,fim){
    ult={s:ta.selectionStart,e:ta.selectionEnd};
    if(v.charAt(0)==="."&&ta.value.charAt(ini-1)===".")v=v.slice(1);
    var linha=ta.value.slice(0,ini).split("\n").pop(),ind=linha.match(/^[ \t]*/)[0];
    v=v.replace(/\n/g,"\n"+ind);
    var cs=[],q2;while((q2=v.indexOf("§"))>=0){cs.push(ini+q2);v=v.replace("§","");}
    ta.value=ta.value.slice(0,ini)+v+ta.value.slice(fim);
    ta.selectionStart=ta.selectionEnd=cs.length?cs[0]:ini+v.length;
    snip=cs.length>1?{c:cs,i:0}:null;
    mudou(true);veCaret();
  }

  ta.addEventListener("input",function(){if(snip){var dl=ta.value.length-len0;snip.c=snip.c.map(function(p){return p>=ult.e?p+dl:p<=ult.s?p:ult.s;});}mudou(false);});
  ta.addEventListener("mousedown",function(){snip=null;});
  ta.addEventListener("scroll",sync);
  ["keyup","click","focus"].forEach(function(ev){ta.addEventListener(ev,chips);});
  ta.addEventListener("beforeinput",function(e){
    ult={s:ta.selectionStart,e:ta.selectionEnd};len0=ta.value.length;
    if(e.inputType==="historyUndo"){e.preventDefault();desfazer(-1);}
    else if(e.inputType==="historyRedo"){e.preventDefault();desfazer(1);}
  });
  ta.addEventListener("keydown",function(e){
    var ctl=e.ctrlKey||e.metaKey,k=(e.key||"").toLowerCase();
    if(ctl&&k==="z"){e.preventDefault();desfazer(e.shiftKey?1:-1);return;}
    if(ctl&&k==="y"){e.preventDefault();desfazer(1);return;}
    if(k==="tab"&&!e.shiftKey&&!e.altKey&&!ctl){
      e.preventDefault();
      if(snip&&snip.i<snip.c.length-1){snip.i++;var pp=snip.c[snip.i];ta.setSelectionRange(pp,pp);veCaret();if(snip.i>=snip.c.length-1)snip=null;chips();return;}
      var q=sugestoes();
      if(q.key&&q.lista.length)inserir(q.lista[0][1],q.ini,q.fim);
      else inserir("  ",ta.selectionStart,ta.selectionEnd);
    }
  });
  ED={ta:ta,ver:veCaret,err:function(l){erroLn=l;nl="";atualizar();},atual:atualizar,set:function(v,c){ult={s:ta.selectionStart,e:ta.selectionEnd};ta.value=v;ta.selectionStart=ta.selectionEnd=c===undefined?Math.min(ult.s,v.length):c;mudou(true);}};
  if(scH)document.removeEventListener("selectionchange",scH);
  scH=function(){if(document.activeElement===ta)chips();};
  document.addEventListener("selectionchange",scH);
  atualizar();
}
function render(){titulo();renderAbas();renderEditor();if(!$("sr").hidden)contar();}

$("nova").onclick=function(){
  var g=document.createElement("div");g.className="types";var fechar;
  Object.keys(TIPOS).forEach(function(k){
    var b=document.createElement("button");b.style.setProperty("--c",TIPOS[k].cor);b.textContent=(k==="md"||k==="txt")?TIPOS[k].nome+" (."+TIPOS[k].ext+")":TIPOS[k].nome;
    b.onclick=function(){fechar();pedirNome(k);};g.appendChild(b);
  });
  fechar=dialogo({titulo:"Nova aba",texto:"Escolha o tipo de arquivo.",corpo:g});
};
