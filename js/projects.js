var PK="compilador-projetos",IMK="compilador-web-img",fechaProj=null;
var EXT={html:"html",htm:"html",css:"css",js:"js",mjs:"js",ts:"ts",json:"json",php:"php",md:"md",txt:"txt",py:"py",scss:"scss",svg:"svg",xml:"xml",yaml:"yaml",yml:"yaml",sql:"sql"};
var MIME={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",bmp:"image/bmp",ico:"image/x-icon",avif:"image/avif",svg:"image/svg+xml"};
var IMX=/\.(png|jpe?g|gif|webp|bmp|ico|avif)$/i;
function msg(ti,tx){dialogo({titulo:ti,texto:tx,ok:"Entendi",aoOk:function(){}});}
function toast(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2200);}
function titulo(){var h=document.querySelector("h1");if(h)h.textContent="Web Playground"+(st.proj?" · "+st.proj:"");var sb=document.getElementById("sb-proj");if(sb)sb.textContent=st.proj||"sessão_local";}
function gravar(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function salvarImg(){return gravar(IMK,IM);}
function lerProj(){try{var o=JSON.parse(localStorage.getItem(PK)||"{}");return o&&typeof o==="object"&&!Array.isArray(o)?o:{};}catch(e){return {};}}
function b64s(u){var s="",i;for(i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);}
function b64u(u){return b64s(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function unb64(t){t=t.replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";var s=atob(t),u=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
function comp(u,m){var cs=m==="c"?new CompressionStream("deflate-raw"):new DecompressionStream("deflate-raw");return new Response(new Blob([u]).stream().pipeThrough(cs)).arrayBuffer().then(function(b){return new Uint8Array(b);});}
function esc2(x){return x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}
function comImgs(b){
  IM.forEach(function(m){b=b.replace(new RegExp("([\"'(])(?:\\.\\/)?"+esc2(m.nome)+"(?=[\"')])","gi"),function(x,p){return p+m.url;});});
  return b;
}
function abrirDlg(o){var f=dialogo(o),d=o.corpo.parentNode;d.classList.add("w");if(!o.ok)d.querySelector(".acts .btn").textContent="Fechar";return f;}
function confirmarSubst(tx,fn){dialogo({titulo:"Substituir o projeto atual?",texto:tx+" As abas atuais serão substituídas; salve antes se quiser guardá-las.",ok:"Substituir",perigo:true,aoOk:function(){if(fechaProj)fechaProj();snapshot("antes de substituir");fn();}});}
function aplicar(abas,imgs,nome){
  abas=(abas||[]).filter(function(x){return x&&TIPOS[x.tipo]&&typeof x.nome==="string"&&typeof x.cod==="string";}).slice(0,200);
  imgs=(imgs||[]).filter(function(m){return m&&typeof m.nome==="string"&&/^data:image\/[\w.+-]+;base64,[A-Za-z0-9+\/=]+$/.test(m.url||"");}).slice(0,100);
  Object.keys(H).forEach(function(k){delete H[k];});
  st.abas=abas.map(function(x){return {id:"a"+(st.n++),tipo:x.tipo,nome:x.nome.slice(0,80),cod:x.cod};});
  var h=st.abas.filter(function(x){return x.tipo==="html";})[0]||st.abas[0];
  st.ativa=h?h.id:null;st.proj=nome||"";
  IM=imgs.map(function(m){return {nome:m.nome.slice(0,80),url:m.url};});
  salvar();
  if(!salvarImg())msg("Imagens não guardadas","As imagens não couberam no armazenamento do navegador: funcionam agora, mas somem ao recarregar.");
  render();vista("ed");
}
function salvarProj(nome){
  nome=(nome||"").trim().slice(0,40);
  if(!nome){abrirProj(true);return false;}
  var lp=lerProj();
  lp[nome]={t:Date.now(),a:st.abas.map(function(x){return {tipo:x.tipo,nome:x.nome,cod:x.cod};}),i:IM.map(function(m){return {nome:m.nome,url:m.url};})};
  if(!gravar(PK,lp)){msg("Sem espaço","O navegador não tem espaço para guardar este projeto. Baixe o ZIP como backup (imagens grandes ocupam muito).");return false;}
  st.proj=nome;salvar();titulo();toast("Projeto “"+nome+"” salvo");return true;
}
function linha(txt,sub,bts,img){
  var d=document.createElement("div"),s=document.createElement("span");d.className="it";
  if(img){var im=new Image();im.src=img;im.alt="";d.appendChild(im);}
  s.textContent=txt;if(sub){var m=document.createElement("small");m.textContent=" "+sub;s.appendChild(m);}
  d.appendChild(s);
  bts.forEach(function(b){var e=document.createElement("button");e.className="btn";e.textContent=b[0];e.onclick=b[1];if(b[2])e.setAttribute("aria-label",b[2]);d.appendChild(e);});
  return d;
}
function escolher(acc,mult,fn){
  var i=document.createElement("input");i.type="file";i.accept=acc;i.multiple=mult;i.style.display="none";document.body.appendChild(i);
  i.onchange=function(){if(i.files&&i.files.length)fn(i.files);if(i.parentNode)i.parentNode.removeChild(i);};
  i.click();
}
function abrirProj(foco){
  if(fechaProj)fechaProj();
  var c=document.createElement("div"),lp=lerProj(),ns=Object.keys(lp).sort(function(a,b){return (lp[b].t||0)-(lp[a].t||0);});
  c.className="proj";
  c.innerHTML='<div class="row"><input type="text" id="pj-n" placeholder="Nome do projeto" maxlength="40" aria-label="Nome do projeto"><button class="btn pri" id="pj-s">Salvar</button></div><h3>Salvos neste navegador</h3><div id="pj-l"></div><h3>Arquivos</h3><div class="row"><button class="btn" id="pj-z">Importar ZIP</button><button class="btn" id="pj-i">Enviar imagens</button></div><p>Use as imagens pelo nome: &lt;img src="foto.png"&gt;</p><div id="pj-im"></div><h3>Compartilhar</h3><div class="row"><button class="btn" id="pj-g">Gerar código</button><button class="btn" id="pj-c">Importar código</button></div>';
  var q=function(x){return c.querySelector(x);},nm=q("#pj-n"),L=q("#pj-l"),LI=q("#pj-im");
  nm.value=st.proj||"";
  q("#pj-s").onclick=function(){if(salvarProj(nm.value))abrirProj();};
  nm.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();q("#pj-s").click();}});
  if(!ns.length){var p0=document.createElement("p");p0.textContent="Nenhum projeto salvo ainda.";L.appendChild(p0);}
  ns.forEach(function(n){var p=lp[n],ni=(p.i||[]).length;
    L.appendChild(linha(n,(p.a||[]).length+" aba(s)"+(ni?", "+ni+" imagem(ns)":""),[["Abrir",function(){abrirSalvo(n);}],["×",function(){excluirSalvo(n);},"Excluir "+n]]));});
  IM.forEach(function(m){LI.appendChild(linha(m.nome,Math.round(m.url.length*0.75/1024)+" KB",[["×",function(){IM=IM.filter(function(x){return x!==m;});salvarImg();abrirProj();},"Remover "+m.nome]],m.url));});
  q("#pj-z").onclick=function(){escolher(".zip,application/zip,application/x-zip-compressed",false,function(f){importarZip(f[0]);});};
  q("#pj-i").onclick=function(){escolher("image/*,.svg",true,enviarImgs);};
  q("#pj-g").onclick=dlgCodigo;q("#pj-c").onclick=dlgImportar;
  fechaProj=abrirDlg({titulo:"Projetos",corpo:c});
  if(foco)nm.focus();
}
function abrirSalvo(n){
  var p=lerProj()[n];if(!p)return;
  confirmarSubst("Abrir “"+n+"” ("+(p.a||[]).length+" aba(s)).",function(){aplicar((p.a||[]),(p.i||[]).map(function(m){return {nome:m.nome,url:m.url};}),n);toast("Projeto “"+n+"” aberto");});
}
function excluirSalvo(n){
  dialogo({titulo:"Excluir projeto",texto:"Excluir “"+n+"” dos salvos? Não dá para desfazer.",ok:"Excluir",perigo:true,aoOk:function(){var lp=lerProj();delete lp[n];gravar(PK,lp);abrirProj();}});
}
function enviarImgs(files){
  var rej=[];
  Promise.all([].slice.call(files).map(function(f){
    var ex=(f.name.split(".").pop()||"").toLowerCase();
    if(!MIME[ex])return null;
    if(f.size>2e6){rej.push(f.name);return null;}
    return new Promise(function(ok){var r=new FileReader();r.onload=function(){ok({nome:f.name.replace(/[\\\/:*?"<>|]/g,"_"),url:"data:"+MIME[ex]+";base64,"+String(r.result).split(",")[1]});};r.onerror=function(){ok(null);};r.readAsDataURL(f);});
  })).then(function(rs){
    var n=0;
    rs.forEach(function(m){if(!m)return;IM=IM.filter(function(x){return x.nome.toLowerCase()!==m.nome.toLowerCase();});IM.push(m);n++;});
    if(n&&!salvarImg())msg("Imagens não guardadas","Não couberam no armazenamento do navegador: funcionam agora, mas somem ao recarregar.");
    else if(rej.length)msg("Imagens grandes demais","Limite de 2 MB por imagem. Ignoradas: "+rej.join(", ")+".");
    else if(!n)msg("Nenhuma imagem","Escolha arquivos PNG, JPG, GIF, WebP, BMP, ICO, AVIF ou SVG.");
    if(n){toast(n+" imagem(ns) adicionada(s)");}
    if(!rej.length||!n)abrirProj();
  });
}
async function lerZip(buf){
  var dv=new DataView(buf),u=new Uint8Array(buf),i=buf.byteLength-22,out=[],dec=new TextDecoder();
  while(i>=0&&dv.getUint32(i,true)!==0x06054b50)i--;
  if(i<0)throw new Error("Isso não parece um arquivo ZIP.");
  var n=Math.min(dv.getUint16(i+10,true),500),p=dv.getUint32(i+16,true),k,fl,mt,cs,us,nl,el,cl,lo,nome,ho,raw,dados;
  for(k=0;k<n;k++){
    if(p+46>buf.byteLength||dv.getUint32(p,true)!==0x02014b50)throw new Error("ZIP corrompido.");
    fl=dv.getUint16(p+8,true);mt=dv.getUint16(p+10,true);cs=dv.getUint32(p+20,true);us=dv.getUint32(p+24,true);
    nl=dv.getUint16(p+28,true);el=dv.getUint16(p+30,true);cl=dv.getUint16(p+32,true);lo=dv.getUint32(p+42,true);
    nome=dec.decode(u.subarray(p+46,p+46+nl)).replace(/\\/g,"/");p+=46+nl+el+cl;
    if(nome.slice(-1)==="/"||/^__MACOSX\//.test(nome)||/(^|\/)\.DS_Store$/.test(nome))continue;
    if(fl&1)throw new Error("ZIP com senha não é suportado.");
    if(us>4e6)continue;
    ho=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true);raw=u.subarray(ho,ho+cs);
    if(mt===0)dados=raw;else if(mt===8)dados=await comp(raw,"d");else throw new Error("Método de compressão do ZIP não suportado.");
    out.push({nome:nome.replace(/^\/+/,"").replace(/\.\.\//g,""),dados:dados});
  }
  return out;
}
function importarZip(f){
  f.arrayBuffer().then(lerZip).then(function(fs){
    var r0=fs.length?fs[0].nome.split("/")[0]+"/":"",
        pr=fs.length&&fs.every(function(x){return x.nome.indexOf("/")>0&&x.nome.indexOf(r0)===0;})?r0:"",abas=[],imgs=[],ign=0;
    fs.forEach(function(x){
      var nome=x.nome.slice(pr.length),ex=(nome.split(".").pop()||"").toLowerCase();
      if(!nome)return;
      if(IMX.test(nome))imgs.push({nome:nome,url:"data:"+MIME[ex]+";base64,"+b64s(x.dados)});
      else if(EXT[ex]&&nome.indexOf(".")>=0)abas.push({tipo:EXT[ex],nome:nome,cod:new TextDecoder().decode(x.dados)});
      else ign++;
    });
    if(!abas.length&&!imgs.length){msg("Nada reconhecido","O ZIP não tem HTML, CSS, JS, imagens nem outros tipos suportados.");return;}
    confirmarSubst("O ZIP tem "+abas.length+" arquivo(s) de código e "+imgs.length+" imagem(ns)"+(ign?" ("+ign+" ignorado(s))":"")+".",function(){aplicar(abas,imgs,f.name.replace(/\.zip$/i,"").slice(0,40));toast("ZIP importado");});
  }).catch(function(e){msg("Não foi possível importar",e.message||"Arquivo inválido.");});
}
function gerarCodigo(img){
  var o={v:1,n:st.proj||"",a:st.abas.map(function(t){return {t:t.tipo,n:t.nome,c:t.cod};}),i:img?IM.map(function(m){return {n:m.nome,u:m.url};}):[]};
  return comp(new TextEncoder().encode(JSON.stringify(o)),"c").then(function(u){return "CW1:"+b64u(u);});
}
function lerCodigo(t){
  t=t.replace(/\s+/g,"");
  if(t.indexOf("CW1:")!==0||t.length>8e6)return Promise.reject(new Error("x"));
  return comp(unb64(t.slice(4)),"d").then(function(u){
    var o=JSON.parse(new TextDecoder().decode(u));
    if(!o||o.v!==1||!Array.isArray(o.a))throw new Error("x");
    return {nome:String(o.n||"").slice(0,40),abas:o.a.map(function(x){return {tipo:x.t,nome:x.n,cod:x.c};}),imgs:(o.i||[]).map(function(m){return {nome:m.n,url:m.u};})};
  });
}
function copiar(tx,ta){
  function fb(){ta.focus();ta.select();var ok=false;try{ok=document.execCommand("copy");}catch(e){}toast(ok?"Código copiado":"Selecione o texto e copie");}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(function(){toast("Código copiado");},fb);else fb();
}
function dlgCodigo(){
  if(fechaProj)fechaProj();
  var c=document.createElement("div");c.className="proj";
  c.innerHTML='<label class="chk"><input type="checkbox" id="pk-i" checked> Incluir imagens ('+IM.length+')</label><textarea id="pk-t" readonly rows="6" aria-label="Código do projeto"></textarea><p id="pk-n">Gerando…</p><button class="btn pri" id="pk-c">Copiar código</button>';
  var ta=c.querySelector("#pk-t"),ck=c.querySelector("#pk-i"),inf=c.querySelector("#pk-n");
  function gerar(){inf.textContent="Gerando…";gerarCodigo(ck.checked).then(function(t){ta.value=t;inf.textContent=Math.round(t.length/1024)+" KB de texto. Quem receber usa Projetos › Importar código.";}).catch(function(){inf.textContent="Este navegador não conseguiu gerar o código.";});}
  ck.onchange=gerar;c.querySelector("#pk-c").onclick=function(){copiar(ta.value,ta);};
  abrirDlg({titulo:"Compartilhar por código",texto:"Copie o código e envie para a outra pessoa.",corpo:c});gerar();
}
function dlgImportar(){
  if(fechaProj)fechaProj();
  var c=document.createElement("div"),ta=document.createElement("textarea");c.className="proj";
  ta.rows=6;ta.placeholder="Cole aqui o código (começa com CW1:)";ta.setAttribute("aria-label","Código do projeto");c.appendChild(ta);
  abrirDlg({titulo:"Importar código",texto:"Cole o código que recebeu.",corpo:c,ok:"Importar",aoOk:function(){
    lerCodigo(ta.value).then(function(r){confirmarSubst("O código tem "+r.abas.length+" aba(s) e "+r.imgs.length+" imagem(ns).",function(){aplicar(r.abas,r.imgs,r.nome);toast("Projeto importado");});}).catch(function(){msg("Código inválido","Confira se copiou o código inteiro, começando por CW1:.");});
  }});
  ta.focus();
}
$("proj").onclick=function(){abrirProj();};
document.addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.code==="KeyS"){e.preventDefault();if(!document.querySelector(".bk"))salvarProj(st.proj);}
  else if(e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyN"){e.preventDefault();if(!document.querySelector(".bk"))$("nova").click();}
});

$("impzip").onclick=function(){escolher(".zip,application/zip,application/x-zip-compressed",false,function(f){importarZip(f[0]);});};
