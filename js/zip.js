var TAB=null;
function crc32(d){
  if(!TAB){TAB=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;TAB[n]=c>>>0;}}
  var r=0xFFFFFFFF;for(var i=0;i<d.length;i++)r=TAB[(r^d[i])&255]^(r>>>8);
  return (r^0xFFFFFFFF)>>>0;
}
function arquivos(){
  var vistos={},out=[];
  function limpo(n){return n.replace(/[\\:*?"<>|]/g,"_").replace(/^\/+/,"").replace(/\.\.\//g,"").trim();}
  function unico(nome,ext){
    if(vistos[nome.toLowerCase()]){
      var b=nome,x="",i=2;
      if(ext&&nome.slice(-ext.length).toLowerCase()===ext){b=nome.slice(0,-ext.length);x=ext;}
      while(vistos[(b+" ("+i+")"+x).toLowerCase()])i++;nome=b+" ("+i+")"+x;
    }
    vistos[nome.toLowerCase()]=1;return nome;
  }
  st.abas.forEach(function(t){
    var nome=limpo(t.nome)||"arquivo",ext="."+TIPOS[t.tipo].ext;
    if(nome.slice(-ext.length).toLowerCase()!==ext)nome+=ext;
    out.push({nome:unico(nome,ext),cod:t.cod});
  });
  IM.forEach(function(m){
    var s=atob(m.url.split(",")[1]),u=new Uint8Array(s.length),i;
    for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
    out.push({nome:unico(limpo(m.nome)||"imagem",""),bin:u});
  });
  return out;
}
function zipManual(fs){
  var enc=new TextEncoder(),parts=[],cd=[],off=0;
  fs.forEach(function(t){
    var n=enc.encode(t.nome),d=t.bin||enc.encode(t.cod),c=crc32(d);
    var h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);
    h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,n.length,true);
    parts.push(h.buffer,n,d);
    var e=new DataView(new ArrayBuffer(46));
    e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(14,0x21,true);
    e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,n.length,true);e.setUint32(42,off,true);
    cd.push(e.buffer,n);off+=30+n.length+d.length;
  });
  var tam=0;cd.forEach(function(x){tam+=x.byteLength;});
  var f=new DataView(new ArrayBuffer(22));
  f.setUint32(0,0x06054b50,true);f.setUint16(8,fs.length,true);f.setUint16(10,fs.length,true);f.setUint32(12,tam,true);f.setUint32(16,off,true);
  return new Blob(parts.concat(cd,[f.buffer]),{type:"application/zip"});
}
var jzPronto=null;
function carregarJSZip(){
  if(window.JSZip)return Promise.resolve();
  if(jzPronto)return jzPronto;
  jzPronto=new Promise(function(ok,err){var s=document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
    s.onload=ok;s.onerror=function(){jzPronto=null;err(new Error("JSZip indisponível"));};document.head.appendChild(s);});
  return jzPronto;
}
function baixar(blob,ext){
  var u=URL.createObjectURL(blob),l=document.createElement("a");
  l.href=u;l.download=(st.proj||"projeto").replace(/[^\w.\- ]+/g,"_")+"."+(ext||"zip");l.style.display="none";document.body.appendChild(l);l.click();document.body.removeChild(l);
  setTimeout(function(){URL.revokeObjectURL(u);},4000);
}
function baixarZip(){
  if(!st.abas.length&&!IM.length){dialogo({titulo:"Nada para baixar",texto:"Crie uma aba primeiro.",ok:"Entendi",aoOk:function(){}});return;}
  var fs=arquivos();
  carregarJSZip().then(function(){
    var z=new window.JSZip();fs.forEach(function(f){z.file(f.nome,f.bin||f.cod);});
    return z.generateAsync({type:"blob"});
  }).catch(function(){return zipManual(fs);}).then(baixar);
}
$("zip").onclick=baixarZip;
carregarJSZip().catch(function(){});
