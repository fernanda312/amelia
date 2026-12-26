(function(){
  var manifest=null;
  function loadManifest(){if(!manifest)manifest=fetch('imgdata/manifest.json').then(function(r){return r.json();});return manifest;}
  function upgrade(img){
    var m=(img.getAttribute('data-orig')||'').match(/img\/(p\d\d|sale|dresses|bags|new|gifts|worn|eyewear)\.jpg/);if(!m||img.dataset.hi)return;img.dataset.hi='1';
    var n=m[1];
    loadManifest().then(function(man){
      var count=man[n];if(!count)return;
      var jobs=[];for(var k=0;k<count;k++)jobs.push(fetch('imgdata/'+n+'.'+k+'.txt').then(function(r){return r.text();}));
      return Promise.all(jobs).then(function(parts){var u='data:image/webp;base64,'+parts.join('');var pre=new Image();pre.onload=function(){img.src=u;};pre.src=u;});
    }).catch(function(){});
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);upgrade(e.target);}});},{rootMargin:'900px'});
  function scan(){document.querySelectorAll('img[data-orig]').forEach(function(img){io.observe(img);});}
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
  scan();
})();
