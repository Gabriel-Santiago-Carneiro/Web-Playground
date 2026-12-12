var CDN=[
{n:"Tailwind CSS (Play CDN)",h:['<script src="https://cdn.tailwindcss.com/3.4.17"><\/script>']},
{n:"Bootstrap 5.3",h:['<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">'],b:['<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>']},
{n:"Chart.js 4",b:['<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"><\/script>']},
{n:"Alpine.js 3",h:['<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js"><\/script>']},
{n:"Lucide Icons",b:['<script src="https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js"><\/script>']}];
function injetar(l){
  var t=ativa();if(!t||t.tipo!=="html"){t=null;st.abas.forEach(function(x){if(!t&&x.tipo==="html")t=x;});}
  if(!t){msg("Sem aba HTML","Crie uma aba HTML para receber a biblioteca.");return;}
  var v=t.cod;function novo(x){return !(v.indexOf(/(?:src|href)="([^"]+)"/.exec(x)[1])>=0);}
  var hh=(l.h||[]).filter(novo),bb=(l.b||[]).filter(novo);
  if(!hh.length&&!bb.length){toast(l.n+" já está em "+t.nome);return;}
  if(hh.length)v=/<\/head>/i.test(v)?v.replace(/<\/head>/i,function(){return "  "+hh.join("\n  ")+"\n</head>";}):hh.join("\n")+"\n"+v;
  if(bb.length)v=/<\/body>/i.test(v)?v.replace(/<\/body>/i,function(){return "  "+bb.join("\n  ")+"\n</body>";}):v+"\n"+bb.join("\n")+"\n";
  if(t.id===st.ativa&&ED)ED.set(v);else{t.cod=v;delete H[t.id];salvar();}
  toast(l.n+" adicionada em "+t.nome);
}
function dlgCdn(){
  if(fechaProj)fechaProj();
  var c=document.createElement("div");c.className="proj";
  CDN.forEach(function(l){c.appendChild(linha(l.n,(l.h&&l.b?"<head> e <body>":l.h?"<head>":"<body>"),[["Inserir",function(){injetar(l);}]]));});
  fechaProj=abrirDlg({titulo:"Biblioteca de CDNs",texto:"Insere as tags no HTML ativo (ou no primeiro HTML). Nada é duplicado.",corpo:c});
}
$("cdn").onclick=dlgCdn;
