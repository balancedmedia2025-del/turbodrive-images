/* TurboDrive site extras - loaded deferred from the theme. Edit here, purge jsDelivr; no theme edit needed. */
(function(){
  var base='https://cdn.jsdelivr.net/gh/balancedmedia2025-del/turbodrive-images@main/site/';
  var l=document.createElement('link');l.rel='stylesheet';l.href=base+'td-extra.css';document.head.appendChild(l);
  try{var im=document.querySelector('#hero-slider img, .post-body img');if(im){im.loading='eager';im.setAttribute('fetchpriority','high');}}catch(e){}
  try{var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||''))){var s=document.getElementById('td-snow');if(s)s.style.display='none';}}catch(e){}


  /* ===== "Also read" box in the middle of every story (both sites) ===== */
  (function(){try{
    if(!/turbodriveindia\.com$/.test(location.hostname))return;
    var body=document.querySelector('.post-body');if(!body||document.getElementById('td-also'))return;
    var ps=[].slice.call(body.children).filter(function(e){return e.tagName==='P'&&e.textContent.trim().length>60;});
    if(ps.length<4)return;
    var en=/^en\./.test(location.hostname);
    var rel=document.querySelector('section.related');var label=rel&&rel.getAttribute('data-label');
    var here=location.pathname;
    var css=document.createElement('style');
    css.textContent='#td-also{margin:26px 0!important;padding:14px 16px!important;border:1px solid rgba(200,16,46,.45)!important;border-left:4px solid #c8102e!important;border-radius:12px!important;background:rgba(200,16,46,.06)!important;display:block!important}'+
      '#td-also p.t{font:700 13px/1.2 Poppins,Arial,sans-serif!important;letter-spacing:1.5px!important;color:#e0304a!important;margin:0 0 10px!important;text-transform:uppercase}'+
      '#td-also a{display:flex!important;flex-direction:row!important;gap:12px!important;align-items:center!important;text-decoration:none!important;color:inherit!important;padding:8px 0!important;margin:0!important;border:0!important;border-top:1px solid rgba(255,255,255,.08)!important;min-height:44px;background:none!important}'+
      '#td-also p.t+a{border-top:0!important}'+
      '#td-also a img{width:96px!important;height:58px!important;max-width:96px!important;min-width:96px!important;object-fit:cover!important;border-radius:8px!important;flex:0 0 96px!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;aspect-ratio:auto!important;background:#222}'+
      '#td-also a span{font-size:16px!important;line-height:1.45!important;font-weight:600!important;margin:0!important;flex:1 1 auto}#td-also a:hover span{color:#e0304a!important}'+
      '@media (max-width:600px){#td-also a img{width:84px!important;height:52px!important;max-width:84px!important;min-width:84px!important;flex-basis:84px!important}#td-also a span{font-size:15px!important}}';
    document.head.appendChild(css);
    function get(u){return fetch(u).then(function(r){return r.json();}).then(function(j){return (j.feed&&j.feed.entry)||[];}).catch(function(){return [];});}
    var base='/feeds/posts/default';
    Promise.all([label?get(base+'/-/'+encodeURIComponent(label)+'?alt=json&max-results=8'):Promise.resolve([]),get(base+'?alt=json&max-results=10')]).then(function(r){
      var seen={},out=[];
      r[0].concat(r[1]).forEach(function(e){
        var l=(e.link||[]).filter(function(x){return x.rel==='alternate';})[0];if(!l)return;
        var path=l.href.replace(/^https?:\/\/[^\/]+/,'').split('?')[0];
        if(path===here||seen[path])return;seen[path]=1;
        var th=e.media$thumbnail&&e.media$thumbnail.url;if(!th&&e.content){var mm=/<img[^>]+src=["']([^"']+)/i.exec(e.content.$t||'');if(mm)th=mm[1];}
        if(th)th=th.replace(/\/s72(-c)?\//,'/w240-h144-c/').replace(/=s72(-c)?$/,'=w240-h144-c');
        out.push({h:path,t:(e.title&&e.title.$t)||'',i:th});
      });
      out=out.slice(0,3);if(!out.length)return;
      var box=document.createElement('aside');box.id='td-also';box.setAttribute('aria-label',en?'Also read':'ഇതും വായിക്കൂ');
      var html='<p class="t">'+(en?'Also read':'ഇതും വായിക്കൂ')+'</p>';
      out.forEach(function(o){var d=document.createElement('div');d.textContent=o.t;
        html+='<a href="'+o.h+'">'+(o.i?'<img loading="lazy" alt="" onerror="this.remove()" src="'+o.i+'"/>':'')+'<span>'+d.innerHTML+'</span></a>';});
      box.innerHTML=html;
      var at=ps[Math.max(2,Math.floor(ps.length*0.45))]||ps[2];
      at.parentNode.insertBefore(box,at.nextSibling);
    });
  }catch(e){}})();


  /* ===== Follow pop-up: hide options that are not connected yet, add working ones ===== */
  (function(){try{
    var FOLLOW_URL='https://script.google.com/macros/s/AKfycbwLJhEgOSijeiJdlxhyNe6iPyR_vuT7Ep9vyqfhlcK27bgUepk4IlxQ3y3y1VWrrJnu5A/exec';   // the TurboDrive follow program's web-app link (.../exec) goes here
    var d=document.getElementById('follow-dlg');if(!d)return;
    var en=/^en\./.test(location.hostname);
    var f=d.querySelector('#follow-form'),sub=d.querySelector('.dlg-head p');
    [].forEach.call(d.querySelectorAll('.follow-opt[data-link=push]'),function(e){e.style.display='none';});
    if(!FOLLOW_URL){
      if(f)f.style.display='none';
      [].forEach.call(d.querySelectorAll('.follow-note,.follow-done'),function(e){e.style.display='none';});
      if(sub)sub.textContent=en?'Follow us for the latest car and bike news':'പുതിയ കാർ, ബൈക്ക് വാർത്തകൾക്ക് ഞങ്ങളെ ഫോളോ ചെയ്യൂ';
    }else if(f&&!f._td){
      f._td=1;
      if(sub)sub.textContent=en?'Get the day\'s new stories by email every evening at 7 PM':'ദിവസവും വൈകിട്ട് 7 മണിക്ക് പുതിയ വാർത്തകൾ ഇമെയിലിൽ';
      var inp=f.querySelector('input[type=email]'),btn=f.querySelector('button');
      if(inp)inp.placeholder=en?'Your email address':'നിങ്ങളുടെ ഇമെയിൽ വിലാസം';
      if(btn)btn.textContent=en?'Follow':'ഫോളോ';
      var hp=document.createElement('input');hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px';f.appendChild(hp);
      var note=d.querySelector('.follow-note');if(note)note.textContent=en?'Free · No spam · Unsubscribe anytime':'സൗജന്യം · സ്പാം ഇല്ല · എപ്പോൾ വേണമെങ്കിലും അൺസബ്സ്ക്രൈബ് ചെയ്യാം';
      var done=d.querySelector('.follow-done');
      f.addEventListener('submit',function(ev){
        ev.preventDefault();ev.stopImmediatePropagation();
        var em=(inp&&inp.value||'').trim();if(!em||(inp&&!inp.checkValidity()))return;
        if(btn){btn.disabled=true;btn.textContent='…';}
        var body=new URLSearchParams({email:em,lang:en?'en':'ml',page:location.pathname,website:hp.value});
        fetch(FOLLOW_URL,{method:'POST',mode:'no-cors',body:body}).then(function(){
          f.style.display='none';
          if(done){done.hidden=false;done.style.display='';done.textContent=en?'✅ Thank you! You are now following TurboDrive. New stories will reach your inbox every evening.':'✅ നന്ദി! നിങ്ങൾ TurboDrive ഫോളോ ചെയ്തു. ദിവസവും വൈകിട്ട് പുതിയ വാർത്തകൾ ഇമെയിലിൽ എത്തും.';}
          try{localStorage.setItem('td-followed','1');}catch(e){}
          try{if(window.gtag)gtag('event','follow_email',{lang:en?'en':'ml'});}catch(e){}
        }).catch(function(){if(btn){btn.disabled=false;btn.textContent=en?'Try again':'വീണ്ടും ശ്രമിക്കൂ';}});
      },true);
    }
    var list=d.querySelector('.follow-list');
    if(list&&!d.querySelector('[data-link=instagram]')){
      var a=document.createElement('a');a.className='follow-opt';a.setAttribute('data-link','instagram');
      a.href='https://www.instagram.com/turbodrive.in/';a.target='_blank';a.rel='noopener';
      a.innerHTML='<span class="ic" style="background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af)"><svg aria-hidden="true" fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="20"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></span><span><b>Instagram @turbodrive.in</b><small>'+(en?'Reels, launches and drive videos':'റീൽസ്, ലോഞ്ചുകൾ, ഡ്രൈവ് വീഡിയോകൾ')+'</small></span>';
      list.insertBefore(a,list.querySelector('.follow-opt'));
    }
    var bar=document.querySelector('#follow-bar .msg small');
    if(bar)bar.textContent=FOLLOW_URL?(en?'Get the day\'s new stories by email every evening':'ദിവസവും വൈകിട്ട് പുതിയ വാർത്തകൾ ഇമെയിലിൽ'):(en?'Follow TurboDrive on Instagram':'Instagram-ൽ TurboDrive ഫോളോ ചെയ്യൂ');
  }catch(e){}})();

  /* ===== New Year fireworks: 31 Dec 2026 8:00 PM IST -> 1 Jan 2027 11:59 PM IST (test: add #fw-test to URL) ===== */
  var FW_START=Date.parse('2026-12-31T20:00:00+05:30'), FW_END=Date.parse('2027-01-01T23:59:59+05:30');
  var now=Date.now(), test=/fw-test/.test(location.hash);
  if(!test && (now<FW_START||now>FW_END)) return;
  try{if(sessionStorage.getItem('td-fw-off'))return;}catch(e){}

  // greeting ribbon -> New Year text
  var rb=document.getElementById('td-xmas');
  if(rb){var b=rb.querySelector('b');if(b){b.textContent='Happy New Year 2027';}
    rb.style.background='linear-gradient(90deg,#1a0b3d,#c8102e,#1a0b3d)';
    var tn=[].slice.call(rb.childNodes).filter(function(n){return n.nodeType===3;});
    if(tn[0])tn[0].textContent='\uD83C\uDF86 ';
    if(tn[1])tn[1].textContent=' from TurboDrive India \uD83C\uDF89';}
  var st=document.createElement('style');
  st.textContent='@media (max-width:600px){#td-xmas b::before{content:"\\1F386  "!important}#td-xmas b::after{content:" \\1F389"!important}}#td-ny{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%) scale(.3);opacity:0;z-index:9999;text-align:center;padding:26px 44px 22px;border-radius:22px;background:radial-gradient(circle at 50% 0,rgba(200,16,46,.55),rgba(10,6,30,.92) 70%);border:1px solid rgba(255,210,63,.55);box-shadow:0 0 40px rgba(255,210,63,.35),0 20px 60px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.2,1.6,.4,1),opacity .5s;font-family:Poppins,Arial,sans-serif;pointer-events:auto;width:max-content;max-width:92vw;box-sizing:border-box}#td-ny .h,#td-ny .y{white-space:nowrap}#td-ny.on{transform:translate(-50%,-50%) scale(1);opacity:1}#td-ny .y{font-size:15px;letter-spacing:6px;color:#ffd23f;font-weight:700}#td-ny .h{font-size:44px;line-height:1.1;font-weight:800;margin:6px 0 4px;background:linear-gradient(90deg,#ffd23f,#fff6c2,#ff9f1c,#ffd23f);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:tdsh 2.5s linear infinite}#td-ny .n{font-size:64px;font-weight:900;color:#fff;text-shadow:0 0 18px #ff3b3b,0 0 36px #c8102e;line-height:1}#td-ny .f{margin-top:10px;font-size:14px;color:#ddd;letter-spacing:1px}#td-ny button{position:absolute;top:6px;right:10px;background:none;border:0;color:#bbb;font-size:22px;cursor:pointer;padding:6px}@keyframes tdsh{to{background-position:200% center}}@media (max-width:600px){#td-ny{padding:20px 18px 18px;width:86vw}#td-ny .h{font-size:30px}#td-ny .n{font-size:48px}#td-ny .y{font-size:12px}}#td-fw{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9998}';
  document.head.appendChild(st);

  var cv=document.createElement('canvas');cv.id='td-fw';document.body.appendChild(cv);
  var x=cv.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,2),mob=innerWidth<600;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  var COLS=['#ff3b3b','#ffd23f','#3bf0ff','#ff5ce1','#7cff6b','#ffffff','#ff9f1c','#b388ff'];
  var rockets=[],parts=[],conf=[];
  function rnd(a,b){return a+Math.random()*(b-a);}
  function launch(){rockets.push({x:rnd(W*.15,W*.85),y:H,vx:rnd(-.6,.6),vy:-rnd(H*.0105,H*.0135)-6,ty:rnd(H*.12,H*.45),c:COLS[Math.random()*COLS.length|0]});}
  function burst(r){var n=mob?70:120,c2=COLS[Math.random()*COLS.length|0],ring=Math.random()<.35;
    for(var i=0;i<n;i++){var a=Math.PI*2*i/n,s=ring?5.2:rnd(1.5,6.8);
      parts.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(70,105),max:105,c:Math.random()<.5?r.c:c2,sp:Math.random()<.25});}}
  function confetti(){var n=mob?70:140;for(var i=0;i<n;i++)conf.push({x:W/2+rnd(-40,40),y:H*.35,vx:rnd(-9,9),vy:rnd(-12,-3),r:rnd(0,6.28),vr:rnd(-.3,.3),w:rnd(5,9),h:rnd(8,14),c:COLS[i%COLS.length],life:160});}
  var running=true,last=0,next=0,shows=0,t0=performance.now(),SHOW=test?60000:45000;
  function frame(t){
    if(!running)return;
    x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,0,W,H);
    x.globalCompositeOperation='lighter';
    if(t>next&&t-t0<SHOW){launch();if(Math.random()<.4)launch();next=t+rnd(500,1300);}
    for(var i=rockets.length-1;i>=0;i--){var r=rockets[i];r.x+=r.vx;r.y+=r.vy;r.vy+=.12;
      x.fillStyle=r.c;x.beginPath();x.arc(r.x,r.y,2.2,0,6.28);x.fill();
      x.fillStyle='rgba(255,220,150,.5)';x.fillRect(r.x-1,r.y+3,2,8);
      if(r.y<=r.ty||r.vy>=0){burst(r);rockets.splice(i,1);}}
    for(i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.045;p.life--;
      var al=Math.max(p.life/p.max,0);if(p.sp&&Math.random()<.3)al*=.3;
      x.globalAlpha=al*.25;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,6,0,6.28);x.fill();x.globalAlpha=al;x.beginPath();x.arc(p.x,p.y,2.6,0,6.28);x.fill();
      if(p.life<=0)parts.splice(i,1);}
    x.globalAlpha=1;x.globalCompositeOperation='source-over';
    for(i=conf.length-1;i>=0;i--){var f=conf[i];f.x+=f.vx;f.y+=f.vy;f.vx*=.98;f.vy=f.vy*.98+.22;f.r+=f.vr;f.life--;
      x.save();x.translate(f.x,f.y);x.rotate(f.r);x.globalAlpha=Math.min(1,f.life/40);x.fillStyle=f.c;x.fillRect(-f.w/2,-f.h/2,f.w,f.h*Math.abs(Math.cos(f.r*2)));x.restore();
      if(f.life<=0||f.y>H+20)conf.splice(i,1);}
    x.globalAlpha=1;
    if(t-t0>SHOW&&!rockets.length&&!parts.length&&!conf.length){cv.remove();running=false;return;}
    requestAnimationFrame(frame);}
  function banner(){try{if(sessionStorage.getItem('td-ny-seen')&&!test)return;sessionStorage.setItem('td-ny-seen','1');}catch(e){}
    var d=document.createElement('div');d.id='td-ny';d.className='notranslate';d.setAttribute('translate','no');
    d.innerHTML='<button aria-label="Close">\u00d7</button><div class="y">\u2728 CHEERS TO \u2728</div><div class="h">Happy New Year</div><div class="n">2027</div><div class="f">from TurboDrive India \uD83C\uDF89</div>';
    document.body.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
    function hide(){d.classList.remove('on');setTimeout(function(){d.remove();},700);}
    d.querySelector('button').onclick=hide;setTimeout(hide,8000);}
  function start(){banner();confetti();for(var k=0;k<(mob?3:5);k++)setTimeout(launch,k*220);requestAnimationFrame(frame);}
  document.addEventListener('visibilitychange',function(){if(document.hidden){running=false;}else if(cv.isConnected&&!running){running=true;requestAnimationFrame(frame);}});
  if(document.readyState==='complete')setTimeout(start,600);else addEventListener('load',function(){setTimeout(start,600);});
})();
