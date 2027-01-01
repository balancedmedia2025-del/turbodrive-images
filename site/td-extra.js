/* TurboDrive site extras - loaded deferred from the theme. Edit here, purge jsDelivr; no theme edit needed. */
(function(){
  var base='https://alerts.turbodriveindia.com/site/';
  var l=document.createElement('link');l.rel='stylesheet';l.href=base+'td-extra.css';document.head.appendChild(l);
  try{var im=document.querySelector('#hero-slider img, .post-body img');if(im){im.loading='eager';im.setAttribute('fetchpriority','high');}}catch(e){}
  try{var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||''))){var s=document.getElementById('td-snow');if(s)s.style.display='none';}}catch(e){}


  /* ===== "Also read" box in the middle of every story (both sites) ===== */
  (function(){try{
    if(!/turbodriveindia\.com$/.test(location.hostname))return;
    var body=document.querySelector('.post-body');if(!body||/^\/p\//.test(location.pathname)||document.getElementById('td-also'))return;
    var ps=[].slice.call(body.querySelectorAll('p')).filter(function(e){return e.textContent.trim().length>60&&!e.closest('figure,table,aside,blockquote,#td-qa,.td-video');});
    if(ps.length<3)return;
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
      var box=document.createElement('aside');box.id='td-also';box.setAttribute('aria-label','Also read');
      var html='<p class="t">'+('Also read')+'</p>';
      out.forEach(function(o){var d=document.createElement('div');d.textContent=o.t;
        html+='<a href="'+o.h+'">'+(o.i?'<img loading="lazy" alt="" onerror="this.remove()" src="'+o.i+'"/>':'')+'<span>'+d.innerHTML+'</span></a>';});
      box.innerHTML=html;
      var at=ps[Math.max(1,Math.floor(ps.length*0.45))]||ps[1];
      at.parentNode.insertBefore(box,at.nextSibling);
    });
  }catch(e){}})();


  /* ===== Follow pop-up: hide options that are not connected yet, add working ones ===== */
  (function(){try{
    var FOLLOW_URL='https://script.google.com/macros/s/AKfycbwLJhEgOSijeiJdlxhyNe6iPyR_vuT7Ep9vyqfhlcK27bgUepk4IlxQ3y3y1VWrrJnu5A/exec';   // the TurboDrive follow program's web-app link (.../exec) goes here
    var d=document.getElementById('follow-dlg');if(!d)return;
    var en=/^en\./.test(location.hostname);
    function tdCloseFollow(){try{
      var x=d.querySelector('.dlg-close,[data-close],[aria-label=Close],[aria-label=close],.close,button[title=Close]');
      if(x){x.click();}
      if(d.close){try{d.close();}catch(e){}}
      d.classList.remove('open','show','active');d.removeAttribute('open');
      var fb=document.getElementById('follow-bar');if(fb)fb.style.display='none';
    }catch(e){}}
    try{if(localStorage.getItem('td-followed')){var fb0=document.getElementById('follow-bar');if(fb0)fb0.style.display='none';}}catch(e){}
    var f=d.querySelector('#follow-form'),sub=d.querySelector('.dlg-head p');
    [].forEach.call(d.querySelectorAll('.follow-opt[data-link=push]'),function(e){e.style.display='none';});
    if(!FOLLOW_URL){
      if(f)f.style.display='none';
      [].forEach.call(d.querySelectorAll('.follow-note,.follow-done'),function(e){e.style.display='none';});
      if(sub)sub.textContent='Follow us for the latest car and bike news';
    }else if(f&&!f._td){
      f._td=1;
      if(sub)sub.textContent='Get the day\'s new stories by email every evening at 7 PM';
      var inp=f.querySelector('input[type=email]'),btn=f.querySelector('button');
      if(inp)inp.placeholder='Your email address';
      if(btn)btn.textContent='Follow';
      var hp=document.createElement('input');hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px';f.appendChild(hp);
      var note=d.querySelector('.follow-note');if(note)note.textContent='Free · No spam · Unsubscribe anytime';
      var done=d.querySelector('.follow-done');
      f.addEventListener('submit',function(ev){
        ev.preventDefault();ev.stopImmediatePropagation();
        var em=(inp&&inp.value||'').trim();if(!em||(inp&&!inp.checkValidity()))return;
        if(btn){btn.disabled=true;btn.textContent='…';}
        var body=new URLSearchParams({email:em,lang:en?'en':'ml',page:location.pathname,website:hp.value});
        var sent=false;try{sent=navigator.sendBeacon&&navigator.sendBeacon(FOLLOW_URL,body);}catch(e){}
        if(!sent)fetch(FOLLOW_URL,{method:'POST',mode:'no-cors',keepalive:true,body:body}).catch(function(){});
        Promise.resolve().then(function(){
          f.style.display='none';
          if(done){done.hidden=false;done.style.display='';done.textContent='✅ Thank you! You are now following TurboDrive. New stories will reach your inbox every evening.';}
          try{localStorage.setItem('td-followed','1');}catch(e){}
          try{if(window.gtag)gtag('event','follow_email',{lang:en?'en':'ml'});}catch(e){}
          setTimeout(tdCloseFollow,3000);   // close the pop-up by itself after the thank-you
        }).catch(function(){if(btn){btn.disabled=false;btn.textContent='Try again';}});
      },true);
    }
    var list=d.querySelector('.follow-list');
    if(list&&!d.querySelector('[data-link=instagram]')){
      var a=document.createElement('a');a.className='follow-opt';a.setAttribute('data-link','instagram');
      a.href='https://www.instagram.com/turbodrive.in/';a.target='_blank';a.rel='noopener';
      a.innerHTML='<span class="ic" style="background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af)"><svg aria-hidden="true" fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="20"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></span><span><b>Instagram @turbodrive.in</b><small>'+('Reels, launches and drive videos')+'</small></span>';
      list.insertBefore(a,list.querySelector('.follow-opt'));
    }
    var bar=document.querySelector('#follow-bar .msg small');
    if(bar)bar.textContent=FOLLOW_URL?('Get the day\'s new stories by email every evening'):('Follow TurboDrive on Instagram');
  }catch(e){}})();


  /* ===== TurboDrive Community: Join + Profile (reader accounts) ===== */
  (function(){try{
    var API='https://script.google.com/macros/s/AKfycbwLJhEgOSijeiJdlxhyNe6iPyR_vuT7Ep9vyqfhlcK27bgUepk4IlxQ3y3y1VWrrJnu5A/exec';
    var GOOGLE_CLIENT_ID='897661341890-b54kge6lt76iu26t55d0slfg7cvuc9av.apps.googleusercontent.com';   // switches the whole Join/Profile feature on
    if(!GOOGLE_CLIENT_ID||!/turbodriveindia\.com$/.test(location.hostname))return;
    var en=/^en\./.test(location.hostname);
    var T=true?{join:'Join',profile:'Profile',jt:'Join TurboDrive',js:'Free TurboDrive account, in one tap',p1:'Only the news you like, by email',p2:'Exclusive offers on the car or bike you plan to buy',p3:'Road trips, off-road sessions and test-drive invites',or:'or',email:'Your email',name:'Your name (optional)',jbtn:'Join with email',consent:'I agree to the TurboDrive <a href="/p/privacy-policy.html" target="_blank">Privacy Policy</a>. TurboDrive may email me news and offers.',note:'No password · Delete your account anytime',needc:'Please tick the consent box first.',exists:'This email is already a member. Please use Continue with Google.',err:'Something went wrong. Please try again.',welcome:'Welcome',about:'Tell us a little about you (optional)',nm:'Name',dist:'District',ints:'Interests',veh:'Your current vehicle',vehph:'e.g. Maruti Swift 2019',plan:'Planning to buy?',model:'Which model?',modelph:'e.g. Hyundai Creta EV',when:'When?',budget:'Budget',lang:'Email language',save:'Save',saved:'✅ Saved',out:'Sign out',del:'Delete my account',del2:'Tap again to delete permanently',deleted:'Your account has been deleted.',choose:'Choose'}
      :{join:'ചേരൂ',profile:'പ്രൊഫൈൽ',jt:'TurboDrive-ൽ ചേരൂ',js:'സൗജന്യ TurboDrive അക്കൗണ്ട് – ഒറ്റ ടാപ്പിൽ',p1:'നിങ്ങൾക്ക് ഇഷ്ടമുള്ള വാർത്തകൾ മാത്രം ഇമെയിലിൽ',p2:'വാങ്ങാൻ പ്ലാനുള്ള വാഹനത്തിന് എക്സ്ക്ലൂസീവ് ഓഫറുകൾ',p3:'റോഡ് ട്രിപ്പുകൾ, ഓഫ്-റോഡ് സെഷനുകൾ, ടെസ്റ്റ് ഡ്രൈവ് ക്ഷണങ്ങൾ',or:'അല്ലെങ്കിൽ',email:'നിങ്ങളുടെ ഇമെയിൽ',name:'പേര് (ഐച്ഛികം)',jbtn:'ഇമെയിൽ ഉപയോഗിച്ച് ചേരൂ',consent:'TurboDrive-ന്റെ <a href="/p/privacy-policy.html" target="_blank">Privacy Policy</a> അംഗീകരിക്കുന്നു. വാർത്തകളും ഓഫറുകളും ഇമെയിലിൽ അയയ്ക്കാം.',note:'പാസ്‌വേഡ് വേണ്ട · എപ്പോൾ വേണമെങ്കിലും അക്കൗണ്ട് ഡിലീറ്റ് ചെയ്യാം',needc:'ആദ്യം സമ്മതം ടിക്ക് ചെയ്യൂ.',exists:'ഈ ഇമെയിൽ ഇതിനകം അംഗമാണ്. Continue with Google ഉപയോഗിക്കൂ.',err:'എന്തോ പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കൂ.',welcome:'സ്വാഗതം',about:'നിങ്ങളെക്കുറിച്ച് കുറച്ച് പറയൂ (ഐച്ഛികം)',nm:'പേര്',dist:'ജില്ല',ints:'താൽപ്പര്യങ്ങൾ',veh:'ഇപ്പോഴത്തെ വാഹനം',vehph:'ഉദാ: Maruti Swift 2019',plan:'പുതിയ വാഹനം വാങ്ങാൻ പ്ലാനുണ്ടോ?',model:'ഏത് മോഡൽ?',modelph:'ഉദാ: Hyundai Creta EV',when:'എപ്പോൾ?',budget:'ബജറ്റ്',lang:'ഇമെയിൽ ഭാഷ',save:'സേവ് ചെയ്യൂ',saved:'✅ സേവ് ചെയ്തു',out:'സൈൻ ഔട്ട്',del:'അക്കൗണ്ട് ഡിലീറ്റ് ചെയ്യുക',del2:'സ്ഥിരമായി ഡിലീറ്റ് ചെയ്യാൻ വീണ്ടും ടാപ്പ് ചെയ്യൂ',deleted:'നിങ്ങളുടെ അക്കൗണ്ട് ഡിലീറ്റ് ചെയ്തു.',choose:'തിരഞ്ഞെടുക്കൂ'};
    var DIST=['Thiruvananthapuram','Kollam','Pathanamthitta','Alappuzha','Kottayam','Idukki','Ernakulam','Thrissur','Palakkad','Malappuram','Kozhikode','Wayanad','Kannur','Kasaragod','Outside Kerala','Outside India'];
    var INTS=['Cars','Bikes','EV','Reviews','Launches','Motorsport','Road trips','Off-road'];
    var PT=['SUV','Hatchback','Sedan','MPV','EV','Bike','Scooter','None'],PW=['Within 3 months','3–6 months','6–12 months','Just looking'],PB=['Under ₹5L','₹5–10L','₹10–15L','₹15–25L','₹25L+'];
    function store(v){try{if(v){localStorage.setItem('td-acct',JSON.stringify(v));if(v.s){localStorage.setItem('td-followed','1');var fb=document.getElementById('follow-bar');if(fb)fb.style.display='none';}}else localStorage.removeItem('td-acct');}catch(e){}}
    try{var a0=JSON.parse(localStorage.getItem('td-acct')||'null');if(a0&&a0.s){localStorage.setItem('td-followed','1');var fb1=document.getElementById('follow-bar');if(fb1)fb1.style.display='none';}}catch(e){}
    function load(){try{return JSON.parse(localStorage.getItem('td-acct')||'null');}catch(e){return null;}}
    function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML;}
    function api(b){return fetch(API,{method:'POST',body:JSON.stringify(b)}).then(function(r){return r.json();});}
    var css=document.createElement('style');
    css.textContent='.td-acct-btn{position:relative;}.td-dot{position:absolute;top:5px;right:5px;width:9px;height:9px;border-radius:50%;background:#e0283f;border:2px solid #141414}.td-acct-btn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px;border-radius:10px;border:1px solid #3a3a3a;background:#141414;color:#eee;font:600 14px/1 Poppins,Arial,sans-serif;cursor:pointer;margin-right:8px;white-space:nowrap}.td-acct-btn img,.td-acct-btn i{width:24px;height:24px;border-radius:50%;object-fit:cover;flex:none;display:grid;place-items:center;font-style:normal;font-size:12px;background:#c8102e;color:#fff}'+
    '#td-acct{border:1px solid #2a2a2a;border-radius:16px;background:#121212;color:#eee;padding:0;width:min(440px,94vw);max-height:92vh;overflow:auto;box-shadow:0 20px 60px #000}#td-acct::backdrop{background:rgba(0,0,0,.65)}'+
    '#td-acct .w{padding:22px}#td-acct .x{position:sticky;top:0;float:right;margin:-8px -8px 0 0;background:none;border:0;color:#aaa;font-size:26px;cursor:pointer;width:44px;height:44px}#td-acct h3{font-size:22px;margin:0 0 4px;color:#fff}#td-acct .s{color:#aaa;font-size:14px;margin:0 0 14px}'+
    '#td-acct .pk{display:flex;gap:10px;align-items:center;font-size:14px;margin:8px 0;color:#ddd}#td-acct .pk b{width:30px;height:30px;border-radius:9px;background:#1e1e1e;display:grid;place-items:center;flex:none}'+
    '#td-acct .or{display:flex;align-items:center;gap:10px;color:#777;font-size:13px;margin:14px 0 8px}#td-acct .or:before,#td-acct .or:after{content:"";flex:1;height:1px;background:#2a2a2a}'+
    '#td-acct input[type=text],#td-acct input[type=email],#td-acct select{width:100%;box-sizing:border-box;height:46px;border-radius:10px;border:1px solid #333;background:#1a1a1a;color:#eee;padding:0 12px;font-size:16px;margin:6px 0 0}'+
    '#td-acct .btn{display:block;width:100%;height:48px;border:0;border-radius:11px;background:#c8102e;color:#fff;font:700 16px Poppins,Arial,sans-serif;cursor:pointer;margin-top:10px}#td-acct .btn:disabled{opacity:.6}'+
    '#td-acct .ck{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:#bbb;margin-top:14px;line-height:1.5}#td-acct .ck input{width:20px;height:20px;margin:1px 0 0;accent-color:#c8102e;flex:none}#td-acct .ck a{color:#ff6b7d}'+
    '#td-acct .nt{text-align:center;color:#777;font-size:12px;margin-top:12px}#td-acct .msg{min-height:18px;font-size:13px;margin-top:10px;color:#ff8a98}#td-acct .msg.ok{color:#7ddc9a}'+
    '#td-acct .lb{font-weight:700;font-size:13px;color:#bbb;margin-top:16px}#td-acct .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#td-acct .ch button{min-height:38px;padding:0 14px;border-radius:20px;border:1px solid #333;background:none;color:#ddd;font-size:14px;cursor:pointer}#td-acct .ch button.on{background:rgba(200,16,46,.22);border-color:#c8102e;color:#fff}'+
    '#td-acct .me{display:flex;gap:12px;align-items:center;margin-bottom:6px}#td-acct .me img,#td-acct .me i{width:52px;height:52px;border-radius:50%;object-fit:cover;background:#c8102e;display:grid;place-items:center;font:700 20px Arial;color:#fff;font-style:normal;flex:none}'+
    '#td-acct .lk{display:flex;justify-content:space-between;margin-top:16px;font-size:13px}#td-acct .lk button{background:none;border:0;color:#999;text-decoration:underline;cursor:pointer;padding:8px 0;font-size:13px}#td-acct .lk .dl{color:#ff6b7d}'+
    '#td-acct .td-row{display:flex;gap:8px;align-items:stretch}#td-acct .td-row input{flex:1;min-width:0;margin:0!important}#td-acct .td-row .btn{width:auto!important;margin:0!important;padding:0 20px;flex:none}'+
    '#td-gbtn{display:flex;justify-content:center;min-height:44px;margin-top:6px}.td-join-link{display:block;text-align:center;margin-top:12px;color:#ff6b7d;font-weight:600;font-size:14px;cursor:pointer}'+
    '#td-gbtn iframe{color-scheme:normal!important}'+
    '#td-acct .cd-top{margin:-22px -22px 0;padding:22px 22px 18px;background:linear-gradient(135deg,#3a0711,#121212 70%);border-bottom:1px solid #2a2a2a;border-radius:16px 16px 0 0}#td-acct .cd-av{width:72px;height:72px;border-radius:50%;object-fit:cover;background:#c8102e;display:grid;place-items:center;font:700 28px Arial;color:#fff;border:3px solid #c8102e;font-style:normal}'+
    '#td-acct .cd-nm{font:700 22px/1.2 Poppins,Arial,sans-serif;color:#fff;margin:12px 0 2px}#td-acct .cd-em{color:#aaa;font-size:13px}#td-acct .cd-badge{display:inline-flex;gap:6px;align-items:center;margin-top:10px;padding:5px 10px;border-radius:20px;background:rgba(200,16,46,.18);border:1px solid rgba(200,16,46,.5);color:#ffb3bd;font:600 12px Arial;letter-spacing:.5px}'+
    '#td-acct .cd-row{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #222}#td-acct .cd-row b{width:34px;height:34px;border-radius:10px;background:#1c1c1c;display:grid;place-items:center;flex:none;font-weight:400}#td-acct .cd-k{color:#888;font-size:12px;text-transform:uppercase;letter-spacing:1px}#td-acct .cd-v{color:#eee;font-size:15px;margin-top:2px;line-height:1.45}#td-acct .cd-v.e{color:#ff6b7d;cursor:pointer}'+
    '#td-acct .cd-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}#td-acct .cd-tags span{padding:4px 10px;border-radius:14px;background:#1e1e1e;border:1px solid #333;font-size:13px}#td-acct .cd-offer{margin-top:14px;padding:12px 14px;border-radius:12px;background:rgba(200,16,46,.08);border:1px dashed rgba(200,16,46,.5);font-size:13px;color:#ddd;line-height:1.5}'+
    '#td-acct .btn2{display:block;width:100%;height:46px;border-radius:11px;border:1px solid #3a3a3a;background:none;color:#eee;font:600 15px Poppins,Arial,sans-serif;cursor:pointer;margin-top:10px}'+
    '@media (min-width:601px){.head-tools input{width:290px!important;min-width:0!important;flex:0 1 290px!important}.td-acct-btn{height:32px;border-radius:8px;font-size:13px;padding:0 12px;margin-right:6px}.td-acct-btn img,.td-acct-btn i{width:20px;height:20px}}'+
    '@media (max-width:600px){.td-acct-btn span{display:none}.td-acct-btn{padding:0 10px;margin-right:6px}}';
    document.head.appendChild(css);
    var dlg=document.createElement('dialog');dlg.id='td-acct';dlg.className='notranslate';document.body.appendChild(dlg);
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    var btn=document.createElement('button');btn.type='button';btn.className='td-acct-btn';
    var fb=document.querySelector('.head-tools [data-follow], [data-follow]');
    if(fb&&fb.parentNode)fb.parentNode.insertBefore(btn,fb);
    /* one button for Join + Follow: header Follow hidden, every Follow tap opens Join */
    try{var hs=document.createElement('style');hs.textContent='.head-tools [data-follow]{display:none!important}';document.head.appendChild(hs);}catch(e){}
    document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-follow],#follow-bar button,#follow-bar a');
      if(!t||t.closest('.close,.x,[aria-label=Close],[aria-label=close],[data-close],.fb-close'))return;
      e.preventDefault();e.stopImmediatePropagation();open();},true);
    try{var fbs=document.querySelector('#follow-bar .msg small');if(fbs)fbs.textContent='Join free: the day\'s news by email + member offers';
      [].forEach.call(document.querySelectorAll('#follow-bar button,#follow-bar a'),function(b){if(!b.closest('.close,.x,[aria-label=Close],[aria-label=close],[data-close]')&&/follow|ഫോളോ/i.test(b.textContent))b.textContent='Join free';});}catch(e){}
    function paintBtn(){var a=load();
      if(a&&a.p){var p=a.p;btn.innerHTML=(p.photo?'<img alt="" src="'+esc(p.photo)+'" referrerpolicy="no-referrer">':'<i>'+esc((p.name||p.email||'?').charAt(0).toUpperCase())+'</i>')+'<span>'+T.profile+'</span>'+(!p.district?'<b class="td-dot"></b>':'');}
      else btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>'+T.join+'</span>';}
    paintBtn();
    var warmed=0;function warm(){if(warmed)return;warmed=1;try{fetch(API,{method:'POST',body:JSON.stringify({action:'ping',website:'warm'})}).catch(function(){});}catch(e){}}
    document.addEventListener('focusin',function(e){if(e.target&&e.target.type==='email')warm();},true);
    document.addEventListener('pointerdown',function(e){var t=e.target&&e.target.closest&&e.target.closest('.td-acct-btn,#td-pop,#follow-bar,[data-dialog],.follow-btn');if(t)warm();},true);
    setTimeout(function(){if(!load())warm();},25000);
    window.tdJoin={open:function(){open();},
      email:function(em,cb){warm();api({action:'join',email:em,name:'',consent:true,lang:en?'en':'ml',website:''}).then(function(r){
        if(r&&r.ok){store({s:r.session,p:r.profile});remember(load());paintBtn();try{if(window.gtag)gtag('event','sign_up',{method:'email',via:'story_end'});}catch(e){}cb('ok',r);}
        else cb(r&&r.error==='exists'?'exists':'err',r);}).catch(function(){cb('err');});},
      gbtn:function(el,cb){gis(function(){try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,ux_mode:'popup',callback:function(res){warm();
          api({action:'google',credential:res.credential,consent:true,lang:en?'en':'ml'}).then(function(r){if(r&&r.ok){store({s:r.session,p:r.profile});remember(load());paintBtn();try{if(window.gtag)gtag('event','sign_up',{method:'google',via:'story_end'});}catch(e){}cb('ok',r);}else cb('err',r);}).catch(function(){cb('err');});}});
        google.accounts.id.renderButton(el,{theme:'filled_black',size:'large',text:'continue_with',shape:'pill',width:Math.min(360,el.clientWidth||320)});}catch(e){}});}};
    function open(){warm();var a=load();if(a&&a.s)showHub(a);else showJoin();if(!dlg.open)dlg.showModal();}
    btn.addEventListener('click',open);window.tdOpenAccount=open;
    var fd=document.getElementById('follow-dlg');
    if(fd&&!fd.querySelector('.td-join-link')){var jl=document.createElement('a');jl.className='td-join-link';jl.textContent='⭐ Join the TurboDrive Community →';jl.addEventListener('click',function(){try{fd.close();}catch(e){}open();});(fd.querySelector('.follow-list')||fd).appendChild(jl);}
    function gis(cb){if(window.google&&google.accounts&&google.accounts.id)return cb();var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=cb;document.head.appendChild(s);}
    function done(r,msg){if(r&&r.ok){store({s:r.session,p:r.profile});remember(load());paintBtn();showNew(load());try{if(window.gtag)gtag('event','sign_up',{method:r.profile.via});}catch(e){}}else{msg.textContent=r&&r.error==='exists'?T.exists:r&&r.error==='consent'?T.needc:T.err;}}

    /* ---- Google One Tap: small corner card for readers signed in to Google (every 2 days at most, one prompt per visit) ---- */
    (function onetap(){try{
      if(load()||/[?&]nopop/.test(location.search))return;
      var now=Date.now();if(now-Number(localStorage.getItem('td-ot-ts')||0)<2*864e5)return;
      if(sessionStorage.getItem('td-prompted'))return;
      setTimeout(function(){try{
        if(load()||sessionStorage.getItem('td-prompted')||document.querySelector('dialog[open]')||document.getElementById('td-pop')||document.getElementById('td-ny'))return;
        localStorage.setItem('td-ot-ts',String(Date.now()));sessionStorage.setItem('td-prompted','onetap');
        gis(function(){try{
          google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,auto_select:false,cancel_on_tap_outside:true,context:'signup',itp_support:true,use_fedcm_for_prompt:true,callback:function(res){
            warm();api({action:'google',credential:res.credential,consent:true,lang:en?'en':'ml'}).then(function(r){if(r&&r.ok){store({s:r.session,p:r.profile});remember(load());paintBtn();showNew(load());try{if(window.gtag)gtag('event','sign_up',{method:'onetap'});}catch(e){}}}).catch(function(){});}});
          google.accounts.id.prompt();
        }catch(e){}});
      }catch(e){}},8000);
    }catch(e){}})();
    /* ---- Invite pop-up for new visitors: after 20 s, once every 3 days, never for members/followers ---- */
    (function invite(){try{
      var K='td-pop-ts',now=Date.now();
      function seen(){try{return Number(localStorage.getItem(K)||0);}catch(e){return now;}}
      if(load()||localStorage.getItem('td-followed')||now-seen()<3*864e5)return;
      if(/[?&]nopop/.test(location.search))return;
      setTimeout(function(){
        if(load()||document.querySelector('dialog[open]'))return;try{if(sessionStorage.getItem('td-prompted'))return;sessionStorage.setItem('td-prompted','invite');}catch(e){}
        try{localStorage.setItem(K,String(Date.now()));}catch(e){}
        var c=document.createElement('style');c.textContent='#td-pop{position:fixed;z-index:9990;right:20px;bottom:20px;width:min(380px,calc(100vw - 24px));background:#121212;border:1px solid #2e2e2e;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.6);color:#eee;font-family:Poppins,Arial,sans-serif;transform:translateY(30px);opacity:0;transition:transform .35s ease,opacity .35s ease;overflow:hidden}#td-pop.on{transform:none;opacity:1}'+
          '#td-pop .pt{padding:16px 46px 12px 18px;background:linear-gradient(135deg,#3a0711,#121212 75%)}#td-pop h4{margin:0;font-size:18px;color:#fff}#td-pop p{margin:4px 0 0;font-size:13px;color:#bbb}#td-pop .px{position:absolute;top:6px;right:8px;background:none;border:0;color:#aaa;font-size:24px;cursor:pointer;width:40px;height:40px}'+
          '#td-pop ul{list-style:none;margin:0;padding:6px 18px 4px}#td-pop li{font-size:13px;padding:4px 0;color:#ddd}#td-pop .pb{padding:8px 18px 16px}#td-pop .b1{display:block;width:100%;height:44px;border:0;border-radius:10px;background:#c8102e;color:#fff;font:700 15px Poppins,Arial,sans-serif;cursor:pointer}'+
          '#td-pop .pf{display:flex;gap:6px;margin-top:8px}#td-pop .pf input{flex:1;min-width:0;height:42px;border-radius:10px;border:1px solid #333;background:#1a1a1a;color:#eee;padding:0 12px;font-size:15px}#td-pop .pf button{height:42px;padding:0 14px;border-radius:10px;border:1px solid #444;background:#1f1f1f;color:#fff;font-weight:700;cursor:pointer}'+
          '#td-pop .pl{display:block;margin:10px auto 0;background:none;border:0;color:#888;font-size:12px;text-decoration:underline;cursor:pointer}#td-pop .pm{font-size:12px;margin-top:6px;color:#7ddc9a;min-height:16px}'+
          '@media (max-width:600px){#td-pop{right:12px;left:12px;bottom:12px;width:auto}}';
        document.head.appendChild(c);
        var d=document.createElement('div');d.id='td-pop';d.className='notranslate';d.setAttribute('role','dialog');d.setAttribute('aria-label','Join TurboDrive');
        d.innerHTML='<button class="px" aria-label="Close">×</button><div class="pt"><h4>Join the TurboDrive Community 🚗</h4><p>Free · Kerala\'s car & bike family</p></div>'+
          '<ul><li>🎁 Member offers on the car or bike you plan to buy</li><li>🗳️ Weekly polls & 🎤 Ask TurboDrive your questions</li><li>🏍️ Road trips, off-road sessions & test drives</li></ul>'+
          '<div class="pb"><button class="b1">Join free with Google or email</button><div class="pf"><input type="email" placeholder="Or join with your email" autocomplete="email"><button>Join</button></div><div class="pm"></div><button class="pl">Maybe later</button></div>';
        document.body.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
        function close(){d.classList.remove('on');setTimeout(function(){d.remove();},400);}
        d.querySelector('.px').onclick=close;d.querySelector('.pl').onclick=close;
        d.querySelector('.b1').onclick=function(){close();open();try{if(window.gtag)gtag('event','popup_join_click');}catch(e){}};
        d.querySelector('.pf button').onclick=function(){var inp=d.querySelector('.pf input'),m=d.querySelector('.pm');if(!inp.value||!inp.checkValidity()){inp.focus();return;}
          this.disabled=true;var em=inp.value.trim();m.textContent='🎉 You\'re in! The day\'s news will reach your inbox every evening at 7 PM.';
          window.tdJoin.email(em,function(st){if(st==='exists'){m.textContent='✅ You\'re already a member. Opening sign-in…';setTimeout(function(){close();showJoin();},1200);return;}
            if(st==='err'){var bd=new URLSearchParams({email:em,lang:en?'en':'ml',page:location.pathname+'#popup',website:''});try{navigator.sendBeacon(API,bd);}catch(e){}}
            try{localStorage.setItem('td-followed','1');}catch(e){}setTimeout(function(){close();if(st==='ok')showNew(load());},1500);});};
        try{if(window.gtag)gtag('event','popup_shown');}catch(e){}
      },20000);
    }catch(e){}})();
    function lastAcct(){try{return JSON.parse(localStorage.getItem('td-last')||'null');}catch(e){return null;}}
    function remember(a){try{if(a&&a.p&&a.p.email)localStorage.setItem('td-last',JSON.stringify({e:a.p.email,n:(a.p.name||'').split(' ')[0],v:a.p.via||''}));}catch(e){}}
    function showNew(a){var p=(a&&a.p)||{},f=(p.name||'').split(' ')[0]||'';
      dlg.innerHTML='<div class="w" style="text-align:center"><button class="x" aria-label="Close">×</button><div style="font-size:46px;line-height:1.2">🎉</div><h3>Welcome'+(f?', '+esc(f):'')+'!</h3><p class="s" style="margin:8px 0 18px">You\'re a TurboDrive member. The day\'s car &amp; bike news will reach <b style="color:#fff">'+esc(p.email||'your inbox')+'</b> every evening at 7 PM.</p><button class="btn" id="nw-more">Personalise my news (1 min)</button><span class="td-join-link" id="nw-done">Maybe later</span></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};dlg.querySelector('#nw-done').onclick=function(){dlg.close();};
      dlg.querySelector('#nw-more').onclick=function(){showProfile(load(),true);};
      if(!dlg.open)dlg.showModal();}
    function signedIn(r){store({s:r.session,p:r.profile});remember(load());paintBtn();showHub(load());}
    function showWelcome(L){
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><h3>Welcome back'+(L.n?', '+esc(L.n):'')+' 👋</h3><p class="s">Sign in again as <b style="color:#fff">'+esc(L.e)+'</b></p>'+
        '<button class="btn" id="wb-code">Email me a sign-in code</button><div class="or">or</div><div id="td-gbtn"></div><div class="msg" id="td-msg"></div>'+
        '<span class="td-join-link" id="wb-other">Not you? Use another account</span></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      var msg=dlg.querySelector('#td-msg');
      dlg.querySelector('#wb-other').onclick=function(){showJoin(true);};
      dlg.querySelector('#wb-code').onclick=function(){sendCode(L.e,msg,this);};
      gis(function(){try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,ux_mode:'popup',callback:function(res){msg.textContent='…';
          api({action:'google',credential:res.credential,consent:false,lang:en?'en':'ml'}).then(function(r){if(r.ok)signedIn(r);else if(r.error==='consent'){showJoin(true);}else msg.textContent=T.err;}).catch(function(){msg.textContent=T.err;});}});
        google.accounts.id.renderButton(dlg.querySelector('#td-gbtn'),{theme:'filled_black',size:'large',text:'continue_with',shape:'pill',width:Math.min(380,dlg.clientWidth-44)});}catch(e){}});
    }
    function sendCode(email,msg,b){if(b)b.disabled=true;msg.className='msg';msg.textContent='Sending your code…';
      api({action:'code',email:email}).then(function(r){if(b)b.disabled=false;
        if(r.ok)showCode(email);else if(r.error==='new'){showJoin(true);}else msg.textContent=r.error==='wait'?'Too many codes asked. Please try again in an hour.':'Please try again in a little while.';
      }).catch(function(){if(b)b.disabled=false;msg.textContent=T.err;});}
    function showCode(email){
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><h3>Check your email ✉️</h3><p class="s">We sent a 6-digit code to <b style="color:#fff">'+esc(email)+'</b>. It works for 10 minutes.</p>'+
        '<input type="text" id="cd-in" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit code" style="letter-spacing:6px;text-align:center;font-size:22px">'+
        '<button class="btn" id="cd-go">Sign in</button><div class="msg" id="td-msg"></div><div class="nt">Not in your inbox? Check Spam or Promotions.</div>'+
        '<div class="lk"><button id="cd-re">Resend code</button><button id="cd-other">Use another email</button></div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      var inp=dlg.querySelector('#cd-in'),msg=dlg.querySelector('#td-msg'),go=dlg.querySelector('#cd-go');setTimeout(function(){inp.focus();},50);
      function verify(){var c=inp.value.replace(/\D/g,'');if(c.length!==6){inp.focus();return;}go.disabled=true;msg.className='msg';msg.textContent='…';
        api({action:'verify',email:email,code:c,lang:en?'en':'ml'}).then(function(r){go.disabled=false;if(r.ok){signedIn(r);return;}
          msg.textContent=r.error==='code'?'That code isn\'t right. Please check and try again.':'This code has expired. Tap "Resend code".';}).catch(function(){go.disabled=false;msg.textContent=T.err;});}
      go.onclick=verify;inp.oninput=function(){if(inp.value.replace(/\D/g,'').length===6)verify();};
      dlg.querySelector('#cd-re').onclick=function(){sendCode(email,msg,this);};
      dlg.querySelector('#cd-other').onclick=function(){showJoin(true);};
    }
    function showJoin(force){
      var L=lastAcct();if(L&&L.e&&!force){showWelcome(L);return;}
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><h3>📬 Join TurboDrive free</h3><p class="s">Get the day\'s car &amp; bike news by email at 7 PM, plus member offers.</p>'+
        '<input type="checkbox" id="td-cons" checked hidden><div id="td-gbtn"></div><div class="or">'+T.or+'</div>'+
        '<div class="td-row"><input type="email" id="td-em" placeholder="'+T.email+'" autocomplete="email"><input type="hidden" id="td-nm" value=""><button class="btn" id="td-jb">Join</button></div><input type="text" name="website" id="td-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;height:1px;width:1px">'+
        '<div class="msg" id="td-msg"></div><div class="nt">By continuing you agree to the TurboDrive <a href="/p/privacy-policy.html" target="_blank" style="color:#ff6b7d">Privacy Policy</a> and to get TurboDrive emails. Unsubscribe anytime.<br>'+T.note+'</div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      var msg=dlg.querySelector('#td-msg'),cons=dlg.querySelector('#td-cons');
      gis(function(){try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,ux_mode:'popup',callback:function(res){
          if(!cons.checked){msg.textContent=T.needc;return;}msg.textContent='…';
          api({action:'google',credential:res.credential,consent:true,lang:en?'en':'ml'}).then(function(r){done(r,msg);}).catch(function(){msg.textContent=T.err;});}});
        google.accounts.id.renderButton(dlg.querySelector('#td-gbtn'),{theme:'filled_black',size:'large',text:'continue_with',shape:'pill',width:Math.min(380,dlg.clientWidth-44)});}catch(e){}});
      dlg.querySelector('#td-jb').onclick=function(){var em=dlg.querySelector('#td-em');
        if(!cons.checked){msg.textContent=T.needc;return;}if(!em.value||!em.checkValidity()){em.focus();return;}
        var b=this;b.disabled=true;msg.textContent='…';
        api({action:'join',email:em.value.trim(),name:dlg.querySelector('#td-nm').value,consent:true,lang:en?'en':'ml',website:dlg.querySelector('#td-hp').value}).then(function(r){b.disabled=false;if(r&&r.error==='exists'){sendCode(em.value.trim(),msg,b);return;}done(r,msg);}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
    }
    function chips(name,opts,val,multi){return '<div class="ch" data-k="'+name+'"'+(multi?' data-m="1"':'')+'>'+opts.map(function(o){var on=multi?(val||[]).indexOf(o)>=0:val===o;return '<button type="button" class="'+(on?'on':'')+'" data-v="'+esc(o)+'">'+esc(o)+'</button>';}).join('')+'</div>';}
    /* ---- activity kept on this device: stories read, saved, votes, questions ---- */
    function act(){try{return JSON.parse(localStorage.getItem('td-act')||'{}');}catch(e){return {};}}
    function actSave(x){try{localStorage.setItem('td-act',JSON.stringify(x));}catch(e){}}
    function dkey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
    function stats(){var A=act(),r=A.read||{},days=Object.keys(r),total={};days.forEach(function(k){(r[k]||[]).forEach(function(p){total[p]=1;});});
      var streak=0,d=new Date();if(!(r[dkey(d)]||[]).length)d.setDate(d.getDate()-1);while((r[dkey(d)]||[]).length){streak++;d.setDate(d.getDate()-1);}
      var week=0,w=new Date();for(var n=0;n<7;n++){week+=(r[dkey(w)]||[]).length;w.setDate(w.getDate()-1);}
      var stories=Object.keys(total).length,pts=50+stories*10+(A.voted||0)*20+(A.asked||0)*30+(A.saved||[]).length*5;
      return {A:A,stories:stories,streak:streak,week:week,pts:pts};}
    var LV=[[0,'Rookie','🔰'],[300,'Enthusiast','🏁'],[1000,'Petrolhead','🔥'],[2500,'Legend','🏆']];
    function level(pts){var cur=LV[0],nxt=null;for(var k=0;k<LV.length;k++){if(pts>=LV[k][0]){cur=LV[k];nxt=LV[k+1]||null;}}return {cur:cur,nxt:nxt};}
    (function track(){try{var body=document.querySelector('.post-body');if(!body||/^\/p\//.test(location.pathname))return;var A=act();A.read=A.read||{};var k=dkey(),path=location.pathname;
      A.read[k]=A.read[k]||[];if(A.read[k].indexOf(path)<0)A.read[k].push(path);
      var ks=Object.keys(A.read).sort(function(a,b){return new Date(b)-new Date(a);});ks.slice(60).forEach(function(x){delete A.read[x];});actSave(A);
      var h=document.querySelector('article.post-wrap h1, h1.post-title, .post-wrap h1');if(!h||document.getElementById('td-save'))return;
      var sb=document.createElement('button');sb.id='td-save';sb.type='button';
      function isSaved(){return (act().saved||[]).some(function(x){return x.h===path;});}
      function paint(){sb.textContent=isSaved()?'🔖 Saved':'🔖 Save story';sb.style.cssText='margin:8px 0 4px;min-height:36px;padding:0 14px;border-radius:18px;border:1px solid '+(isSaved()?'#c8102e':'#3a3a3a')+';background:'+(isSaved()?'rgba(200,16,46,.18)':'none')+';color:#eee;font:600 13px Poppins,Arial,sans-serif;cursor:pointer';}
      sb.onclick=function(){var B=act();B.saved=B.saved||[];if(isSaved())B.saved=B.saved.filter(function(x){return x.h!==path;});else{var im=document.querySelector('.post-body img');B.saved.unshift({h:path,t:document.title.split(' | ')[0],i:im?im.src:''});B.saved=B.saved.slice(0,30);}actSave(B);paint();};
      paint();h.parentNode.insertBefore(sb,h.nextSibling);}catch(e){}})();
    var KW={'Cars':['car','suv','sedan','hatch','കാർ','എസ്‌യുവി'],'Bikes':['bike','motorcycle','scooter','ബൈക്ക്','സ്കൂട്ടർ','royal enfield','ktm','tvs','bajaj'],'EV':[' ev','electric','ഇലക്ട്രിക്','battery'],'Reviews':['review','റിവ്യൂ','drive'],'Launches':['launch','ലോഞ്ച്','unveil','debut','അവതരിപ്പി'],'Motorsport':['f1','race','motogp','rally','formula'],'Road trips':['trip','ride','travel','route'],'Off-road':['off-road','offroad','4x4','thar','jimny','gurkha']};
    function picks(p,cb){fetch('/feeds/posts/default?alt=json&max-results=30').then(function(r){return r.json();}).then(function(j){
      var read={};var A=act();Object.keys(A.read||{}).forEach(function(k){A.read[k].forEach(function(x){read[x]=1;});});
      var model=(p.planModel||'').toLowerCase().split(/\s+/).filter(function(w){return w.length>3;});
      var out=(j.feed.entry||[]).map(function(e){var l=e.link.filter(function(x){return x.rel==='alternate';})[0];var path=l.href.replace(/^https?:\/\/[^\/]+/,'');
        var html=(e.content&&e.content.$t)||'',t=e.title.$t,low=(t+' '+((e.category||[]).map(function(c){return c.term;}).join(' '))).toLowerCase(),sc=0;
        (p.interests||[]).forEach(function(it){(KW[it]||[]).forEach(function(w){if(low.indexOf(w)>=0)sc+=2;});});model.forEach(function(w){if(low.indexOf(w)>=0)sc+=5;});
        var m=/<img[^>]+src=["']([^"']+)/i.exec(html),th=(e.media$thumbnail&&e.media$thumbnail.url)||(m&&m[1])||'';if(th)th=th.replace(/\/s72(-c)?\//,'/w240-h144-c/');
        return {h:path,t:t,i:th,sc:sc,rd:!!read[path]};}).filter(function(x){return !x.rd;});
      out.sort(function(a,b){return b.sc-a.sc;});cb(out.slice(0,4));}).catch(function(){cb([]);});}
    function showHub(a){
      if(a&&a.p&&!a.p.joined&&!a._sync){a._sync=1;api({action:'get',session:a.s}).then(function(r){if(r.ok){var b=load()||a;b.p=r.profile;store(b);if(dlg.open&&document.getElementById('hb-poll'))showHub(b);}}).catch(function(){});}
      var p=a.p||{},first=(p.name||'').split(' ')[0]||'there',S=stats(),L=level(S.pts),pct=L.nxt?Math.round((S.pts-L.cur[0])*100/(L.nxt[0]-L.cur[0])):100;
      var css2='#td-acct{width:min(460px,96vw)}#td-acct .hb-top{margin:-22px -22px 0;padding:20px 22px 16px;background:linear-gradient(135deg,#3a0711,#121212 75%);border-bottom:1px solid #2a2a2a}'+
        '#td-acct .hb-me{display:flex;gap:12px;align-items:center}#td-acct .hb-av{width:54px;height:54px;border-radius:50%;object-fit:cover;background:#c8102e;display:grid;place-items:center;font:700 22px Arial;color:#fff;border:2px solid #ff4d63;font-style:normal;flex:none}'+
        '#td-acct .hb-hi{font:700 20px Poppins,Arial,sans-serif;color:#fff}#td-acct .hb-sub{color:#aaa;font-size:12px;margin-top:2px}'+
        '#td-acct .hb-lv{margin-top:12px;background:#161616;border:1px solid #2a2a2a;border-radius:12px;padding:10px 12px;font-size:12px;color:#bbb}#td-acct .hb-lv .r{display:flex;justify-content:space-between;gap:8px}#td-acct .hb-lv b{color:#ffd23f}'+
        '#td-acct .hb-bar{height:7px;background:#2a2a2a;border-radius:4px;margin:8px 0}#td-acct .hb-bar i{display:block;height:7px;border-radius:4px;background:linear-gradient(90deg,#c8102e,#ffd23f)}'+
        '#td-acct .hb-s{margin-top:18px}#td-acct .hb-t{display:flex;justify-content:space-between;align-items:center;font:700 15px Poppins,Arial,sans-serif;color:#fff;margin-bottom:8px}#td-acct .hb-t small{font:400 12px Arial;color:#ff6b7d}'+
        '#td-acct .hb-c{background:#161616;border:1px solid #262626;border-radius:12px;padding:12px}#td-acct .hb-st{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid #1f1f1f;text-decoration:none;color:#eee;align-items:center}#td-acct .hb-st:last-child{border-bottom:0}'+
        '#td-acct .hb-st img{width:84px;height:52px;object-fit:cover;border-radius:8px;flex:none;background:#222}#td-acct .hb-st span{font-size:14px;line-height:1.4;font-weight:600}'+
        '#td-acct .hb-sm{min-height:36px;padding:0 14px;border-radius:9px;border:0;background:#c8102e;color:#fff;font:700 13px Arial;cursor:pointer;white-space:nowrap}#td-acct .hb-sm.g{background:#25d366}#td-acct .hb-sm:disabled{opacity:.6}'+
        '#td-acct .hb-row{display:flex;gap:12px;align-items:center;justify-content:space-between}#td-acct .hb-row div{font-size:13px;color:#ccc;line-height:1.45}#td-acct .hb-row b{color:#fff;font-size:14px}'+
        '#td-acct .hb-op{position:relative;display:block;width:100%;text-align:left;border:1px solid #2a2a2a;border-radius:9px;padding:10px 12px;margin-bottom:7px;background:none;color:#eee;font-size:13px;cursor:pointer;overflow:hidden}#td-acct .hb-op i{position:absolute;left:0;top:0;bottom:0;background:rgba(200,16,46,.25)}#td-acct .hb-op span{position:relative;display:flex;justify-content:space-between;gap:8px}#td-acct .hb-op.me{border-color:#c8102e}'+
        '#td-acct textarea{width:100%;box-sizing:border-box;min-height:74px;border-radius:10px;border:1px solid #333;background:#1a1a1a;color:#eee;padding:10px;font:15px Arial,sans-serif;resize:vertical}'+
        '#td-acct .hb-bd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#td-acct .hb-bd div{text-align:center;background:#161616;border:1px solid #262626;border-radius:12px;padding:10px 4px;font-size:10.5px;color:#aaa;line-height:1.3}#td-acct .hb-bd b{display:block;font-size:22px;margin-bottom:4px}#td-acct .hb-bd .off{opacity:.3}'+
        '#td-acct .hb-ok{color:#7ddc9a;font-size:13px;margin-top:8px}#td-acct .hb-note{color:#666;font-size:11px;text-align:center;margin-top:12px}';
      if(!document.getElementById('td-hub-css')){var c2=document.createElement('style');c2.id='td-hub-css';c2.textContent=css2;document.head.appendChild(c2);}
      var planTxt=p.planModel||(p.planType&&p.planType!=='None'?p.planType:'');
      var badges=[['🆕','New member',1],['📝','Profile done',!!(p.district&&p.vehicle&&(p.planType||p.planModel))],['📚','10 stories',S.stories>=10],['🔥','3-day streak',S.streak>=3],['⚡','7-day streak',S.streak>=7],['🗳️','First vote',(S.A.voted||0)>0],['🎤','Asked TurboDrive',(S.A.asked||0)>0],['🏍️','First ride',0]];
      var saved=(S.A.saved||[]);
      var invite='https://wa.me/?text='+encodeURIComponent('Join me on the TurboDrive Community – Kerala\'s car & bike news, member offers and rides 🚗🏍️ '+location.origin+'/');
      dlg.innerHTML='<div class="w"><div class="hb-top"><button class="x" aria-label="Close">×</button><div class="hb-me">'+
        (p.photo?'<img class="hb-av" alt="" src="'+esc(p.photo)+'" referrerpolicy="no-referrer">':'<i class="hb-av">'+esc((p.name||p.email||'?').charAt(0).toUpperCase())+'</i>')+
        '<div><div class="hb-hi">Hi '+esc(first)+' 👋</div><div class="hb-sub">⭐ TurboDrive Community ID: <b style="color:#fff">'+esc(p.id||'')+'</b>'+(p.joined?'<br>Member since '+esc(p.joined):'')+'</div></div></div>'+
        '<div class="hb-lv"><div class="r"><span>Level: <b>'+L.cur[1]+' '+L.cur[2]+'</b></span><span>'+S.pts+(L.nxt?' / '+L.nxt[0]+' pts → '+L.nxt[1]:' pts')+'</span></div><div class="hb-bar"><i style="width:'+pct+'%"></i></div><div class="r"><span>🔥 '+S.streak+'-day reading streak</span><span>'+S.week+(S.week===1?' story':' stories')+' this week</span></div></div></div>'+
        '<div class="hb-s"><div class="hb-t">🎁 Your offers<small>'+(planTxt?esc(planTxt)+(p.district?' · '+esc(p.district):''):'set your plan')+'</small></div><div class="hb-c"><div class="hb-row"><div>'+(planTxt?'<b>Member offers on '+esc(planTxt)+' – coming soon</b><br>We\'re lining up dealer deals for members. Get notified first.':'<b>Tell us what you plan to buy</b><br>We\'ll bring you member-only offers.')+'</div>'+(planTxt?'<button class="hb-sm" data-int="offers">Notify me</button>':'<button class="hb-sm" id="hb-plan">Add plan</button>')+'</div></div></div>'+
        '<div class="hb-s"><div class="hb-t">📰 Picked for you<small>'+esc((p.interests||[]).slice(0,3).join(' · ')||'latest')+'</small></div><div class="hb-c" id="hb-picks"><div class="hb-row"><div>Loading…</div></div></div></div>'+
        '<div class="hb-s"><div class="hb-t">🏍️ Events</div><div class="hb-c"><div class="hb-row"><div><b>First TurboDrive Community Ride – coming soon</b><br>Biker road trips and 4x4 off-road sessions. Members get early registration.</div><button class="hb-sm" data-int="events">I\'m in</button></div></div></div>'+
        '<div class="hb-s"><div class="hb-t">📣 Owner\'s voice</div><div class="hb-c"><div class="hb-row"><div>'+(p.shareStory==='Yes'?'<b>Thanks for sharing your experience!</b><br>Our team will contact you to feature your '+esc(p.vehicle||'vehicle')+' story.':'<b>Own a car or bike?</b><br>Share your ownership experience on TurboDrive – it may be featured on the site or the Turbodrive Auto Show.')+'</div>'+(p.shareStory==='Yes'?'':'<button class="hb-sm" id="hb-story">I\'m interested</button>')+'</div></div></div>'+
        '<div class="hb-s"><div class="hb-t">🗳️ Poll of the week<small id="hb-pv"></small></div><div class="hb-c" id="hb-poll"><div class="hb-row"><div>Loading…</div></div></div></div>'+
        '<div class="hb-s"><div class="hb-t">🎤 Ask TurboDrive</div><div class="hb-c"><div style="font-size:13px;color:#ccc;margin-bottom:8px">Send your car or bike question. TurboDrive will reply by email and here in your member space.</div><textarea id="hb-q" maxlength="600" placeholder="e.g. Creta or Seltos for city + highway use?"></textarea><button class="hb-sm" id="hb-send" style="margin-top:8px">Send question</button><div id="hb-qm"></div><div style="font-size:11px;color:#888;margin-top:6px">If we feature your question on the Ask TurboDrive page, only your first name and district are shown.</div><div id="hb-myqs"></div><a href="https://www.turbodriveindia.com/p/ask-turbodrive.html" style="display:inline-block;margin-top:10px;color:#ff6b7d;font-size:13px;font-weight:600">See all answers on Ask TurboDrive →</a></div></div>'+
        '<div class="hb-s"><div class="hb-t">🔖 Saved stories<small>'+saved.length+'</small></div><div class="hb-c">'+(saved.length?saved.slice(0,5).map(function(x){return '<a class="hb-st" href="'+esc(x.h)+'">'+(x.i?'<img alt="" loading="lazy" src="'+esc(x.i)+'" onerror="this.remove()">':'')+'<span>'+esc(x.t)+'</span></a>';}).join(''):'<div style="font-size:13px;color:#aaa">Tap <b>🔖 Save story</b> under any headline to read it later.</div>')+'</div></div>'+
        '<div class="hb-s"><div class="hb-t">🏅 Your badges<small>'+badges.filter(function(b){return b[2];}).length+' / '+badges.length+'</small></div><div class="hb-bd">'+badges.map(function(b){return '<div class="'+(b[2]?'':'off')+'"><b>'+b[0]+'</b>'+b[1]+'</div>';}).join('')+'</div></div>'+
        '<div class="hb-s"><div class="hb-c"><div class="hb-row"><div><b>Invite friends 🎉</b><br>Grow Kerala\'s car & bike community</div><a class="hb-sm g" style="display:inline-flex;align-items:center;text-decoration:none" target="_blank" rel="noopener" href="'+invite+'">Share on WhatsApp</a></div></div></div>'+
        '<button class="btn" id="hb-edit" style="margin-top:18px">Edit profile</button><button class="btn2" id="hb-out" style="display:block;width:100%;height:46px;border-radius:11px;border:1px solid #3a3a3a;background:none;color:#eee;font:600 15px Arial;cursor:pointer;margin-top:10px">Sign out</button>'+
        '<div class="hb-note">Points, streaks and saved stories are kept on this device.</div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      dlg.querySelector('#hb-edit').onclick=function(){showProfile(load()||a);};
      var hp=dlg.querySelector('#hb-plan');if(hp)hp.onclick=function(){showProfile(load()||a);};
      var hs=dlg.querySelector('#hb-story');if(hs)hs.onclick=function(){var b=load()||a;b.p=b.p||{};b.p.shareStory='Yes';showProfile(b);var ta=dlg.querySelector('#f-story');if(ta){ta.scrollIntoView({block:'center'});ta.focus();}};
      dlg.querySelector('#hb-out').onclick=function(){remember(load());store(null);paintBtn();try{google.accounts.id.disableAutoSelect();}catch(e){}dlg.close();};
      [].forEach.call(dlg.querySelectorAll('[data-int]'),function(b){var key='td-int-'+b.dataset.int;try{if(localStorage.getItem(key)){b.disabled=true;b.textContent='✓ Noted';}}catch(e){}
        b.onclick=function(){b.disabled=true;b.textContent='…';api({action:'interest',session:a.s,what:b.dataset.int}).then(function(r){b.textContent=r.ok?'✓ Noted':'Try again';b.disabled=!!r.ok;try{if(r.ok)localStorage.setItem(key,'1');}catch(e){}}).catch(function(){b.textContent='Try again';b.disabled=false;});};});
      picks(p,function(list){var el=dlg.querySelector('#hb-picks');if(!el)return;el.innerHTML=list.length?list.map(function(x){return '<a class="hb-st" href="'+esc(x.h)+'">'+(x.i?'<img alt="" loading="lazy" src="'+esc(x.i)+'" onerror="this.remove()">':'')+'<span>'+esc(x.t)+'</span></a>';}).join(''):'<div style="font-size:13px;color:#aaa">You\'re all caught up! 🎉</div>';});
      function drawPoll(P){var el=dlg.querySelector('#hb-poll');if(!el)return;if(!P){el.innerHTML='<div style="font-size:13px;color:#aaa">New poll coming soon.</div>';return;}
        dlg.querySelector('#hb-pv').textContent=P.total+' vote'+(P.total===1?'':'s');var done=!!P.mine;
        el.innerHTML='<div style="font:700 14px Arial;color:#fff;margin-bottom:10px">'+esc(P.q)+'</div>'+P.opts.map(function(o,k){var pc=P.total?Math.round(P.counts[k]*100/P.total):0;
          return '<button class="hb-op'+(P.mine===o?' me':'')+'" data-o="'+esc(o)+'"'+(done?' disabled':'')+'>'+(done?'<i style="width:'+pc+'%"></i>':'')+'<span><b style="font-weight:'+(P.mine===o?700:400)+'">'+esc(o)+(P.mine===o?' ✓':'')+'</b>'+(done?'<b>'+pc+'%</b>':'')+'</span></button>';}).join('');
        if(!done)[].forEach.call(el.querySelectorAll('.hb-op'),function(b){b.onclick=function(){[].forEach.call(el.querySelectorAll('.hb-op'),function(x){x.disabled=true;});
          api({action:'vote',session:a.s,poll:P.id,option:b.dataset.o}).then(function(r){if(r.ok){var B=act();B.voted=(B.voted||0)+1;actSave(B);drawPoll(r.poll);}else drawPoll(P);}).catch(function(){drawPoll(P);});};});}
      api({action:'poll',session:a.s}).then(function(r){if(r.ok)drawPoll(r.poll);else if(r.error==='session'){store(null);paintBtn();showJoin();}}).catch(function(){drawPoll(null);});
      function drawQs(){api({action:'myqs',session:a.s}).then(function(r){var el=dlg.querySelector('#hb-myqs');if(!el||!r.ok||!r.questions||!r.questions.length)return;
        el.innerHTML='<div style="font:700 13px Arial;color:#fff;margin:14px 0 6px">Your questions</div>'+r.questions.map(function(x){var link=/^https?:\/\/\S+$/.test((x.a||'').trim());
          return '<div style="border-top:1px solid #222;padding:9px 0"><div style="font-size:13px;color:#ddd">❓ '+esc(x.q)+' <span style="color:#777;font-size:11px">· '+esc(x.t)+'</span></div>'+
            (x.a?'<div style="margin-top:6px;padding:8px 10px;border-left:3px solid #c8102e;background:rgba(200,16,46,.08);border-radius:6px;font-size:13px;color:#eee;line-height:1.5"><b style="color:#ff6b7d">TurboDrive:</b> '+esc(x.a)+'</div>':'<div style="margin-top:4px;font-size:12px;color:#888">⏳ Waiting for an answer</div>')+'</div>';}).join('');}).catch(function(){});}
      drawQs();
      try{var pq=sessionStorage.getItem('td-pq');if(pq&&!document.getElementById('td-qa')){dlg.querySelector('#hb-q').value=pq;sessionStorage.removeItem('td-pq');}}catch(e){}
      dlg.querySelector('#hb-send').onclick=function(){var t=dlg.querySelector('#hb-q'),m=dlg.querySelector('#hb-qm'),b=this;if(t.value.trim().length<5){t.focus();return;}b.disabled=true;
        api({action:'ask',session:a.s,question:t.value.trim()}).then(function(r){b.disabled=false;m.className='hb-ok';if(r.ok){m.textContent='✅ Sent! You\'ll get the answer by email and here.';t.value='';drawQs();var B=act();B.asked=(B.asked||0)+1;actSave(B);}else{m.style.color='#ff8a98';m.textContent=r.error==='limit'?'You can send 3 questions a day.':'Please try again.';}}).catch(function(){b.disabled=false;m.textContent='Please try again.';});};
    }
    function showProfile(a,fresh){
      var p=a.p||{};
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><div class="me">'+(p.photo?'<img alt="" src="'+esc(p.photo)+'" referrerpolicy="no-referrer">':'<i>'+esc((p.name||p.email||'?').charAt(0).toUpperCase())+'</i>')+'<div><h3>'+T.welcome+(p.name?', '+esc(p.name.split(' ')[0]):'')+'! 👋</h3><div class="s" style="margin:0">'+esc(p.email)+'</div></div></div>'+
        '<p class="s">'+T.about+'</p>'+
        '<div class="lb">'+T.nm+'</div><input type="text" id="f-name" value="'+esc(p.name)+'">'+
        '<div class="lb">'+T.dist+'</div><select id="f-dist"><option value="">'+T.choose+'</option>'+DIST.map(function(d){return '<option'+(p.district===d?' selected':'')+'>'+d+'</option>';}).join('')+'</select>'+
        '<div class="lb">'+T.ints+'</div>'+chips('interests',INTS,p.interests,1)+
        '<div class="lb">'+T.veh+'</div><input type="text" id="f-veh" placeholder="'+T.vehph+'" value="'+esc(p.vehicle)+'">'+
        '<div class="lb">Share your ownership experience on TurboDrive?</div><div style="font-size:12px;color:#999;margin-top:4px">Owners\' reviews may be featured on the website or the Turbodrive Auto Show.</div>'+chips('shareStory',['Yes','Maybe later','No'],p.shareStory)+
        '<textarea id="f-story" maxlength="300" placeholder="e.g. Maruti Brezza, 3 years, 45,000 km – happy to share" style="margin-top:8px;width:100%;box-sizing:border-box;min-height:64px;border-radius:10px;border:1px solid #333;background:#1a1a1a;color:#eee;padding:10px;font:15px Arial,sans-serif;'+(p.shareStory==='Yes'?'':'display:none')+'">'+esc(p.storyNote||'')+'</textarea>'+
        '<div class="lb">'+T.plan+'</div>'+chips('planType',PT,p.planType)+
        '<div class="lb">'+T.model+'</div><input type="text" id="f-model" placeholder="'+T.modelph+'" value="'+esc(p.planModel)+'">'+
        '<div class="lb">'+T.when+'</div>'+chips('planWhen',PW,p.planWhen)+
        '<div class="lb">'+T.budget+'</div>'+chips('planBudget',PB,p.planBudget)+
        '<div class="lb">'+T.lang+'</div>'+chips('lang',['Malayalam','English'],p.lang==='en'?'English':'Malayalam')+
        '<button class="btn" id="f-save">'+T.save+'</button><div class="msg" id="f-msg"></div>'+
        '<div class="lk"><button id="f-out">'+T.out+'</button><button class="dl" id="f-del">'+T.del+'</button></div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      [].forEach.call(dlg.querySelectorAll('.ch'),function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
        if(g.dataset.m)b.classList.toggle('on');else{var was=b.classList.contains('on');[].forEach.call(g.children,function(c){c.classList.remove('on');});if(!was)b.classList.add('on');}
        if(g.dataset.k==='shareStory'){var ta=dlg.querySelector('#f-story');if(ta)ta.style.display=(b.classList.contains('on')&&b.dataset.v==='Yes')?'':'none';}});});
      function val(k){var g=dlg.querySelector('.ch[data-k='+k+']');var on=[].filter.call(g.children,function(c){return c.classList.contains('on');}).map(function(c){return c.dataset.v;});return g.dataset.m?on:(on[0]||'');}
      var msg=dlg.querySelector('#f-msg');
      dlg.querySelector('#f-save').onclick=function(){var b=this;b.disabled=true;msg.className='msg';msg.textContent='…';
        var prof={name:dlg.querySelector('#f-name').value,district:dlg.querySelector('#f-dist').value,interests:val('interests'),vehicle:dlg.querySelector('#f-veh').value,planType:val('planType'),planModel:dlg.querySelector('#f-model').value,planWhen:val('planWhen'),planBudget:val('planBudget'),lang:val('lang')==='English'?'en':'ml',shareStory:val('shareStory'),storyNote:(dlg.querySelector('#f-story')||{}).value||''};
        api({action:'save',session:a.s,profile:prof}).then(function(r){b.disabled=false;
          if(r.ok){a.p=r.profile;store(a);paintBtn();msg.className='msg ok';msg.textContent=T.saved;try{if(window.gtag)gtag('event','profile_save');}catch(e){}b.disabled=true;setTimeout(function(){try{dlg.close();}catch(e){}},1200);}
          else if(r.error==='session'){store(null);paintBtn();showJoin();}else msg.textContent=T.err;}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
      dlg.querySelector('#f-out').onclick=function(){remember(load());store(null);paintBtn();try{google.accounts.id.disableAutoSelect();}catch(e){}dlg.close();};
      var arm=false;dlg.querySelector('#f-del').onclick=function(){var b=this;if(!arm){arm=true;b.textContent=T.del2;return;}
        b.disabled=true;api({action:'delete',session:a.s}).then(function(r){store(null);try{localStorage.removeItem('td-last');}catch(e){}paintBtn();dlg.innerHTML='<div class="w"><h3>'+T.deleted+'</h3><button class="btn" id="f-cl">OK</button></div>';dlg.querySelector('#f-cl').onclick=function(){dlg.close();};}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
    }
    /* ===== Ask TurboDrive: public Q&A page, menu link, story box ===== */
    (function(){try{
      var QA='https://www.turbodriveindia.com/p/ask-turbodrive.html';
      function cats(s){s=' '+String(s).toLowerCase()+' ';var c=[];
        if(/\b(ev|evs|electric|charg|battery|range)\b|charg/.test(s))c.push('EV');
        if(/bike|scooter|royal enfield|himalayan|classic 350|ktm|pulsar|activa|jupiter|duke|\bcc\b|motorcycle|yamaha|r15|apache/.test(s))c.push('Bikes');
        if(/servic|maintenance|engine oil|tyre|tire|warranty|insurance|mileage|brake|clutch|battery/.test(s))c.push('Service');
        if(/\bbuy|\bor\b| vs |versus|which|budget|lakh|best|worth|should i|recommend|upcoming|launch/.test(s))c.push('Buying advice');
        if(c.indexOf('Bikes')<0)c.unshift('Cars');return c;}
      function qaData(fresh,cb){if(!fresh){try{var c=JSON.parse(localStorage.getItem('td-qa')||'null');if(c&&Date.now()-c.ts<6e5){cb(c.r);return;}}catch(e){}}
        api({action:'qa'}).then(function(r){if(r&&r.ok){try{localStorage.setItem('td-qa',JSON.stringify({ts:Date.now(),r:r}));}catch(e){}cb(r);}else cb(null);}).catch(function(){cb(null);});}
      var qcss=document.createElement('style');
      qcss.textContent='#td-qa{color:#eee;font-family:Poppins,Arial,sans-serif;max-width:760px;margin:0 auto}#td-qa *{box-sizing:border-box}'+
        '#td-qa .qh{padding:22px 18px 18px;border-radius:16px;background:linear-gradient(135deg,#3a0711,#111 75%);border:1px solid #2a2a2a}#td-qa .qh h2{font:800 26px/1.25 Poppins,Arial,sans-serif;margin:0;color:#fff}#td-qa .qh p{color:#bbb;font-size:14px;margin:8px 0 14px;line-height:1.55}'+
        '#td-qa .qa-ask{display:flex;gap:8px;align-items:stretch}#td-qa textarea{flex:1;min-height:48px;max-height:160px;resize:vertical;border-radius:11px;border:1px solid #333;background:#151515;color:#eee;padding:12px;font:15px Arial,sans-serif}#td-qa .qa-go{border:0;border-radius:11px;background:#c8102e;color:#fff;font:700 15px Poppins,Arial,sans-serif;padding:0 18px;cursor:pointer;min-height:48px}#td-qa .qa-go:disabled{opacity:.6}'+
        '#td-qa .qa-note{font-size:12px;color:#999;margin-top:8px;line-height:1.5}#td-qa .qa-msg{font-size:13px;margin-top:8px;min-height:18px;color:#7ddc9a}#td-qa .qa-st{display:flex;gap:18px;color:#aaa;font-size:13px;margin-top:10px}#td-qa .qa-st b{color:#fff}'+
        '#td-qa .qa-ch{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 6px}#td-qa .qa-ch button{min-height:36px;padding:0 14px;border-radius:18px;border:1px solid #333;background:none;color:#ddd;font-size:13px;cursor:pointer}#td-qa .qa-ch button.on{background:#fff;color:#111;border-color:#fff;font-weight:700}'+
        '#td-qa .qa-c{margin:12px 0;background:#151515;border:1px solid #242424;border-radius:14px;padding:16px;scroll-margin-top:90px}#td-qa .qa-c.hl{border-color:#c8102e}#td-qa .qa-k{font:700 10px Arial;letter-spacing:1px;color:#ff6b7d;text-transform:uppercase}#td-qa .qa-q{font:700 17px/1.4 Poppins,Arial,sans-serif;color:#fff;margin-top:6px}#td-qa .qa-w{color:#888;font-size:12px;margin-top:4px}'+
        '#td-qa .qa-a{margin-top:12px;padding:12px 14px;border-left:3px solid #c8102e;background:rgba(200,16,46,.08);border-radius:8px;font-size:15px;line-height:1.65;color:#ddd;white-space:pre-line}#td-qa .qa-a b{color:#ff6b7d}'+
        '#td-qa .qa-f{display:flex;justify-content:space-between;align-items:center;margin-top:12px}#td-qa .qa-f button,#td-qa .qa-f a{background:none;border:0;color:#ff6b7d;font-size:13px;cursor:pointer;text-decoration:none;padding:6px 0}#td-qa .qa-f button:disabled{color:#888;cursor:default}'+
        '#td-qa .qa-more{display:block;margin:14px auto;border:1px solid #3a3a3a;background:none;color:#eee;border-radius:11px;padding:12px 22px;cursor:pointer;font:600 14px Arial}#td-qa .qa-e{color:#aaa;text-align:center;padding:30px 10px;font-size:14px}'+
        '.td-qa-box{margin:26px 0;padding:16px;border-radius:14px;background:linear-gradient(135deg,#2a060d,#121212 70%);border:1px solid #2a2a2a;color:#eee;font-family:Poppins,Arial,sans-serif}.td-qa-box .t{font:800 18px Poppins,Arial,sans-serif;color:#fff}.td-qa-box .s{font-size:13px;color:#bbb;margin:4px 0 10px}.td-qa-box .one{font-size:14px;line-height:1.55;color:#ddd;border-left:3px solid #c8102e;padding:8px 12px;background:rgba(200,16,46,.08);border-radius:6px;margin-bottom:12px}.td-qa-box .one b{color:#fff}.td-qa-box a.go{display:inline-block;background:#c8102e;color:#fff!important;text-decoration:none!important;font-weight:700;padding:10px 16px;border-radius:10px;font-size:14px}';
      document.head.appendChild(qcss);

      /* menu link */
      (function(){var u=document.querySelector('nav.nav ul.menu');if(!u||u.querySelector('.td-qa-li'))return;var li=document.createElement('li');li.className='td-qa-li';
        li.innerHTML='<a class="menu-link" href="'+QA+'">Ask TurboDrive</a>';
        var ev=[].filter.call(u.children,function(x){var a=x.firstElementChild;return a&&a.tagName==='A'&&/events|ഇവന്റ്/i.test(a.textContent);})[0];
        u.insertBefore(li,ev?ev.nextSibling:(u.querySelector('li.right')||null));})();

      var root=document.getElementById('td-qa');
      if(root){
        var ALL=[],cat='All',shown=10,liked={};try{liked=JSON.parse(localStorage.getItem('td-liked')||'{}');}catch(e){}
        root.className='notranslate';
        root.innerHTML='<div class="qh"><h2>🎤 Ask TurboDrive</h2><p>Real questions from Kerala\'s car &amp; bike owners, answered by the TurboDrive team.</p>'+
          '<div class="qa-ask"><textarea id="qa-q" maxlength="600" placeholder="Ask your car or bike question…" rows="1"></textarea><button class="qa-go" id="qa-go">Ask</button></div>'+
          '<div class="qa-note" id="qa-note">Free for TurboDrive members. You get the answer by email. If we feature your question here, only your first name and district are shown.</div><div class="qa-msg" id="qa-msg"></div>'+
          '<div class="qa-st" id="qa-st"></div></div><div class="qa-ch" id="qa-ch"></div><div id="qa-list"><div class="qa-e">Loading answers…</div></div>';
        var CH=['All','Cars','Bikes','EV','Buying advice','Service'];
        var chEl=root.querySelector('#qa-ch');chEl.innerHTML=CH.map(function(c){return '<button data-c="'+c+'"'+(c==='All'?' class="on"':'')+'>'+c+'</button>';}).join('');
        chEl.onclick=function(e){var b=e.target.closest('button');if(!b)return;cat=b.dataset.c;shown=10;[].forEach.call(chEl.children,function(x){x.classList.toggle('on',x===b);});draw();};
        function draw(){var el=root.querySelector('#qa-list');var L=ALL.filter(function(x){return cat==='All'||x.c.indexOf(cat)>=0;});
          if(!L.length){el.innerHTML='<div class="qa-e">'+(ALL.length?'No answers in this topic yet.':'Answers will appear here soon. Be the first to ask! 👆')+'</div>';return;}
          el.innerHTML=L.slice(0,shown).map(function(x){var wa='https://wa.me/?text='+encodeURIComponent(x.q+' – TurboDrive answers: '+QA+'#q'+x.id);
            return '<div class="qa-c" id="q'+esc(x.id)+'"><div class="qa-k">'+esc(x.c.join(' · '))+'</div><div class="qa-q">'+esc(x.q)+'</div><div class="qa-w">'+esc(x.n)+(x.d?', '+esc(x.d):'')+' · '+esc(x.t)+'</div>'+
              '<div class="qa-a"><b>TurboDrive:</b> '+esc(x.a)+'</div><div class="qa-f"><button data-h="'+esc(x.id)+'"'+(liked[x.id]?' disabled':'')+'>👍 Helpful'+(x.h?' ('+x.h+')':'')+'</button><a href="'+wa+'" target="_blank" rel="noopener">Share on WhatsApp</a></div></div>';}).join('')+
            (L.length>shown?'<button class="qa-more" id="qa-more">Show more questions</button>':'');}
        root.querySelector('#qa-list').onclick=function(e){var m=e.target.closest('#qa-more');if(m){shown+=10;draw();return;}
          var b=e.target.closest('button[data-h]');if(!b||b.disabled)return;var id=b.dataset.h,x=ALL.filter(function(y){return y.id===id;})[0];if(!x)return;
          b.disabled=true;x.h=(x.h||0)+1;liked[id]=1;try{localStorage.setItem('td-liked',JSON.stringify(liked));}catch(er){}b.textContent='👍 Helpful ('+x.h+')';api({action:'helpful',id:id}).catch(function(){});};
        qaData(true,function(r){if(!r){root.querySelector('#qa-list').innerHTML='<div class="qa-e">Couldn\'t load answers. Please refresh the page.</div>';return;}
          ALL=(r.items||[]).map(function(x){x.c=cats(x.q+' '+x.a);return x;});
          root.querySelector('#qa-st').innerHTML='<span><b>'+(r.answered||0)+'</b> questions answered</span><span><b>'+(r.month||0)+'</b> this month</span>';draw();
          var h=location.hash.match(/^#q(\d+)$/);if(h){var t=document.getElementById('q'+h[1]);if(t){t.classList.add('hl');t.scrollIntoView({block:'start'});}}});
        var q=root.querySelector('#qa-q'),go=root.querySelector('#qa-go'),msg=root.querySelector('#qa-msg');
        function mode(){var a=load(),m=!!(a&&a.s);go.textContent=m?'Ask':'Join & Ask';var n=root.querySelector('#qa-note');if(n)n.innerHTML=(m?'You get the answer by email.':'<b style="color:#fff">New here? Join TurboDrive free (one tap) to ask.</b> You get the answer by email.')+' If we feature your question here, only your first name and district are shown.';}
        mode();
        function send(text){go.disabled=true;msg.style.color='#7ddc9a';msg.textContent='Sending…';var a=load();
          api({action:'ask',session:a.s,question:text}).then(function(r){go.disabled=false;
            if(r.ok){msg.textContent='✅ Sent! TurboDrive will reply by email. You can also see it in your Profile.';q.value='';try{var B=JSON.parse(localStorage.getItem('td-act')||'{}');B.asked=(B.asked||0)+1;localStorage.setItem('td-act',JSON.stringify(B));}catch(e){}}
            else if(r.error==='session'){store(null);paintBtn();mode();msg.textContent='';try{sessionStorage.setItem('td-pq',text);}catch(e){}showJoin();if(!dlg.open)dlg.showModal();}
            else{msg.style.color='#ff8a98';msg.textContent=r.error==='limit'?'You can send 3 questions a day.':'Please try again.';}}).catch(function(){go.disabled=false;msg.style.color='#ff8a98';msg.textContent='Please try again.';});}
        go.onclick=function(){var text=q.value.trim();if(text.length<5){q.focus();return;}var a=load();
          if(a&&a.s){send(text);return;}
          try{sessionStorage.setItem('td-pq',text);}catch(e){}msg.style.color='#ccc';msg.textContent='Join TurboDrive (free, one tap) to send your question.';showJoin();if(!dlg.open)dlg.showModal();};
        dlg.addEventListener('close',function(){var a=load(),pq=null;try{pq=sessionStorage.getItem('td-pq');}catch(e){}
          mode();if(a&&a.s&&pq){try{sessionStorage.removeItem('td-pq');}catch(e){}q.value=pq;send(pq);}});
        return;
      }

      /* small box at the end of stories */
      if(!/\/\d{4}\/\d{2}\//.test(location.pathname))return;var body=document.querySelector('.post-body');if(!body||document.querySelector('.td-qa-box'))return;
      var box=document.createElement('div');box.className='td-qa-box notranslate';
      box.innerHTML='<div class="t">🎤 Ask TurboDrive</div><div class="s">Got a car or bike question? Ask the TurboDrive team. It\'s free.</div><div id="td-qa-one"></div><a class="go" href="'+QA+'">'+((load()||{}).s?'Ask your question →':'Join &amp; ask your question →')+'</a>';
      body.parentNode.insertBefore(box,body.nextSibling);
      qaData(false,function(r){var x=r&&r.items&&r.items[0];if(!x)return;var el=box.querySelector('#td-qa-one');
        el.innerHTML='<div class="one"><b>❓ '+esc(x.q)+'</b><br>'+esc(x.a.length>160?x.a.slice(0,157)+'…':x.a)+' <a href="'+QA+'#q'+esc(x.id)+'" style="color:#ff6b7d">Read →</a></div>';});
    }catch(e){}})();
  }catch(e){}})();

  /* ===== New Year fireworks: 31 Dec 2026 8:00 PM IST -> 2 Jan 2027 11:59 PM IST (test: add #fw-test to URL) ===== */
  var FW_START=Date.parse('2026-12-31T20:00:00+05:30'), FW_END=Date.parse('2027-01-02T23:59:59+05:30');
  var now=Date.now(), test=/fw-test/.test(location.hash);
  if(now>FW_END && !test){['td-xmas','td-snow'].forEach(function(i){var e=document.getElementById(i);if(e)e.style.display='none';});}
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
  function banner(){try{if(sessionStorage.getItem('td-ny-seen')&&!test)return;sessionStorage.setItem('td-ny-seen','1');sessionStorage.setItem('td-prompted','newyear');}catch(e){}
    var d=document.createElement('div');d.id='td-ny';d.className='notranslate';d.setAttribute('translate','no');
    d.innerHTML='<button aria-label="Close">\u00d7</button><div class="y">\u2728 CHEERS TO \u2728</div><div class="h">Happy New Year</div><div class="n">2027</div><div class="f">from TurboDrive India \uD83C\uDF89</div>';
    document.body.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
    function hide(){d.classList.remove('on');setTimeout(function(){d.remove();},700);}
    d.querySelector('button').onclick=hide;setTimeout(hide,8000);}
  function show27(done){try{if(sessionStorage.getItem('td-fw27')&&!test)return done();sessionStorage.setItem('td-fw27','1');}catch(e){}
    var c=document.createElement('canvas');c.id='td-fw27';c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:10000';document.body.appendChild(c);
    var g=c.getContext('2d'),w=innerWidth,h=innerHeight;c.width=w*dpr;c.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);
    var CC=[['#ff3b5c','#ff8a9b'],['#ffc531','#fff1a8'],['#33c3ff','#a8e8ff'],['#b05cff','#ff5cd6','#5cff9d','#ffc531','#33c3ff','#ff3b5c']];
    var o=document.createElement('canvas');o.width=w;o.height=h;var oc=o.getContext('2d');oc.fillStyle='#fff';oc.font='900 '+Math.min(w*.3,200)+'px Poppins,Arial,sans-serif';oc.textAlign='center';oc.textBaseline='middle';oc.fillText('2027',w/2,h*.4);
    var dd=oc.getImageData(0,0,w,h).data,pts=[],st=mob?5:6;for(var yy=0;yy<h;yy+=st)for(var xx=0;xx<w;xx+=st)if(dd[(yy*w+xx)*4+3]>128)pts.push([xx,yy]);
    var rk=[],ps=[],plan=[[0,.22,.24],[650,.78,.2],[1300,.5,.17],[1950,.5,.4]],t00=performance.now();
    plan.forEach(function(q,i){setTimeout(function(){rk.push({x:w*q[1],y:h,ty:h*q[2],i:i});},q[0]);});
    function fr(){g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
      for(var i=rk.length-1;i>=0;i--){var r=rk[i];r.y-=h*.022;g.fillStyle=CC[r.i][0];g.fillRect(r.x-1.5,r.y,3,9);
        if(r.y<=r.ty){rk.splice(i,1);var cl=CC[r.i];
          if(r.i<3){for(var k=0;k<(mob?90:140);k++){var a=Math.random()*6.283,sp=1.5+Math.random()*(mob?4:5.5);ps.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1,d:.009+Math.random()*.009,c:cl[k%2]});}}
          else{pts.forEach(function(p,k){ps.push({x:r.x,y:r.y,tx:p[0],ty:p[1],f:0,hd:100,l:1,c:cl[k%6]});});}}}
      for(i=ps.length-1;i>=0;i--){var p=ps[i],px,py;
        if(p.tx!==undefined){if(p.f<1){p.f+=.03;var e=1-Math.pow(1-Math.min(p.f,1),3);px=p.x+(p.tx-p.x)*e;py=p.y+(p.ty-p.y)*e;}
          else if(p.hd>0){p.hd--;px=p.tx;py=p.ty;}else{p.l-=.02;p.ty+=1;px=p.tx;py=p.ty;}
          g.globalAlpha=Math.max(p.l,0);g.fillStyle=p.c;g.beginPath();g.arc(px,py,mob?2.4:2.8,0,6.283);g.fill();}
        else{p.vx*=.985;p.vy=p.vy*.985+.045;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;g.globalAlpha=Math.max(p.l,0);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,2.2,0,6.283);g.fill();}
        if(p.l<=0)ps.splice(i,1);}
      g.globalAlpha=1;
      if(performance.now()-t00>2500&&!rk.length&&!ps.length){c.remove();done();return;}
      requestAnimationFrame(fr);}
    requestAnimationFrame(fr);}
  function start(){show27(function(){banner();confetti();});for(var k=0;k<(mob?3:5);k++)setTimeout(launch,5800+k*220);next=performance.now()+6500;requestAnimationFrame(frame);}
  document.addEventListener('visibilitychange',function(){if(document.hidden){running=false;}else if(cv.isConnected&&!running){running=true;requestAnimationFrame(frame);}});
  if(document.readyState==='complete')setTimeout(start,600);else addEventListener('load',function(){setTimeout(start,600);});
})();

