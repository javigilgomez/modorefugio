(function(){
  var TAG='modorefugio-21';
  function isAmazon(href){
    try{
      var u=new URL(href,location.href),h=u.hostname.toLowerCase();
      if(/(^|\.)amazon\.[a-z.]+$/.test(h)||/(^|\.)amzn\.(eu|to|com|asia)$/.test(h))return true;
      return u.searchParams.get('tag')===TAG;
    }catch(e){return false}
  }
  function asinFrom(href){var m=href.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?![A-Z0-9])/i);return m?m[1].toUpperCase():'';}
  function productName(a){
    var n=a.getAttribute('data-product')||'';
    if(!n){var box=a.closest('.pbox, .qpick, .gear-card, [data-product-box]');if(box){var h=box.querySelector('h3, h4, strong');if(h)n=h.textContent;}}
    if(!n)n=a.getAttribute('data-aff')||'';
    return (n||'').replace(/\s+/g,' ').trim().slice(0,100);
  }
  function placement(a){
    if(a.closest('.promo-bar'))return 'promo-bar';
    if(a.closest('.promo-home'))return 'home-block';
    if(a.closest('.qpick'))return 'quick-pick';
    if(a.closest('.pbox'))return 'product-box';
    if(a.closest('article, .prose, .prep, [data-page="article"]'))return 'article';
    if(a.closest('header'))return 'header';
    if(a.closest('footer'))return 'footer';
    return 'other';
  }
window.sessionUtm=window.sessionUtm||(function(){
 var KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'],STORE='session-utm',memory={};
 var saved={};
 try{saved=JSON.parse(sessionStorage.getItem(STORE)||'{}')||{};}catch(e){}
 if(saved&&typeof saved==='object')KEYS.forEach(function(k){if(saved[k])memory[k]=String(saved[k]);});
 try{
  var q=new URLSearchParams(location.search),fresh={},found=false;
  KEYS.forEach(function(k){var v=q.get(k);if(v){fresh[k]=v.slice(0,100);found=true;}});
  if(found){memory=fresh;try{sessionStorage.setItem(STORE,JSON.stringify(fresh));}catch(e){}}
 }catch(e){}
 return function(){return Object.assign({},memory);};
})();
  var last=0;
  function handle(e){
    try{
      var t=e.target;
      if(t&&t.nodeType===3)t=t.parentElement;
      var a=t&&t.closest&&t.closest('a[href]');
      if(!a||!isAmazon(a.href))return;
      if(e.type==='auxclick'&&e.button!==1)return;
      var now=Date.now();if(300>now-last)return;last=now;
      if(typeof window.gtag!=='function')return;
      var p={affiliate_network:'amazon',affiliate_tag:TAG,link_url:a.href,link_domain:new URL(a.href).hostname,asin:asinFrom(a.href),product_name:productName(a),page_path:location.pathname,link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,100),placement:placement(a),outbound:true,transport_type:'beacon'};
      window.gtag('event','clic_amazon',Object.assign({},p,{page_location:location.href},window.sessionUtm?window.sessionUtm():{}));
      window.gtag('event','affiliate_click',p);
    }catch(err){}
  }
  document.addEventListener('click',handle,true);
  document.addEventListener('auxclick',handle,true);
})();
