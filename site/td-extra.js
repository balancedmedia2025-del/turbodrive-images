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
    function store(v){try{if(v)localStorage.setItem('td-acct',JSON.stringify(v));else localStorage.removeItem('td-acct');}catch(e){}}
    function load(){try{return JSON.parse(localStorage.getItem('td-acct')||'null');}catch(e){return null;}}
    function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML;}
    function api(b){return fetch(API,{method:'POST',body:JSON.stringify(b)}).then(function(r){return r.json();});}
    var css=document.createElement('style');
    css.textContent='.td-acct-btn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px;border-radius:10px;border:1px solid #3a3a3a;background:#141414;color:#eee;font:600 14px/1 Poppins,Arial,sans-serif;cursor:pointer;margin-right:8px;white-space:nowrap}.td-acct-btn img,.td-acct-btn i{width:24px;height:24px;border-radius:50%;object-fit:cover;flex:none;display:grid;place-items:center;font-style:normal;font-size:12px;background:#c8102e;color:#fff}'+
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
    '#td-gbtn{display:flex;justify-content:center;min-height:44px;margin-top:6px}.td-join-link{display:block;text-align:center;margin-top:12px;color:#ff6b7d;font-weight:600;font-size:14px;cursor:pointer}'+
    '#td-gbtn iframe{color-scheme:normal!important}'+
    '@media (min-width:601px){.head-tools input{width:290px!important;min-width:0!important;flex:0 1 290px!important}.td-acct-btn{height:32px;border-radius:8px;font-size:13px;padding:0 12px;margin-right:6px}.td-acct-btn img,.td-acct-btn i{width:20px;height:20px}}'+
    '@media (max-width:600px){.td-acct-btn span{display:none}.td-acct-btn{padding:0 10px;margin-right:6px}}';
    document.head.appendChild(css);
    var dlg=document.createElement('dialog');dlg.id='td-acct';dlg.className='notranslate';document.body.appendChild(dlg);
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    var btn=document.createElement('button');btn.type='button';btn.className='td-acct-btn';
    var fb=document.querySelector('.head-tools [data-follow], [data-follow]');
    if(fb&&fb.parentNode)fb.parentNode.insertBefore(btn,fb);
    function paintBtn(){var a=load();
      if(a&&a.p){var p=a.p;btn.innerHTML=(p.photo?'<img alt="" src="'+esc(p.photo)+'" referrerpolicy="no-referrer">':'<i>'+esc((p.name||p.email||'?').charAt(0).toUpperCase())+'</i>')+'<span>'+T.profile+'</span>';}
      else btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>'+T.join+'</span>';}
    paintBtn();
    function open(){var a=load();if(a&&a.s)showProfile(a);else showJoin();if(!dlg.open)dlg.showModal();}
    btn.addEventListener('click',open);window.tdOpenAccount=open;
    var fd=document.getElementById('follow-dlg');
    if(fd&&!fd.querySelector('.td-join-link')){var jl=document.createElement('a');jl.className='td-join-link';jl.textContent='⭐ Join the TurboDrive Community →';jl.addEventListener('click',function(){try{fd.close();}catch(e){}open();});(fd.querySelector('.follow-list')||fd).appendChild(jl);}
    function gis(cb){if(window.google&&google.accounts&&google.accounts.id)return cb();var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=cb;document.head.appendChild(s);}
    function done(r,msg){if(r&&r.ok){store({s:r.session,p:r.profile});paintBtn();showProfile(load(),true);try{if(window.gtag)gtag('event','sign_up',{method:r.profile.via});}catch(e){}}else{msg.textContent=r&&r.error==='exists'?T.exists:r&&r.error==='consent'?T.needc:T.err;}}
    function showJoin(){
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><h3>'+T.jt+'</h3><p class="s">'+T.js+'</p><div class="pk"><b>📰</b>'+T.p1+'</div><div class="pk"><b>🎁</b>'+T.p2+'</div><div class="pk"><b>🏍️</b>'+T.p3+'</div>'+
        '<label class="ck"><input type="checkbox" id="td-cons"><span>'+T.consent+'</span></label><div id="td-gbtn"></div><div class="or">'+T.or+'</div>'+
        '<input type="email" id="td-em" placeholder="'+T.email+'" autocomplete="email"><input type="text" id="td-nm" placeholder="'+T.name+'" autocomplete="name"><input type="text" name="website" id="td-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;height:1px;width:1px">'+
        '<button class="btn" id="td-jb">'+T.jbtn+'</button><div class="msg" id="td-msg"></div><div class="nt">'+T.note+'</div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      var msg=dlg.querySelector('#td-msg'),cons=dlg.querySelector('#td-cons');
      gis(function(){try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,ux_mode:'popup',callback:function(res){
          if(!cons.checked){msg.textContent=T.needc;return;}msg.textContent='…';
          api({action:'google',credential:res.credential,consent:true,lang:en?'en':'ml'}).then(function(r){done(r,msg);}).catch(function(){msg.textContent=T.err;});}});
        google.accounts.id.renderButton(dlg.querySelector('#td-gbtn'),{theme:'filled_black',size:'large',text:'continue_with',shape:'pill',width:Math.min(380,dlg.clientWidth-44)});}catch(e){}});
      dlg.querySelector('#td-jb').onclick=function(){var em=dlg.querySelector('#td-em');
        if(!cons.checked){msg.textContent=T.needc;return;}if(!em.value||!em.checkValidity()){em.focus();return;}
        var b=this;b.disabled=true;msg.textContent='…';
        api({action:'join',email:em.value.trim(),name:dlg.querySelector('#td-nm').value,consent:true,lang:en?'en':'ml',website:dlg.querySelector('#td-hp').value}).then(function(r){b.disabled=false;done(r,msg);}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
    }
    function chips(name,opts,val,multi){return '<div class="ch" data-k="'+name+'"'+(multi?' data-m="1"':'')+'>'+opts.map(function(o){var on=multi?(val||[]).indexOf(o)>=0:val===o;return '<button type="button" class="'+(on?'on':'')+'" data-v="'+esc(o)+'">'+esc(o)+'</button>';}).join('')+'</div>';}
    function showProfile(a,fresh){
      var p=a.p||{};
      dlg.innerHTML='<div class="w"><button class="x" aria-label="Close">×</button><div class="me">'+(p.photo?'<img alt="" src="'+esc(p.photo)+'" referrerpolicy="no-referrer">':'<i>'+esc((p.name||p.email||'?').charAt(0).toUpperCase())+'</i>')+'<div><h3>'+T.welcome+(p.name?', '+esc(p.name.split(' ')[0]):'')+'! 👋</h3><div class="s" style="margin:0">'+esc(p.email)+'</div></div></div>'+
        '<p class="s">'+T.about+'</p>'+
        '<div class="lb">'+T.nm+'</div><input type="text" id="f-name" value="'+esc(p.name)+'">'+
        '<div class="lb">'+T.dist+'</div><select id="f-dist"><option value="">'+T.choose+'</option>'+DIST.map(function(d){return '<option'+(p.district===d?' selected':'')+'>'+d+'</option>';}).join('')+'</select>'+
        '<div class="lb">'+T.ints+'</div>'+chips('interests',INTS,p.interests,1)+
        '<div class="lb">'+T.veh+'</div><input type="text" id="f-veh" placeholder="'+T.vehph+'" value="'+esc(p.vehicle)+'">'+
        '<div class="lb">'+T.plan+'</div>'+chips('planType',PT,p.planType)+
        '<div class="lb">'+T.model+'</div><input type="text" id="f-model" placeholder="'+T.modelph+'" value="'+esc(p.planModel)+'">'+
        '<div class="lb">'+T.when+'</div>'+chips('planWhen',PW,p.planWhen)+
        '<div class="lb">'+T.budget+'</div>'+chips('planBudget',PB,p.planBudget)+
        '<div class="lb">'+T.lang+'</div>'+chips('lang',['Malayalam','English'],p.lang==='en'?'English':'Malayalam')+
        '<button class="btn" id="f-save">'+T.save+'</button><div class="msg" id="f-msg"></div>'+
        '<div class="lk"><button id="f-out">'+T.out+'</button><button class="dl" id="f-del">'+T.del+'</button></div></div>';
      dlg.querySelector('.x').onclick=function(){dlg.close();};
      [].forEach.call(dlg.querySelectorAll('.ch'),function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
        if(g.dataset.m)b.classList.toggle('on');else{var was=b.classList.contains('on');[].forEach.call(g.children,function(c){c.classList.remove('on');});if(!was)b.classList.add('on');}});});
      function val(k){var g=dlg.querySelector('.ch[data-k='+k+']');var on=[].filter.call(g.children,function(c){return c.classList.contains('on');}).map(function(c){return c.dataset.v;});return g.dataset.m?on:(on[0]||'');}
      var msg=dlg.querySelector('#f-msg');
      dlg.querySelector('#f-save').onclick=function(){var b=this;b.disabled=true;msg.className='msg';msg.textContent='…';
        var prof={name:dlg.querySelector('#f-name').value,district:dlg.querySelector('#f-dist').value,interests:val('interests'),vehicle:dlg.querySelector('#f-veh').value,planType:val('planType'),planModel:dlg.querySelector('#f-model').value,planWhen:val('planWhen'),planBudget:val('planBudget'),lang:val('lang')==='English'?'en':'ml'};
        api({action:'save',session:a.s,profile:prof}).then(function(r){b.disabled=false;
          if(r.ok){a.p=r.profile;store(a);paintBtn();msg.className='msg ok';msg.textContent=T.saved;try{if(window.gtag)gtag('event','profile_save');}catch(e){}b.disabled=true;setTimeout(function(){try{dlg.close();}catch(e){}},1200);}
          else if(r.error==='session'){store(null);paintBtn();showJoin();}else msg.textContent=T.err;}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
      dlg.querySelector('#f-out').onclick=function(){store(null);paintBtn();try{google.accounts.id.disableAutoSelect();}catch(e){}dlg.close();};
      var arm=false;dlg.querySelector('#f-del').onclick=function(){var b=this;if(!arm){arm=true;b.textContent=T.del2;return;}
        b.disabled=true;api({action:'delete',session:a.s}).then(function(r){store(null);paintBtn();dlg.innerHTML='<div class="w"><h3>'+T.deleted+'</h3><button class="btn" id="f-cl">OK</button></div>';dlg.querySelector('#f-cl').onclick=function(){dlg.close();};}).catch(function(){b.disabled=false;msg.textContent=T.err;});};
    }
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
