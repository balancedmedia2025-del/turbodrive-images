/**
 * TurboDrive India - email follow system (Google Apps Script, runs in the TurboDrive Gmail account).
 * Website Follow box -> doPost -> "Followers" sheet.  Daily 7 PM IST -> dailyDigest() emails new stories.
 * Run setup() once (Run button), click Allow, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone) and send the /exec link to Claude.
 */
var SITE = {
  ml: {feed: 'https://www.turbodriveindia.com/feeds/posts/default?alt=json&max-results=25', home: 'https://www.turbodriveindia.com/',
       subject: '🚗 ഇന്നത്തെ TurboDrive വാർത്തകൾ', hello: 'നമസ്കാരം! ഇന്ന് TurboDrive-ൽ വന്ന പ്രധാന വാർത്തകൾ ഇതാ:',
       more: 'മുഴുവൻ വായിക്കൂ →', all: 'എല്ലാ വാർത്തകളും കാണൂ', unsub: 'ഈ ഇമെയിൽ വേണ്ടെങ്കിൽ ഒറ്റ ക്ലിക്കിൽ നിർത്താം', font: "'Noto Sans Malayalam','Manjari',Arial,sans-serif"},
  en: {feed: 'https://en.turbodriveindia.com/feeds/posts/default?alt=json&max-results=25', home: 'https://en.turbodriveindia.com/',
       subject: "🚗 Today's TurboDrive news", hello: "Hello! Here are today's top stories on TurboDrive:",
       more: 'Read more →', all: 'See all news', unsub: "Don't want these emails? Stop with one click", font: 'Arial,sans-serif'}
};
var SENDER_NAME = 'TurboDrive India';
// Later, for news@turbodriveindia.com: add it in Gmail > Settings > Accounts > Send mail as, then switch MailApp.sendEmail to
// the Gmail service send call with the option from: 'news@turbodriveindia.com'.
var LOGO_SRC = 'https://cdn.jsdelivr.net/gh/balancedmedia2025-del/turbodrive-images@main/site/follow/email-logo.png';  // embedded in each email, not linked
var LOGO_ = null;
function logo_() { if (!LOGO_) { try { LOGO_ = UrlFetchApp.fetch(LOGO_SRC).getBlob().setName('turbodrive.png'); } catch (e) { LOGO_ = null; } } return LOGO_; }

function sheet_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('SHEET_ID'), ss;
  if (id) { ss = SpreadsheetApp.openById(id); }
  else { ss = SpreadsheetApp.create('TurboDrive Followers'); p.setProperty('SHEET_ID', ss.getId()); }
  var sh = ss.getSheets()[0];
  if (sh.getLastRow() === 0) { sh.setName('Followers'); sh.appendRow(['Email', 'Language', 'Joined', 'Status', 'Token', 'Page', 'Last sent']); sh.setFrozenRows(1); }
  return sh;
}

var VIEWER = '';   // optional: an email that can open the followers sheet (view only) - left empty for now
var DAILY_LIMIT = 100;                          // free Gmail: about 100 email recipients a day

var BLOCKED_SENDERS = ['balancedmedia2025@gmail.com'];   // never run or send from these accounts
function guard_() {
  var me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (BLOCKED_SENDERS.indexOf(me) >= 0) throw new Error('Stopped: this program must run only in the TurboDrive Gmail, not ' + me);
}

function setup() {
  guard_();
  var sh = sheet_(), ss = sh.getParent();
  if (!ss.getSheetByName('Summary')) {
    var sm = ss.insertSheet('Summary');
    sm.getRange('A1:B6').setValues([
      ['Active followers', '=COUNTIF(Followers!D:D,"active")'],
      ['Unsubscribed', '=COUNTIF(Followers!D:D,"unsubscribed")'],
      ['Malayalam / English', '=COUNTIFS(Followers!D:D,"active",Followers!B:B,"ml")&" / "&COUNTIFS(Followers!D:D,"active",Followers!B:B,"en")'],
      ['Daily email limit', DAILY_LIMIT],
      ['Status', '=IF(B1>=B4,"🔴 Over the daily limit - some followers get the email a day later. Time to upgrade.",IF(B1>=B4*0.8,"🟠 Close to the daily limit ("&B1&" of "&B4&")","🟢 OK ("&B1&" of "&B4&")"))'],
      ['Last daily email', '']]);
    sm.getRange('A1:A6').setFontWeight('bold'); sm.setColumnWidth(1, 170); sm.setColumnWidth(2, 520);
  }
  try { if (VIEWER) ss.addViewer(VIEWER); } catch (err) { Logger.log('share: ' + err); }
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'dailyDigest') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyDigest').timeBased().everyDays(1).atHour(19).nearMinute(0).inTimezone('Asia/Kolkata').create();
  PropertiesService.getScriptProperties().setProperty('LAST_SENT', String(Date.now()));
  Logger.log('Ready. Followers sheet: ' + SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')).getUrl());
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function follow_(q) {
  if (q.website) return json_({ok: true});                       // spam-bot trap (hidden field)
  var email = String(q.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return json_({ok: false, error: 'email'});
  var lang = q.lang === 'en' ? 'en' : 'ml';
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_(), data = sh.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]).toLowerCase() === email) {
        sh.getRange(i + 1, 2, 1, 3).setValues([[lang, data[i][2], 'active']]);
        return json_({ok: true, again: true});
      }
    }
    sh.appendRow([email, lang, new Date(), 'active', Utilities.getUuid(), String(q.page || '').slice(0, 200)]);
  } finally { lock.releaseLock(); }
  return json_({ok: true});
}

