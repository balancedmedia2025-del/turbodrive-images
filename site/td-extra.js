/* TurboDrive site extras - loaded deferred from the theme. Edit here, purge jsDelivr; no theme edit needed. */
(function(){
  var base='https://cdn.jsdelivr.net/gh/balancedmedia2025-del/turbodrive-images@main/site/';
  var l=document.createElement('link');l.rel='stylesheet';l.href=base+'td-extra.css';document.head.appendChild(l);
  // first hero/lead photo: load first, others stay lazy
  try{var im=document.querySelector('#hero-slider img, .post-body img');if(im){im.loading='eager';im.setAttribute('fetchpriority','high');}}catch(e){}
  // lighter snow on phones / save-data
  try{var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||''))){var s=document.getElementById('td-snow');if(s)s.style.display='none';}}catch(e){}
})();
