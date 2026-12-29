/* Meta Pixel com consentimento (LGPD). Preencha PIXEL_ID com o ID do pixel "Avaliacao". Vazio = nada carrega e nenhum aviso aparece. */
(function(){
  var PIXEL_ID = "1475189748105343";
  var PRECO = 147;
  var KEY = "consent_ads_av";
  function ev(n,p){ if(window.fbq) fbq('track',n,p||{}); }
  function loadPixel(){
    if(!PIXEL_ID || window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID); fbq('track','PageView');
    var path = location.pathname;
    if(/app\.html$/.test(path)){
      // volta do Mercado Pago com pagamento aprovado
      if(/[?&](collection_status|status)=approved/.test(location.search)){
        var k='av_purchase_sent'; if(!sessionStorage.getItem(k)){ sessionStorage.setItem(k,'1'); var m=location.search.match(/[?&]external_reference=([0-9a-f-]{36})/); if(window.fbq) fbq('track','Purchase',{value:PRECO,currency:'BRL',content_name:'Avaliacao Dra Patricia'},m?{eventID:'pur_'+m[1]}:{}); }
      }
      document.addEventListener('click',function(e){ if(e.target && e.target.id==='pagar') ev('InitiateCheckout',{value:PRECO,currency:'BRL',content_name:'Avaliacao Dra Patricia'}); });
    } else {
      ev('ViewContent',{content_name:'Avaliacao Dra Patricia',value:PRECO,currency:'BRL'});
      document.querySelectorAll('a[href*="app.html"]').forEach(function(a){ a.addEventListener('click',function(){ ev('Lead',{content_name:'Avaliacao Dra Patricia'}); }); });
    }
  }
  function banner(){
    var d=document.createElement('div'); d.setAttribute('role','dialog');
    d.style.cssText='position:fixed;left:10px;right:10px;bottom:12px;z-index:9999;background:#12362C;color:#f7f3ea;border:1px solid #EBD197;border-radius:12px;padding:10px 12px;font:13px/1.4 system-ui,Arial,sans-serif;max-width:560px;margin:auto;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    d.innerHTML='Usamos cookies de publicidade para medir anúncios. <a href="privacidade.html" style="color:#EBD197">Privacidade</a><div style="margin-top:8px;display:flex;gap:8px"><button id="ck-ok" style="background:#EBD197;color:#12362C;border:0;border-radius:8px;padding:6px 16px;font-weight:700;cursor:pointer">Aceitar</button><button id="ck-no" style="background:transparent;color:#f7f3ea;border:1px solid #6b8077;border-radius:8px;padding:6px 16px;cursor:pointer">Recusar</button></div>';
    document.body.appendChild(d);
    d.querySelector('#ck-ok').onclick=function(){localStorage.setItem(KEY,'1');d.remove();loadPixel();};
    d.querySelector('#ck-no').onclick=function(){localStorage.setItem(KEY,'0');d.remove();};
  }
  document.addEventListener('DOMContentLoaded',function(){
    if(!PIXEL_ID) return;
    var c=localStorage.getItem(KEY);
    if(c==='1') loadPixel(); else if(c===null) banner();
  });
})();