/* ===================== TurboDrive Community: reader accounts ===================== */
var GOOGLE_CLIENT_ID = '897661341890-b54kge6lt76iu26t55d0slfg7cvuc9av.apps.googleusercontent.com';   // OAuth web client ID (TurboDrive Community project)
var READERS_HEAD = ['Reader ID', 'Email', 'Name', 'Photo', 'Sign-in', 'Joined', 'Last seen', 'District', 'Interests', 'Vehicle',
                    'Plan type', 'Plan budget', 'Plan when', 'Plan model', 'Language', 'Consent', 'Session', 'Status', 'Share ownership story', 'Ownership note'];
var C = {}; READERS_HEAD.forEach(function (h, i) { C[h] = i; });

function doPost(e) {
  var q = (e && e.parameter) || {};
  if (e && e.postData && e.postData.contents && /^\s*\{/.test(e.postData.contents)) {
    try { var b = JSON.parse(e.postData.contents); for (var k in b) q[k] = b[k]; } catch (err) {}
  }
  if (q.website) return json_({ok: true});                       // spam-bot trap
  try {
    switch (q.action) {
      case 'google': return json_(signInGoogle_(q));
      case 'join': return json_(joinEmail_(q));
      case 'code': return json_(sendCode_(q));
      case 'push_sub': return json_(pushSub_(q));
      case 'push_unsub': return json_(pushUnsub_(q));
      case 'push_list': return json_(pushList_(q));
      case 'push_drop': return json_(pushDrop_(q));
      case 'verify': return json_(verifyCode_(q));
      case 'get': return json_(withSession_(q, function (row) { return {ok: true, profile: profile_(row)}; }));
      case 'save': return json_(saveProfile_(q));
      case 'delete': return json_(deleteReader_(q));
      case 'poll': return json_(poll_(q));
      case 'vote': return json_(vote_(q));
      case 'ask': return json_(ask_(q));
      case 'interest': return json_(interest_(q));
      case 'myqs': return json_(myQuestions_(q));
      case 'qa': return json_(publicQA_());
      case 'helpful': return json_(helpful_(q));
      default: return follow_(q);
    }
  } catch (err) { Logger.log(err); return json_({ok: false, error: 'server'}); }
}

function readers_() {
  var ss = sheet_().getParent(), sh = ss.getSheetByName('Readers');
  if (!sh) { sh = ss.insertSheet('Readers', 0); sh.appendRow(READERS_HEAD); sh.setFrozenRows(1); sh.hideColumns(C['Session'] + 1); }
  else if (sh.getLastColumn() < READERS_HEAD.length) sh.getRange(1, 1, 1, READERS_HEAD.length).setValues([READERS_HEAD]);
  return sh;
}
function clean_(v, n) { return String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').trim().slice(0, n || 80); }
function list_(v, allowed) {
  var a = Array.isArray(v) ? v : String(v || '').split(',');
  return a.map(function (x) { return clean_(x, 30); }).filter(function (x) { return x && (!allowed || allowed.indexOf(x) >= 0); }).slice(0, 10).join(', ');
}
function profile_(r) {
  return {id: r[C['Reader ID']], email: r[C['Email']], name: r[C['Name']], photo: r[C['Photo']], via: r[C['Sign-in']],
    district: r[C['District']], interests: String(r[C['Interests']] || '').split(', ').filter(String), vehicle: r[C['Vehicle']],
    planType: r[C['Plan type']], planBudget: r[C['Plan budget']], planWhen: r[C['Plan when']], planModel: r[C['Plan model']],
    lang: r[C['Language']] || 'ml', shareStory: r[C['Share ownership story']] || '', storyNote: r[C['Ownership note']] || '',
    joined: r[C['Joined']] ? Utilities.formatDate(new Date(r[C['Joined']]), 'Asia/Kolkata', 'MMM yyyy') : ''};
}
function find_(sh, col, val) {
  if (!val) return -1;
  var v = sh.getRange(2, col + 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]).toLowerCase() === String(val).toLowerCase()) return i + 2;
  return -1;
}
function addFollower_(email, lang) {
  var sh = sheet_(), row = find_(sh, 0, email);
  if (row < 0) sh.appendRow([email, lang === 'en' ? 'en' : 'ml', new Date(), 'active', Utilities.getUuid(), 'community', '']);
  else if (sh.getRange(row, 4).getValue() !== 'active') sh.getRange(row, 4).setValue('active');
}
function upsert_(email, name, photo, via, lang) {
  var sh = readers_(), row = find_(sh, C['Email'], email), now = new Date(), session = Utilities.getUuid();
  if (row < 0) {
    var r = READERS_HEAD.map(function () { return ''; });
    r[C['Reader ID']] = 'TD' + Utilities.formatDate(now, 'Asia/Kolkata', 'yyMMdd') + Math.floor(1000 + Math.random() * 9000);
    r[C['Email']] = email; r[C['Name']] = name; r[C['Photo']] = photo; r[C['Sign-in']] = via; r[C['Joined']] = now; r[C['Last seen']] = now;
    r[C['Language']] = lang; r[C['Consent']] = 'Yes – ' + Utilities.formatDate(now, 'Asia/Kolkata', 'd MMM yyyy HH:mm'); r[C['Session']] = session; r[C['Status']] = 'active';
    sh.appendRow(r); row = sh.getLastRow();
  } else {
    var cur = sh.getRange(row, 1, 1, READERS_HEAD.length).getValues()[0];
    if (name) cur[C['Name']] = name; if (photo) cur[C['Photo']] = photo;
    if (via === 'google') cur[C['Sign-in']] = 'google';
    cur[C['Last seen']] = now; cur[C['Session']] = session; cur[C['Status']] = 'active';
    sh.getRange(row, 1, 1, READERS_HEAD.length).setValues([cur]);
  }
  addFollower_(email, lang);
  return {ok: true, session: session, profile: profile_(sh.getRange(row, 1, 1, READERS_HEAD.length).getValues()[0])};
}
function signInGoogle_(q) {
  if (!GOOGLE_CLIENT_ID) return {ok: false, error: 'google_off'};
  var res = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(q.credential || ''), {muteHttpExceptions: true});
  if (res.getResponseCode() !== 200) return {ok: false, error: 'token'};
  var t = JSON.parse(res.getContentText());
  var issOk = t.iss === 'accounts.google.com' || t.iss === 'https://accounts.google.com';
  if (t.aud !== GOOGLE_CLIENT_ID || !issOk || String(t.email_verified) !== 'true' || Number(t.exp) * 1000 < Date.now()) return {ok: false, error: 'token'};
  if (q.consent !== true && q.consent !== 'true' && find_(readers_(), C['Email'], String(t.email).toLowerCase()) < 0) return {ok: false, error: 'consent'};
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  var isNew = find_(readers_(), C['Email'], String(t.email).toLowerCase()) < 0;
  signLog_(t.email, isNew ? 'Joined' : 'Signed in', 'google', q.lang);
  try { return upsert_(String(t.email).toLowerCase(), clean_(t.name, 60), clean_(t.picture, 300), 'google', q.lang === 'en' ? 'en' : 'ml'); }
  finally { lock.releaseLock(); }
}
function joinEmail_(q) {
  var email = String(q.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return {ok: false, error: 'email'};
  if (q.consent !== true && q.consent !== 'true') return {ok: false, error: 'consent'};
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = readers_(), row = find_(sh, C['Email'], email);
    if (row > 0) return {ok: false, error: 'exists'};           // already a member: must sign in with Google on a new device
    signLog_(email, 'Joined', 'email', q.lang);
    return upsert_(email, clean_(q.name, 60), '', 'email', q.lang === 'en' ? 'en' : 'ml');
  } finally { lock.releaseLock(); }
}
/* ---------- Sign back in with a 6-digit email code (existing members) ---------- */
function sendCode_(q) {
  var email = String(q.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return {ok: false, error: 'email'};
  if (find_(readers_(), C['Email'], email) < 0) return {ok: false, error: 'new'};
  var cache = CacheService.getScriptCache(), nk = 'otpn:' + email, n = Number(cache.get(nk) || 0);
  if (n >= 3) return {ok: false, error: 'wait'};                       // max 3 codes an hour
  if (MailApp.getRemainingDailyQuota() < 2) return {ok: false, error: 'busy'};
  var code = String(Math.floor(100000 + Math.random() * 900000));
  cache.put('otp:' + email, code, 600); cache.put('otpt:' + email, '0', 600); cache.put(nk, String(n + 1), 3600);
  var html = '<div style="background:#eef0f3;padding:20px 0"><div style="max-width:520px;margin:0 auto;font-family:Arial,sans-serif">' +
    '<div style="background:#0b0b0b;padding:18px;text-align:center;border-radius:10px 10px 0 0"><img src="cid:tdlogo" alt="TurboDrive" height="24" style="height:24px"></div>' +
    '<div style="background:#fff;padding:24px;text-align:center"><p style="font-size:15px;color:#333;margin:0 0 14px">Your TurboDrive sign-in code is</p>' +
    '<div style="font:700 34px/1 Arial;letter-spacing:8px;color:#111;background:#f4f4f4;border-radius:10px;padding:16px 0">' + code + '</div>' +
    '<p style="font-size:13px;color:#777;margin:16px 0 0">It works for 10 minutes. If you didn\'t ask for it, you can ignore this email.</p></div>' +
    '<div style="background:#111;color:#999;font-size:12px;text-align:center;padding:14px;border-radius:0 0 10px 10px">TurboDrive India</div></div></div>';
  MailApp.sendEmail({to: email, subject: 'Your TurboDrive sign-in code: ' + code, name: SENDER_NAME,
    body: 'Your TurboDrive sign-in code is ' + code + '. It works for 10 minutes.', htmlBody: html, inlineImages: logo_() ? {tdlogo: logo_()} : {}});
  signLog_(email, 'Code sent', 'email code', q.lang);
  return {ok: true};
}
function verifyCode_(q) {
  var email = String(q.email || '').trim().toLowerCase(), code = String(q.code || '').replace(/\D/g, '');
  var cache = CacheService.getScriptCache(), saved = cache.get('otp:' + email), tries = Number(cache.get('otpt:' + email) || 0);
  if (!saved || tries >= 5) { cache.remove('otp:' + email); signLog_(email, 'Code expired / too many tries', 'email code', q.lang); return {ok: false, error: 'expired'}; }
  if (code !== saved) { cache.put('otpt:' + email, String(tries + 1), 600); signLog_(email, 'Wrong code', 'email code', q.lang); return {ok: false, error: 'code'}; }
  cache.remove('otp:' + email);
  signLog_(email, 'Signed in', 'email code', q.lang);
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { return upsert_(email, '', '', 'email', q.lang === 'en' ? 'en' : 'ml'); } finally { lock.releaseLock(); }
}

/* ---------- Sign-in log (reference only; the code itself is never stored) ---------- */
var LOG_HEAD = ['Time', 'Email', 'Event', 'Method', 'Language'];
function signLog_(email, event, method, lang) {
  try {
    var ss = sheet_().getParent(), sh = ss.getSheetByName('Sign-in log');
    if (!sh) { sh = ss.insertSheet('Sign-in log'); sh.appendRow(LOG_HEAD); sh.setFrozenRows(1); sh.getRange(1, 1, 1, LOG_HEAD.length).setFontWeight('bold'); }
    sh.appendRow([new Date(), String(email || '').toLowerCase(), event, method || '', lang === 'en' ? 'en' : 'ml']);
    if (sh.getLastRow() > 5001) sh.deleteRows(2, sh.getLastRow() - 5001);   // keep the latest 5,000 rows
  } catch (err) { Logger.log(err); }
}

/* ---------- Push notifications (alerts.turbodriveindia.com) ---------- */
// Tab "Push": one row per browser that allowed alerts. The bot reads it with a key it receives once.
var PUSH_HEAD = ['Time', 'Endpoint', 'p256dh', 'auth', 'Language', 'Status', 'From'];
function pushTab_() {
  var ss = sheet_().getParent(), sh = ss.getSheetByName('Push');
  if (!sh) { sh = ss.insertSheet('Push'); sh.appendRow(PUSH_HEAD); sh.setFrozenRows(1); sh.getRange(1, 1, 1, PUSH_HEAD.length).setFontWeight('bold'); }
  return sh;
}
function pushSub_(q) {
  var s = q.sub || {}, ep = String(s.endpoint || ''), k = s.keys || {};
  if (!/^https:\/\/[a-z0-9.-]+\//i.test(ep) || ep.length > 900 || !k.p256dh || !k.auth || String(k.p256dh).length > 200 || String(k.auth).length > 60)
    return {ok: false, error: 'sub'};
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = pushTab_(), rows = sh.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) if (rows[i][1] === ep) {
      sh.getRange(i + 1, 1, 1, 7).setValues([[new Date(), ep, k.p256dh, k.auth, String(q.lang || '').slice(0, 5), 'active', String(q.from || '').slice(0, 10)]]);
      return {ok: true};
    }
    if (rows.length > 20000) return {ok: false, error: 'full'};
    sh.appendRow([new Date(), ep, String(k.p256dh), String(k.auth), String(q.lang || '').slice(0, 5), 'active', String(q.from || '').slice(0, 10)]);
    return {ok: true};
  } finally { lock.releaseLock(); }
}
function pushMark_(ep, status) {
  var sh = pushTab_(), rows = sh.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) if (rows[i][1] === ep) { sh.getRange(i + 1, 6).setValue(status); return true; }
  return false;
}
function pushUnsub_(q) { var ep = String(q.endpoint || ''); if (!ep) return {ok: false}; pushMark_(ep, 'off'); return {ok: true}; }
function pushKeyOk_(q) {
  var p = PropertiesService.getScriptProperties(), key = p.getProperty('PUSH_KEY');
  return key && String(q.key || '') === key;
}
/** The bot's list of active browsers. The first call with claim=1 receives the key once ("trust on first use");
 *  after that every call needs it. Run resetPushKey() in the editor to issue a new key to the bot. */