/* ===== Bike stories: link to the bikes-under-2.5-lakh buying guide ===== */
(function(){try{
  if(!/turbodriveindia\.com$/.test(location.hostname)||!/\/\d{4}\/\d{2}\//.test(location.pathname))return;
  var G='https://www.turbodriveindia.com/2026/12/best-bikes-under-2-5-lakh-india-options.html';
  if(location.href.split(/[?#]/)[0]===G||document.getElementById('td-bikeguide'))return;
  var body=document.querySelector('.post-body');if(!body)return;
  var labs=[].map.call(document.querySelectorAll('.lbl-pick a, a[href*="/search/label/"]'),function(a){return decodeURIComponent(a.getAttribute('href')||'');}).join(' ');
  if(!/\/label\/(\u0d2c\u0d48\u0d15\u0d4d\u0d15\u0d4d|\u0d38\u0d4d\u0d15\u0d42\u0d1f\u0d4d\u0d1f\u0d7c|bike|bikes|scooter)/i.test(labs))return;
  var st=document.createElement('style');st.textContent='#td-bikeguide{display:flex;gap:12px;align-items:center;margin:22px 0;padding:14px 16px;border-radius:14px;background:#141414;border:1px solid #2a2a2a;color:#eee!important;text-decoration:none!important;font-family:Poppins,Arial,sans-serif}#td-bikeguide b{display:block;color:#fff;font-size:16px;line-height:1.35}#td-bikeguide small{display:block;color:#aaa;font-size:13px;margin-top:2px}#td-bikeguide i{font-style:normal;font-size:26px;flex:none}#td-bikeguide em{font-style:normal;color:#ff6b7d;font-weight:700;margin-left:auto;flex:none}';
  document.head.appendChild(st);
  var a=document.createElement('a');a.id='td-bikeguide';a.className='notranslate';a.href=G;
  a.innerHTML='<i>🏍️</i><span><b>Buying a bike? Best Bikes Under ₹2.5 Lakh</b><small>8 bikes compared with Kerala on-road prices</small></span><em>→</em>';
  var put=function(){body.parentNode.insertBefore(a,body.nextSibling);};
  if(location.hostname==='www.turbodriveindia.com'){fetch(G,{method:'HEAD',cache:'no-store'}).then(function(r){if(r.ok)put();}).catch(function(){});}
}catch(e){}})();

/* ===== New-stories bell: count of stories published since the reader's last look ===== */
(function(){try{
  if(!/turbodriveindia\.com$/.test(location.hostname)||document.querySelector('.td-bell'))return;
  var anchor=document.querySelector('.td-acct-btn')||document.querySelector('.head-tools [data-follow], [data-follow]');
  if(!anchor||!anchor.parentNode)return;
  var KEY='td-bell-seen',seen=0;try{seen=Number(localStorage.getItem(KEY)||0);}catch(e){}
  var css=document.createElement('style');
  css.textContent='.td-bell{position:relative;display:inline-grid;place-items:center;width:40px;height:40px;border-radius:10px;border:1px solid #3a3a3a;background:#141414;color:#eee;cursor:pointer;margin-right:8px;flex:none;padding:0}'+
    '.td-bell svg{width:20px;height:20px}.td-bell b{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#e0112b;color:#fff;font:700 11px/19px Arial,sans-serif;text-align:center;box-shadow:0 0 0 2px #0b0b0b}'+
    '.td-bell-p{position:fixed;z-index:99990;top:64px;right:12px;width:min(370px,94vw);max-height:72vh;overflow:auto;background:#141414;border:1px solid #2c2c2c;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.6);color:#eee;font-family:Poppins,Arial,sans-serif}'+
    '.td-bell-p h4{margin:0;padding:14px 16px 10px;font:700 15px Poppins,Arial,sans-serif;color:#fff;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #242424}.td-bell-p h4 button{background:none;border:0;color:#aaa;font-size:22px;cursor:pointer;line-height:1}'+
    '.td-bell-p a{display:flex;gap:10px;padding:10px 14px;border-bottom:1px solid #1f1f1f;color:#ddd!important;text-decoration:none!important;align-items:center}.td-bell-p a:hover{background:#1b1b1b}'+
    '.td-bell-p img{width:64px;height:42px;object-fit:cover;border-radius:6px;flex:none;background:#222}.td-bell-p .tt{font-size:13.5px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
    '.td-bell-p .tm{font-size:11px;color:#888;margin-top:3px}.td-bell-p .nw{color:#ff6b7d;font-weight:700}.td-bell-p .em{padding:18px;text-align:center;color:#aaa;font-size:13px}'+
    '@media (min-width:601px){.td-bell{width:32px;height:32px;border-radius:8px;margin-right:6px}.td-bell svg{width:17px;height:17px}}@media (max-width:600px){.td-bell{margin-right:6px}}';
  document.head.appendChild(css);
  var bell=document.createElement('button');bell.type='button';bell.className='td-bell notranslate';bell.setAttribute('aria-label','New stories');
  bell.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  anchor.parentNode.insertBefore(bell,anchor);
  var items=[];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ago(t){var m=Math.round((Date.now()-t)/60000);if(m<60)return Math.max(m,1)+' min ago';var h=Math.round(m/60);if(h<24)return h+' hr ago';var d=Math.round(h/24);return d+(d===1?' day ago':' days ago');}
  function badge(){var n=items.filter(function(x){return x.t>seen;}).length;var b=bell.querySelector('b');
    if(!n){if(b)b.remove();bell.setAttribute('aria-label','New stories');return;}
    if(!b){b=document.createElement('b');bell.appendChild(b);}b.textContent=n>9?'9+':n;bell.setAttribute('aria-label',n+' new stories');}
  function load(cb){try{var c=JSON.parse(sessionStorage.getItem('td-bell')||'null');if(c&&Date.now()-c.ts<6e5){cb(c.items);return;}}catch(e){}
    fetch('/feeds/posts/summary?alt=json&max-results=15').then(function(r){return r.json();}).then(function(j){
      var it=(j.feed.entry||[]).map(function(e){var l=(e.link||[]).filter(function(x){return x.rel==='alternate';})[0];
        return {t:Date.parse(e.published.$t),title:e.title.$t,url:l?l.href:'#',img:e.media$thumbnail?e.media$thumbnail.url.replace(/\/s72(-c)?\//,'/w200-h130-c/'):''};});
      try{sessionStorage.setItem('td-bell',JSON.stringify({ts:Date.now(),items:it}));}catch(e){}cb(it);}).catch(function(){cb([]);});}
  load(function(it){items=it;
    if(!seen&&items.length){seen=items[Math.min(2,items.length-1)].t-1;try{localStorage.setItem(KEY,String(seen));}catch(e){}}  // first visit: show the 3 newest as new
    badge();});
  var panel=null;
  function close(){if(panel){panel.remove();panel=null;}}
  bell.onclick=function(e){e.stopPropagation();if(panel){close();return;}
    panel=document.createElement('div');panel.className='td-bell-p notranslate';
    var newest=items.length?items[0].t:0;
    panel.innerHTML='<h4>New stories<button aria-label="Close">×</button></h4>'+(items.length?items.slice(0,10).map(function(x){var n=x.t>seen;
      return '<a href="'+esc(x.url)+'">'+(x.img?'<img loading="lazy" alt="" src="'+esc(x.img)+'">':'')+'<span><span class="tt">'+esc(x.title)+'</span><span class="tm">'+(n?'<span class="nw">NEW · </span>':'')+ago(x.t)+'</span></span></a>';}).join(''):'<div class="em">You\'re all caught up.</div>');
    document.body.appendChild(panel);
    var hb=document.querySelector('header')||bell.closest('header,.header,.site-header');if(hb){var r=hb.getBoundingClientRect();if(r.bottom>20&&r.bottom<200)panel.style.top=(r.bottom+6)+'px';}
    panel.querySelector('h4 button').onclick=close;panel.onclick=function(ev){ev.stopPropagation();};
    if(newest>seen){seen=newest;try{localStorage.setItem(KEY,String(seen));}catch(er){}badge();}};
  document.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
}catch(e){}})();

/* ===== Phone alerts: "Get TurboDrive alerts" card -> alerts.turbodriveindia.com (Allow) ===== */
(function(){try{
  var PUSH_ON=true;                                    // switch on once alerts.turbodriveindia.com is live
  var ALERTS='https://alerts.turbodriveindia.com/';
  if(!PUSH_ON||!/turbodriveindia\.com$/.test(location.hostname))return;
  function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function open(){set('td-push-asked',String(Date.now()));var w=window.open(ALERTS+'?from=site','tdpush','width=440,height=640');if(!w)location.href=ALERTS+'?from=site';}
  window.addEventListener('message',function(e){if(e.origin.replace(/\/$/,'')===ALERTS.replace(/\/$/,'')&&e.data&&e.data.tdPush){set('td-push',e.data.tdPush);var c=document.getElementById('td-push-card');if(c&&e.data.tdPush==='on')c.remove();}});
  window.tdOpenAlerts=open;
  // link inside the bell panel
  document.addEventListener('click',function(){setTimeout(function(){var p=document.querySelector('.td-bell-p');if(p&&!p.querySelector('.td-push-l')&&get('td-push')!=='on'){var a=document.createElement('a');a.className='td-push-l';a.href=ALERTS;a.style.cssText='justify-content:center;color:#ff6b7d!important;font-weight:700;font-size:13px';a.textContent='🔔 Get alerts on your phone';a.onclick=function(ev){ev.preventDefault();open();};p.appendChild(a);}},30);},true);
  if(get('td-push')==='on'||get('td-push')==='blocked')return;
  var last=Number(get('td-push-no')||0);if(Date.now()-last<7*864e5)return;
  var views=Number(get('td-push-views')||0)+1;set('td-push-views',String(views));if(views<2)return;   // from the 2nd page view
  setTimeout(function(){
    if(document.getElementById('td-pop')||document.querySelector('dialog[open]'))return;try{if(sessionStorage.getItem('td-prompted'))return;sessionStorage.setItem('td-prompted','push');}catch(e){}
    var st=document.createElement('style');st.textContent='#td-push-card{position:fixed;z-index:99980;left:12px;right:12px;bottom:14px;max-width:420px;margin:0 auto;background:#161616;border:1px solid #333;border-radius:16px;padding:16px;color:#eee;font-family:Poppins,Arial,sans-serif;box-shadow:0 -6px 30px rgba(0,0,0,.6)}#td-push-card b{font-size:16px;color:#fff}#td-push-card p{font-size:13px;color:#aaa;margin:6px 0 12px;line-height:1.45}#td-push-card .r{display:flex;gap:8px}#td-push-card button{flex:1;height:42px;border-radius:10px;font:700 14px Poppins,Arial,sans-serif;cursor:pointer}#td-push-card .y{background:#c8102e;color:#fff;border:0}#td-push-card .n{background:none;border:1px solid #444;color:#ccc}';
    document.head.appendChild(st);
    var c=document.createElement('div');c.id='td-push-card';c.className='notranslate';
    var inApp=/Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Line\/|Snapchat|; wv\)/i.test(navigator.userAgent||'');
    var ios=/iPhone|iPad|iPod/.test(navigator.userAgent||'');
    if(inApp){   // Instagram / WhatsApp / Facebook browsers cannot show alerts
      c.innerHTML='<b>🔔 Get TurboDrive alerts</b><p>Alerts don\'t work inside this app. Tap <b>⋮</b> or <b>…</b> at the top and choose <b>Open in '+(ios?'Safari':'Chrome')+'</b>, then tap “Get notifications” there.</p><div class="r"><button class="n">Not now</button><button class="y">Copy link</button></div>';
      document.body.appendChild(c);
      c.querySelector('.n').onclick=function(){set('td-push-no',String(Date.now()));c.remove();};
      c.querySelector('.y').onclick=function(){try{navigator.clipboard.writeText(location.href);this.textContent='Link copied ✓';}catch(e){}};
      return;
    }
    c.innerHTML='<b>🔔 Get TurboDrive alerts</b><p>Breaking car &amp; bike news on your phone, even when the site is closed. Free.</p><div class="r"><button class="n">Not now</button><button class="y">Get notifications</button></div>';
    document.body.appendChild(c);
    c.querySelector('.n').onclick=function(){set('td-push-no',String(Date.now()));c.remove();};
    c.querySelector('.y').onclick=function(){c.remove();open();};
  },25000);
}catch(e){}})();

/* Brand identity for Google: TurboDrive = Turbo Drive = TurboDrive India (structured data, invisible) */
(function(){try{
  if(document.getElementById('td-brand-ld'))return;
  var home=location.origin+'/';
  var ld={"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":"https://www.turbodriveindia.com/#org","name":"TurboDrive India",
     "alternateName":["TurboDrive","Turbo Drive","Turbodrive"],
     "url":"https://www.turbodriveindia.com/","logo":"https://alerts.turbodriveindia.com/icon-512.png",
     "description":"Car and bike news, drive reviews, prices and EV updates from Kerala.",
     "founder":{"@type":"Person","name":"Kevin Abraham Thomas","url":"https://www.turbodriveindia.com/p/kevin-abraham-thomas.html"},
     "sameAs":["https://www.instagram.com/turbodrive.in/","https://en.turbodriveindia.com/"]},
    {"@type":"WebSite","@id":home+"#site","name":"TurboDrive","alternateName":["TurboDrive India","Turbo Drive"],
     "url":home,"inLanguage":/^en\./.test(location.hostname)?"en":"ml","publisher":{"@id":"https://www.turbodriveindia.com/#org"},
     "potentialAction":{"@type":"SearchAction","target":home+"search?q={search_term_string}","query-input":"required name=search_term_string"}}]};
  var s=document.createElement('script');s.type='application/ld+json';s.id='td-brand-ld';s.textContent=JSON.stringify(ld);
  document.head.appendChild(s);
}catch(e){}})();

/* Light-coloured boxes inside stories (series box, notes) on the dark site: dark box, readable text */
(function(){
  if(document.getElementById('td-lightbox-fix'))return;
  var c=document.createElement('style');c.id='td-lightbox-fix';
  c.textContent='.post-body [style*="background:#f"],.post-body [style*="background: #f"],.post-body [style*="background-color:#f"],.post-body [style*="background:#e"],.post-body [style*="background:white"],.post-body [style*="background:#fff"]{background:rgba(255,255,255,.06)!important;color:inherit!important}'+
    '.post-body [style*="background:#f"] b,.post-body [style*="background:#f"] strong{color:#fff}';
  document.head.appendChild(c);
})();

/* From New Year's Day (1 Jan 2027 IST): no Santa, cap, tree or snow - only the New Year look */
(function(){
  if(Date.now() < Date.UTC(2026,11,31,18,30) && !/fw-test/.test(location.hash)) return;
  var c=document.createElement('style');c.id='td-noxmas';
  c.textContent='#td-hat,#td-tree,#td-sleigh,#td-snow{display:none!important}';
  document.head.appendChild(c);
})();

/* ===== Join box at the end of every story (join = follow; not for members or followers) ===== */
(function(){try{
  if(!/turbodriveindia\.com$/.test(location.hostname)||!/\/\d{4}\/\d{2}\//.test(location.pathname))return;
  var body=document.querySelector('.post-body');if(!body||document.getElementById('td-endf'))return;
  try{var ac=JSON.parse(localStorage.getItem('td-acct')||'null');if((ac&&ac.s)||localStorage.getItem('td-followed'))return;}catch(e){}
  var URL='https://script.google.com/macros/s/AKfycbwLJhEgOSijeiJdlxhyNe6iPyR_vuT7Ep9vyqfhlcK27bgUepk4IlxQ3y3y1VWrrJnu5A/exec',en=/^en\./.test(location.hostname);
  var st=document.createElement('style');st.textContent='#td-endf{margin:24px 0;padding:16px;border-radius:14px;background:#151515;border:1px solid #2d2d2d;font-family:Poppins,Arial,sans-serif;color:#eee}#td-endf b{display:block;color:#fff;font-size:17px}#td-endf small{display:block;color:#a8a8a8;font-size:13px;margin:4px 0 12px}#td-endf .g{display:flex;justify-content:center;min-height:44px;margin-bottom:10px}#td-endf .or{text-align:center;color:#777;font-size:12px;margin:0 0 10px}#td-endf form{display:flex;gap:8px;margin:0}#td-endf input{flex:1;min-width:0;height:44px;border-radius:10px;border:1px solid #3a3a3a;background:#0d0d0d;color:#fff;padding:0 12px;font-size:15px}#td-endf button{height:44px;border:0;border-radius:10px;background:#e0283f;color:#fff;font-weight:700;font-size:15px;padding:0 18px;cursor:pointer}#td-endf .n{font-size:11px;color:#888;margin-top:8px}#td-endf .n a,#td-endf .lk{color:#ff6b7d;cursor:pointer}';
  document.head.appendChild(st);
  var d=document.createElement('div');d.id='td-endf';d.className='notranslate';
  d.innerHTML='<b>📬 Join TurboDrive free</b><small>Get the day\'s car &amp; bike news by email at 7 PM, plus member offers.</small><div class="g"></div><div class="or">or</div><form><input type="email" required placeholder="Your email" autocomplete="email" aria-label="Your email"><input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;flex:none"><button>Join</button></form><div class="n">By continuing you agree to the TurboDrive <a href="/p/privacy-policy.html">Privacy Policy</a> and to get TurboDrive emails · Unsubscribe anytime</div>';
  body.parentNode.insertBefore(d,body.nextSibling);
  function welcome(r){var p=(r&&r.profile)||{},f=(p.name||'').split(' ')[0];
    d.innerHTML='<b style="color:#8ff0a8">🎉 You\'re in'+(f?', '+f.replace(/[<>&"]/g,''):'')+'!</b><small style="margin:6px 0 8px">You\'re a TurboDrive member. The day\'s news will reach your inbox every evening at 7 PM.</small>'+(window.tdJoin?'<span class="lk" id="td-endf-p">Personalise my news (1 min) →</span>':'');
    var pl=document.getElementById('td-endf-p');if(pl)pl.onclick=function(){window.tdJoin.open();};
    try{localStorage.setItem('td-followed','1');var fb=document.getElementById('follow-bar');if(fb)fb.style.display='none';}catch(e){}}
  var g=d.querySelector('.g');if(window.tdJoin)window.tdJoin.gbtn(g,function(stt,r){if(stt==='ok')welcome(r);});else{g.style.display='none';d.querySelector('.or').style.display='none';}
  setTimeout(function(){if(g.isConnected&&!g.children.length){g.style.display='none';var o=d.querySelector('.or');if(o)o.style.display='none';}},5000);
  var f=d.querySelector('form'),inp=f.querySelector('input[type=email]'),hp=f.querySelector('input[name=website]');
  inp.addEventListener('focus',function(){try{fetch(URL,{method:'POST',body:JSON.stringify({action:'ping',website:'warm'})}).catch(function(){});}catch(e){}},{once:true});
  f.addEventListener('submit',function(ev){ev.preventDefault();var em=inp.value.trim();if(!em||!inp.checkValidity()||hp.value)return;
    welcome(null);   // instant thank-you; the account is made in the background
    function beacon(){var bd=new URLSearchParams({email:em,lang:en?'en':'ml',page:location.pathname+'#end',website:''});try{if(!navigator.sendBeacon(URL,bd))throw 0;}catch(e){fetch(URL,{method:'POST',mode:'no-cors',keepalive:true,body:bd}).catch(function(){});}}
    if(!window.tdJoin){beacon();return;}
    window.tdJoin.email(em,function(stt,r){
      if(stt==='ok')welcome(r);
      else if(stt==='exists'){d.innerHTML='<b style="color:#8ff0a8">✅ You\'re already a TurboDrive member</b><small style="margin:6px 0 8px">Your daily email is on.</small><span class="lk" id="td-endf-s">Sign in to see your profile →</span>';document.getElementById('td-endf-s').onclick=function(){window.tdJoin.open();};beacon();}
      else beacon();});
  });
}catch(e){}})();
