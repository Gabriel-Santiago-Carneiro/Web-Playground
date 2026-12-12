var TIPOS={
html:{nome:"HTML",ext:"html",cor:"#e44d26",ini:'<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="utf-8">\n  <title>Minha página</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Olá, mundo!</h1>\n  <button id="b">Clique aqui</button>\n  <script src="script.js"><\/script>\n</body>\n</html>\n'},
css:{nome:"CSS",ext:"css",cor:"#2965f1",ini:'body {\n  font-family: sans-serif;\n  padding: 24px;\n  background: #eef6ff;\n}\n\nh1 {\n  color: #2965f1;\n}\n'},
js:{nome:"JavaScript",ext:"js",cor:"#e0b400",ini:'document.getElementById("b").addEventListener("click", function () {\n  console.log("Botão clicado!");\n});\n\nconsole.log("Script carregado");\n'},
ts:{nome:"TypeScript",ext:"ts",cor:"#3178c6",ini:'function saudar(nome: string): string {\n  return `Olá, ${nome}!`;\n}\n\nconsole.log(saudar("Brasil"));\n'},
json:{nome:"JSON",ext:"json",cor:"#5aa02c",ini:'{\n  "nome": "Meu projeto",\n  "versao": 1,\n  "tags": ["web", "exemplo"]\n}\n'},
php:{nome:"PHP",ext:"php",cor:"#8892bf",ini:'<?php\n$nome = "Mundo";\necho "Olá, " . $nome . "!";\n'},
md:{nome:"Markdown",ext:"md",cor:"#9c4fc7",ini:'# Título\n\nUm texto com **negrito**, *itálico* e `código`.\n\n- Item um\n- Item dois\n'},
py:{nome:"Python (Flask)",ext:"py",cor:"#3776ab",ini:'from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n\n@app.route("/")\ndef inicio():\n    return "Olá, mundo!"\n\n\n@app.route("/api/ola/<nome>")\ndef ola(nome):\n    return jsonify(mensagem=f"Olá, {nome}!")\n\n\nif __name__ == "__main__":\n    app.run(debug=True)\n'},
node:{nome:"Node.js",ext:"js",cor:"#5fa04e",ini:'const http = require("http");\n\nconst servidor = http.createServer((req, res) => {\n  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });\n  res.end("Olá, mundo!");\n});\n\nservidor.listen(3000, () => {\n  console.log("Servidor em http://localhost:3000");\n});\n'},
scss:{nome:"SCSS",ext:"scss",cor:"#cd6799",ini:'$cor: #cd6799;\n\n.cartao {\n  padding: 16px;\n  border: 1px solid $cor;\n\n  &:hover {\n    background: lighten($cor, 35%);\n  }\n\n  h2 {\n    color: $cor;\n  }\n}\n'},
txt:{nome:"Texto",ext:"txt",cor:"#9aa4b2",ini:""},
svg:{nome:"SVG",ext:"svg",cor:"#ffb13b",ini:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">\n  <circle cx="100" cy="100" r="80" fill="#38c4bb" />\n  <rect x="60" y="60" width="80" height="80" rx="12" fill="#ffffff" opacity="0.85" />\n  <text x="100" y="108" font-size="22" text-anchor="middle" fill="#17202a">SVG</text>\n</svg>\n'},
xml:{nome:"XML",ext:"xml",cor:"#0b8fa8",ini:'<?xml version="1.0" encoding="UTF-8"?>\n<biblioteca>\n  <livro id="1">\n    <titulo>Dom Casmurro</titulo>\n    <autor>Machado de Assis</autor>\n  </livro>\n</biblioteca>\n'},
yaml:{nome:"YAML",ext:"yaml",cor:"#d64045",ini:'nome: meu-projeto\nversao: 1.0\nativo: true\ntags:\n  - web\n  - exemplo\nservidor:\n  host: localhost\n  porta: 3000\n'},
sql:{nome:"SQL",ext:"sql",cor:"#4479a1",ini:'CREATE TABLE usuarios (\n  id SERIAL PRIMARY KEY,\n  nome TEXT NOT NULL,\n  email TEXT UNIQUE\n);\n\nINSERT INTO usuarios (nome, email)\nVALUES (\'Ana\', \'ana@exemplo.com\');\n\nSELECT * FROM usuarios\nWHERE nome LIKE \'A%\'\nORDER BY nome;\n'}
};
var BASES={html:"index",css:"style",js:"script",ts:"main",json:"dados",php:"servidor",md:"leia-me",txt:"nota",py:"app",node:"server",scss:"estilo",svg:"imagem",xml:"dados",yaml:"config",sql:"consulta"};
var KEY="compilador-web-salvo",temSalvo=false;
var st={abas:[],ativa:null,n:1};
try{var r=localStorage.getItem(KEY);if(r){var p=JSON.parse(r);if(p&&Array.isArray(p.abas)){st=p;temSalvo=true;}}}catch(e){}
var sujo=false;
function salvar(){sujo=true;}
window.addEventListener("beforeunload",function(e){if(sujo){e.preventDefault();e.returnValue="";}});
function $(i){return document.getElementById(i);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function ativa(){for(var i=0;i<st.abas.length;i++)if(st.abas[i].id===st.ativa)return st.abas[i];return null;}

function dialogo(o){
  var bk=document.createElement("div");bk.className="bk";
  var d=document.createElement("div");d.className="dlg";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");
  d.innerHTML="<h2>"+esc(o.titulo)+"</h2>"+(o.texto?"<p>"+esc(o.texto)+"</p>":"");
  var inp=null;
  if(o.campo!==undefined){inp=document.createElement("input");inp.value=o.campo;d.appendChild(inp);}
  if(o.corpo)d.appendChild(o.corpo);
  var ac=document.createElement("div");ac.className="acts";
  function fechar(){if(bk.parentNode)bk.parentNode.removeChild(bk);}
  var c=document.createElement("button");c.className="btn";c.textContent="Cancelar";c.onclick=fechar;ac.appendChild(c);
  var ok=null;
  if(o.ok){ok=document.createElement("button");ok.className="btn "+(o.perigo?"dng":"pri");ok.textContent=o.ok;
    ok.onclick=function(){fechar();o.aoOk(inp?inp.value:null);};ac.appendChild(ok);}
  d.appendChild(ac);bk.appendChild(d);document.body.appendChild(bk);
  bk.addEventListener("mousedown",function(e){if(e.target===bk)fechar();});
  d.addEventListener("keydown",function(e){if(e.key==="Escape")fechar();if(e.key==="Enter"&&inp&&ok)ok.click();});
  (inp||ok||c).focus();if(inp)inp.select();
  return fechar;
}