function pushList_(q) {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PUSH_KEY')) {
    if (String(q.claim) !== '1') return {ok: false, error: 'nokey'};
    var key = Utilities.getUuid() + Utilities.getUuid();
    p.setProperty('PUSH_KEY', key);
    return {ok: true, key: key, subs: []};
  }
  if (!pushKeyOk_(q)) return {ok: false, error: 'key'};
  var rows = pushTab_().getDataRange().getValues().slice(1), subs = [];
  rows.forEach(function (r) { if (r[5] === 'active') subs.push({endpoint: r[1], keys: {p256dh: r[2], auth: r[3]}}); });
  return {ok: true, subs: subs};
}
function pushDrop_(q) {
  if (!pushKeyOk_(q)) return {ok: false, error: 'key'};
  var eps = [].concat(q.endpoints || []), n = 0;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { eps.forEach(function (ep) { if (pushMark_(String(ep), 'expired')) n++; }); } finally { lock.releaseLock(); }
  return {ok: true, dropped: n};
}
function resetPushKey() { guard_(); PropertiesService.getScriptProperties().deleteProperty('PUSH_KEY'); Logger.log('Push key cleared: the bot will claim a new one on its next run.'); }

function withSession_(q, fn) {
  var s = String(q.session || ''); if (s.length < 30) return {ok: false, error: 'session'};
  var sh = readers_(), row = find_(sh, C['Session'], s);
  if (row < 0) return {ok: false, error: 'session'};
  return fn(sh.getRange(row, 1, 1, READERS_HEAD.length).getValues()[0], row, sh);
}
var DISTRICTS = ['Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam', 'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad',
                 'Malappuram', 'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod', 'Outside Kerala', 'Outside India'];
var INTERESTS = ['Cars', 'Bikes', 'EV', 'Reviews', 'Launches', 'Motorsport', 'Road trips', 'Off-road'];
function saveProfile_(q) {
  return withSession_(q, function (r, row, sh) {
    var p = q.profile || {};
    if (p.name) r[C['Name']] = clean_(p.name, 60);
    r[C['District']] = DISTRICTS.indexOf(p.district) >= 0 ? p.district : '';
    r[C['Interests']] = list_(p.interests, INTERESTS);
    r[C['Vehicle']] = clean_(p.vehicle, 60);
    r[C['Plan type']] = ['SUV', 'Hatchback', 'Sedan', 'MPV', 'EV', 'Bike', 'Scooter', 'None'].indexOf(p.planType) >= 0 ? p.planType : '';
    r[C['Plan budget']] = ['Under ₹5L', '₹5–10L', '₹10–15L', '₹15–25L', '₹25L+'].indexOf(p.planBudget) >= 0 ? p.planBudget : '';
    r[C['Plan when']] = ['Within 3 months', '3–6 months', '6–12 months', 'Just looking'].indexOf(p.planWhen) >= 0 ? p.planWhen : '';
    r[C['Plan model']] = clean_(p.planModel, 60);
    r[C['Language']] = p.lang === 'en' ? 'en' : 'ml';
    r[C['Share ownership story']] = ['Yes', 'Maybe later', 'No'].indexOf(p.shareStory) >= 0 ? p.shareStory : '';
    r[C['Ownership note']] = r[C['Share ownership story']] === 'Yes' ? clean_(p.storyNote, 300) : '';
    r[C['Last seen']] = new Date();
    sh.getRange(row, 1, 1, READERS_HEAD.length).setValues([r]);
    var f = sheet_(), fr = find_(f, 0, r[C['Email']]); if (fr > 0) f.getRange(fr, 2).setValue(r[C['Language']]);
    return {ok: true, profile: profile_(r)};
  });
}
function deleteReader_(q) {
  return withSession_(q, function (r, row, sh) {
    var email = r[C['Email']]; sh.deleteRow(row);
    var f = sheet_(), fr = find_(f, 0, email); if (fr > 0) f.getRange(fr, 4).setValue('unsubscribed');
    return {ok: true, deleted: true};
  });
}

/* ---------- My TurboDrive hub: poll, Ask Kevin, event interest ---------- */
function tab_(name, head) {
  var ss = sheet_().getParent(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function polls_() {
  var sh = tab_('Polls', ['Poll ID', 'Question', 'Options (comma separated)', 'Active (yes/no)', 'Created']);
  if (sh.getLastRow() < 2) sh.appendRow(['P1', 'Best SUV under ₹15 lakh?', 'Hyundai Creta, Kia Seltos, Maruti Grand Vitara, Tata Curvv, Mahindra XUV 3XO', 'yes', new Date()]);
  return sh;
}
function activePoll_() {
  var rows = polls_().getDataRange().getValues().slice(1);
  for (var i = rows.length - 1; i >= 0; i--) if (String(rows[i][3]).toLowerCase() === 'yes')
    return {id: String(rows[i][0]), q: String(rows[i][1]), opts: String(rows[i][2]).split(',').map(function (x) { return x.trim(); }).filter(String)};
  return null;
}
function votes_() { return tab_('Votes', ['Poll ID', 'Reader ID', 'Option', 'Time']); }
function pollResult_(p, readerId) {
  var counts = p.opts.map(function () { return 0; }), mine = '', total = 0;
  votes_().getDataRange().getValues().slice(1).forEach(function (r) {
    if (String(r[0]) !== p.id) return; var k = p.opts.indexOf(String(r[2])); if (k < 0) return;
    counts[k]++; total++; if (String(r[1]) === String(readerId)) mine = String(r[2]);
  });
  return {ok: true, poll: {id: p.id, q: p.q, opts: p.opts, counts: counts, total: total, mine: mine}};
}
function poll_(q) {
  return withSession_(q, function (r) { var p = activePoll_(); if (!p) return {ok: true, poll: null}; return pollResult_(p, r[C['Reader ID']]); });
}
function vote_(q) {
  return withSession_(q, function (r) {
    var p = activePoll_(); if (!p || String(q.poll) !== p.id || p.opts.indexOf(String(q.option)) < 0) return {ok: false, error: 'poll'};
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      var sh = votes_(), rows = sh.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) if (String(rows[i][0]) === p.id && String(rows[i][1]) === String(r[C['Reader ID']])) return pollResult_(p, r[C['Reader ID']]);
      sh.appendRow([p.id, r[C['Reader ID']], String(q.option), new Date()]);
    } finally { lock.releaseLock(); }
    return pollResult_(p, r[C['Reader ID']]);
  });
}
function ask_(q) {
  return withSession_(q, function (r) {
    var text = clean_(q.question, 600); if (text.length < 5) return {ok: false, error: 'short'};
    var sh = askTab_();
    var mineToday = sh.getDataRange().getValues().slice(1).filter(function (x) { return String(x[1]) === String(r[C['Reader ID']]) && (Date.now() - new Date(x[0]).getTime()) < 864e5; }).length;
    if (mineToday >= 3) return {ok: false, error: 'limit'};
    sh.appendRow([new Date(), r[C['Reader ID']], r[C['Name']], r[C['Email']], r[C['District']], text, '', '', '']);
    return {ok: true};
  });
}
function interest_(q) {
  return withSession_(q, function (r) {
    var what = ['events', 'offers'].indexOf(q.what) >= 0 ? q.what : 'events';
    var sh = tab_('Interest', ['Time', 'Reader ID', 'Name', 'Email', 'District', 'Interested in', 'Plan model']);
    var dup = sh.getDataRange().getValues().slice(1).some(function (x) { return String(x[1]) === String(r[C['Reader ID']]) && x[5] === what; });
    if (!dup) sh.appendRow([new Date(), r[C['Reader ID']], r[C['Name']], r[C['Email']], r[C['District']], what, r[C['Plan model']]]);
    return {ok: true};
  });
}

/* ---------- Ask TurboDrive: answers ---------- */
var ASK_HEAD = ['Time', 'Reader ID', 'Name', 'Email', 'District', 'Question', 'Answer (type here)', 'Answer sent', 'Show on website (yes/no)', 'Helpful'];
function askTab_() {
  var ss = sheet_().getParent(), sh = ss.getSheetByName('Ask TurboDrive');
  if (!sh) { var old = ss.getSheetByName('Ask Kevin'); if (old) { old.setName('Ask TurboDrive'); sh = old; } }
  if (!sh) { sh = ss.insertSheet('Ask TurboDrive'); sh.appendRow(ASK_HEAD); sh.setFrozenRows(1); }
  var h = sh.getRange(1, 1, 1, ASK_HEAD.length).getValues()[0];
  if (h.join('|') !== ASK_HEAD.join('|')) { sh.getRange(1, 1, 1, ASK_HEAD.length).setValues([ASK_HEAD]); sh.getRange(1, 1, 1, ASK_HEAD.length).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function myQuestions_(q) {
  return withSession_(q, function (r) {
    var id = String(r[C['Reader ID']]), out = [];
    askTab_().getDataRange().getValues().slice(1).forEach(function (x) {
      if (String(x[1]) !== id) return;
      out.push({t: Utilities.formatDate(new Date(x[0]), 'Asia/Kolkata', 'd MMM'), q: String(x[5]), a: String(x[6] || '')});
    });
    return {ok: true, questions: out.reverse().slice(0, 10)};
  });
}
/* ---------- Ask TurboDrive: public page ---------- */
// Only rows with an answer AND "yes" in "Show on website" are public. Only first name + district are shown.
function publicQA_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('qa');
  if (hit) return JSON.parse(hit);
  var rows = askTab_().getDataRange().getValues().slice(1), now = new Date(), items = [], answered = 0, month = 0;
  rows.forEach(function (x) {
    var ans = String(x[6] || '').trim(); if (!ans) return;
    answered++;
    var d = new Date(x[0]); if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) month++;
    if (!/^\s*y(es)?\s*$/i.test(String(x[8] || ''))) return;
    items.push({id: String(d.getTime()), t: Utilities.formatDate(d, 'Asia/Kolkata', 'd MMM yyyy'),
      n: String(x[2] || '').trim().split(/\s+/)[0] || 'Reader', d: String(x[4] || '').trim(),
      q: String(x[5]), a: ans, h: Number(x[9]) || 0});
  });
  var out = {ok: true, answered: answered, month: month, items: items.reverse()};
  try { cache.put('qa', JSON.stringify(out), 120); } catch (e) {}
  return out;
}
function helpful_(q) {
  var id = String(q.id || ''); if (!/^\d{10,14}$/.test(id)) return {ok: false};
  var lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    var sh = askTab_(), rows = sh.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(new Date(rows[i][0]).getTime()) === id && String(rows[i][6] || '').trim() && /^\s*y(es)?\s*$/i.test(String(rows[i][8] || ''))) {
        var n = (Number(rows[i][9]) || 0) + 1; sh.getRange(i + 1, 10).setValue(n);
        CacheService.getScriptCache().remove('qa'); return {ok: true, h: n};
      }
    }
  } finally { lock.releaseLock(); }
  return {ok: false};
}
function answerHtml_(name, question, answer) {
  var ans = esc_(answer).replace(/\n/g, '<br>');
  return '<div style="background:#eef0f3;padding:20px 0"><div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif">' +
    '<div style="background:#0b0b0b;padding:20px;text-align:center;border-radius:10px 10px 0 0"><img src="cid:tdlogo" alt="TurboDrive" height="26" style="height:26px"><div style="color:#bbb;font:12px Arial;margin-top:8px;letter-spacing:3px">ASK TURBODRIVE</div></div>' +
    '<div style="background:#fff;padding:24px"><p style="font-size:16px;color:#333;margin:0 0 16px">Hi ' + esc_((name || '').split(' ')[0] || 'there') + ', TurboDrive answered your question 🎤</p>' +
    '<div style="background:#f6f6f6;border-left:4px solid #999;padding:12px 14px;border-radius:6px;color:#555;font-size:14px;margin-bottom:14px"><b>You asked:</b><br>' + esc_(question) + '</div>' +
    '<div style="background:#fff3f5;border-left:4px solid #c8102e;padding:12px 14px;border-radius:6px;color:#222;font-size:15px;line-height:1.6"><b>TurboDrive:</b><br>' + ans + '</div>' +
    '<div style="text-align:center;margin:22px 0 4px"><a href="https://www.turbodriveindia.com/p/ask-turbodrive.html" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:700;padding:12px 24px;border-radius:8px;display:inline-block">Ask another question</a></div></div>' +
    '<div style="background:#111;color:#999;font-size:12px;line-height:1.8;text-align:center;padding:16px;border-radius:0 0 10px 10px">TurboDrive India · Kerala\'s car &amp; bike community<br>You received this because you asked a question on TurboDrive.</div></div></div>';
}
/** Runs every 10 minutes: emails answers typed in the "Answer (type here)" column. */
function sendAnswers() {
  guard_();
  var sh = askTab_(), rows = sh.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var x = rows[i], email = String(x[3] || ''), answer = String(x[6] || '').trim();
    if (!answer || x[7] || !/@/.test(email)) continue;
    if (MailApp.getRemainingDailyQuota() < 2) break;
    try {
      MailApp.sendEmail({to: email, subject: '🎤 TurboDrive answered your question', name: SENDER_NAME,
        body: 'You asked: ' + x[5] + '\n\nTurboDrive: ' + answer + '\n\nhttps://www.turbodriveindia.com/',
        htmlBody: answerHtml_(x[2], String(x[5]), answer), inlineImages: logo_() ? {tdlogo: logo_()} : {}});
      sh.getRange(i + 1, 8).setValue(new Date());
    } catch (err) { Logger.log(email + ': ' + err); }
  }
}
/** Run once: renames the tab, sets headers and starts the 10-minute answer check. */
function setupAnswers() {
  guard_(); askTab_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'sendAnswers') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('sendAnswers').timeBased().everyMinutes(10).create();
  sendAnswers();
  Logger.log('Answers: ready');
}


/* ---------- Google Trends alerts (bot writes site/trends.json) ---------- */
var TREND_TO = 'updates.turbodriveindia@gmail.com,balancedmedia2025@gmail.com';
var TREND_JSON = 'https://raw.githubusercontent.com/balancedmedia2025-del/turbodrive-images/main/site/trends.json';
/** Runs every 2 hours (8 AM - 10 PM IST): emails trending vehicle topics the bot saved as drafts. */
function trendAlert() {
  guard_();
  var h = Number(Utilities.formatDate(new Date(), 'Asia/Kolkata', 'H'));
  if (h < 8 || h > 22) return;
  var r = UrlFetchApp.fetch(TREND_JSON + '?t=' + Date.now(), {muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) return;
  var data = JSON.parse(r.getContentText()), props = PropertiesService.getScriptProperties();
  var last = Number(props.getProperty('TREND_LAST') || 0);
  var fresh = (data.alerts || []).filter(function (a) { return a.t > last; });
  if (!fresh.length) return;
  if (MailApp.getRemainingDailyQuota() < 4) return;
  var rows = fresh.map(function (a) {
    return '<div style="border:1px solid #eee;border-radius:10px;padding:14px;margin:0 0 12px">' +
      '<div style="font:700 12px Arial;color:#c8102e;letter-spacing:1px">🔥 TRENDING: ' + esc_(a.query) + (a.traffic ? ' · ' + esc_(a.traffic) + ' searches' : '') + '</div>' +
      '<div style="font:700 16px/1.4 Arial;color:#111;margin:6px 0">' + esc_(a.title) + '</div>' +
      '<div style="font-size:13px;color:#666">Source: ' + esc_(a.source || '') + ' · Status: <b>' + esc_(a.status) + '</b></div>' +
      '<div style="margin-top:10px"><a href="' + esc_(a.edit) + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:700;padding:9px 16px;border-radius:8px;display:inline-block;font-size:14px">Open draft in Blogger</a> ' +
      '<a href="' + esc_(a.source_url) + '" style="color:#c8102e;font-size:13px;margin-left:8px">Read source</a></div></div>';
  }).join('');
  var html = '<div style="background:#eef0f3;padding:20px 0"><div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif">' +
    '<div style="background:#0b0b0b;padding:18px;text-align:center;border-radius:10px 10px 0 0"><img src="cid:tdlogo" alt="TurboDrive" height="24" style="height:24px"><div style="color:#bbb;font:12px Arial;margin-top:8px;letter-spacing:3px">TREND ALERT</div></div>' +
    '<div style="background:#fff;padding:20px"><p style="font-size:15px;color:#333;margin:0 0 14px">People in India are searching for these right now. The bot has written a draft for each. Check it, add your own take and publish.</p>' + rows + '</div>' +
    '<div style="background:#111;color:#999;font-size:12px;text-align:center;padding:14px;border-radius:0 0 10px 10px">TurboDrive India · Google Trends alert</div></div></div>';
  MailApp.sendEmail({to: TREND_TO, subject: '🔥 TurboDrive trend alert: ' + fresh[0].query + (fresh.length > 1 ? ' +' + (fresh.length - 1) + ' more' : ''),
    name: SENDER_NAME, body: fresh.map(function (a) { return 'TRENDING: ' + a.query + '\n' + a.title + '\nDraft: ' + a.edit; }).join('\n\n'),
    htmlBody: html, inlineImages: logo_() ? {tdlogo: logo_()} : {}});
  props.setProperty('TREND_LAST', String(Math.max.apply(null, fresh.map(function (a) { return a.t; }))));
}
/** Run once: starts the 2-hourly trend alert. */
function setupTrends() {
  guard_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'trendAlert') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('trendAlert').timeBased().everyHours(2).create();
  Logger.log('Trend alerts: ready');
}

function doGet(e) {
  var q = (e && e.parameter) || {};
  var msg = 'TurboDrive India';
  if (q.unsub) {
    var sh = sheet_(), data = sh.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (data[i][4] === q.unsub) { sh.getRange(i + 1, 4).setValue('unsubscribed'); msg = 'You have been unsubscribed. ഇനി ഇമെയിൽ വരില്ല.'; break; }
    }
  }
  return HtmlService.createHtmlOutput('<div style="font:18px Arial;text-align:center;padding:60px 20px">' + msg +
    '<br><br><a href="https://www.turbodriveindia.com/">turbodriveindia.com</a></div>').setTitle('TurboDrive India');
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function stories_(lang, since) {
  var j = JSON.parse(UrlFetchApp.fetch(SITE[lang].feed, {muteHttpExceptions: true}).getContentText());
  return ((j.feed && j.feed.entry) || []).filter(function (e) { return Date.parse(e.published.$t) > since; }).map(function (e) {
    var link = e.link.filter(function (l) { return l.rel === 'alternate'; })[0].href, html = (e.content && e.content.$t) || '';
    var th = e.media$thumbnail && e.media$thumbnail.url, m = /<img[^>]+src=["']([^"']+)/i.exec(html);
    if (!th && m) th = m[1];
    if (th) th = th.replace(/\/s72(-c)?\//, '/w640-h360-c/');
    var text = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return {t: e.title.$t, l: link, i: th, x: text.slice(0, 170) + '…', c: ((e.category || [])[0] || {}).term || ''};
  });
}

function emailHtml_(lang, list, token, webapp) {
  var S = SITE[lang], f = S.font, top = list[0], h = '';
  h += '<div style="background:#eef0f3;padding:20px 0"><div style="max-width:600px;margin:0 auto;font-family:' + f + '">';
  h += '<div style="background:#0b0b0b;padding:22px;text-align:center;border-radius:10px 10px 0 0"><img src="cid:tdlogo" alt="TurboDrive" height="28" style="height:28px"><div style="color:#bbb;font:12px Arial;margin-top:8px;letter-spacing:3px">DAILY CAR &amp; BIKE NEWS</div></div>';
  h += '<div style="background:#fff;padding:24px 24px 8px"><p style="font-size:16px;color:#333;margin:0 0 18px">' + S.hello + '</p>';
  h += '<a href="' + top.l + '" style="text-decoration:none;color:#111;display:block">' + (top.i ? '<img src="' + top.i + '" width="552" style="width:100%;max-width:552px;border-radius:10px;display:block" alt="">' : '') +
       '<div style="color:#c8102e;font:700 11px Arial;letter-spacing:1.5px;margin:12px 0 4px;text-transform:uppercase">' + esc_(top.c) + '</div>' +
       '<div style="font-weight:700;font-size:21px;line-height:1.4">' + esc_(top.t) + '</div><div style="font-size:15px;line-height:1.6;color:#444;margin-top:6px">' + esc_(top.x) + '</div>' +
       '<div style="margin-top:10px;font-weight:700;color:#c8102e">' + S.more + '</div></a>';
  list.slice(1, 8).forEach(function (o) {
    h += '<a href="' + o.l + '" style="text-decoration:none;color:#111;display:block;border-top:1px solid #eee;margin-top:18px;padding-top:14px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>' +
         (o.i ? '<td width="132" valign="top"><img src="' + o.i + '" width="120" height="68" style="border-radius:8px;object-fit:cover;display:block" alt=""></td>' : '') +
         '<td valign="top"><div style="color:#c8102e;font:700 10px Arial;letter-spacing:1.5px;text-transform:uppercase">' + esc_(o.c) + '</div><div style="font-weight:700;font-size:16px;line-height:1.45">' + esc_(o.t) + '</div></td></tr></table></a>';
  });
  h += '<div style="text-align:center;margin:24px 0 18px"><a href="' + S.home + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:700;padding:13px 26px;border-radius:8px;display:inline-block">' + S.all + '</a></div></div>';
  h += '<div style="background:#111;color:#999;font-size:12px;line-height:1.8;text-align:center;padding:18px;border-radius:0 0 10px 10px">TurboDrive India · Kerala\'s car &amp; bike news<br>Instagram @turbodrive.in<br>' +
       '<a href="' + webapp + '?unsub=' + token + '" style="color:#ccc">Unsubscribe</a> · ' + S.unsub + '</div></div></div>';
  return h;
}

function dailyDigest() {
  guard_();
  var p = PropertiesService.getScriptProperties(), since = Number(p.getProperty('LAST_SENT') || (Date.now() - 864e5)), now = Date.now();
  var webapp = ScriptApp.getService().getUrl(), sh = sheet_(), rows = sh.getDataRange().getValues().slice(1);
  var tz = 'Asia/Kolkata', day = Utilities.formatDate(new Date(), tz, 'd MMM');
  ['ml', 'en'].forEach(function (lang) {
    var list = stories_(lang, since); if (!list.length) return;
    var todo = [];
    rows.forEach(function (r, k) { if (r[3] === 'active' && r[1] === lang) todo.push({r: r, row: k + 2, last: r[6] ? new Date(r[6]).getTime() : 0}); });
    todo.sort(function (a, b) { return a.last - b.last; });   // whoever waited longest goes first
    todo.forEach(function (o) {
      var r = o.r;
      if (MailApp.getRemainingDailyQuota() < 2) return;
      try {
        MailApp.sendEmail({to: r[0], subject: SITE[lang].subject + ' – ' + day, name: SENDER_NAME,
          body: list.map(function (o) { return o.t + '\n' + o.l; }).join('\n\n'), htmlBody: emailHtml_(lang, list, r[4], webapp), inlineImages: logo_() ? {tdlogo: logo_()} : {}});
        sh.getRange(o.row, 7).setValue(new Date());
      } catch (err) { Logger.log(r[0] + ': ' + err); }
    });
  });
  p.setProperty('LAST_SENT', String(now));
  try { var sm = sh.getParent().getSheetByName('Summary'); if (sm) sm.getRange('B6').setValue(new Date()); } catch (err) {}
}

/** Send yourself a test email now (to the account owner). */
function testEmail() {
  guard_();
  var me = Session.getEffectiveUser().getEmail(), list = stories_('ml', Date.now() - 7 * 864e5);
  MailApp.sendEmail({to: me, subject: SITE.ml.subject + ' (test)', body: 'test', name: SENDER_NAME, htmlBody: emailHtml_('ml', list.slice(0, 5), 'test', ScriptApp.getService().getUrl() || '#'), inlineImages: logo_() ? {tdlogo: logo_()} : {}});
}
