{
const ENDPOINT = "https://script.google.com/macros/s/AKfycbxyK6FTc5kP0dyRWsyn-EltWcqptP17u_4iR_GJrH2qvXPNLEVR-zh3VuCRAMMgNLDB/exec";
const URL_LIVE = location.origin + location.pathname;
const REF = (new URLSearchParams(location.search).get("ref") || "").replace(/[^a-z0-9]/gi, "").slice(0, 12);
const MILES = [100, 500, 1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
const HI = document.documentElement.lang === "hi";
const nf = n => Number(n).toLocaleString("en-IN");

const T = HI ? {
  goal: (n, g) => (n === 1 ? "प्रशंसक ने" : "प्रशंसकों ने") + " हस्ताक्षर किए हैं। अगला लक्ष्य: " + nf(g),
  stick: n => " · " + nf(n) + " प्रशंसक",
  first: "बदलाव की मांग कर रहे प्रशंसकों के साथ जुड़िए।",
  recent: "अभी साइन किया: ",
  mine0: "आपके लिंक से अभी तक कोई नहीं जुड़ा। अपने ग्रुप में सबसे पहले शेयर करें।",
  mineN: n => "आपके लिंक से अब तक " + n + " प्रशंसक जुड़ चुके हैं। शेयर करते रहिए।",
  share: link => `मैंने BCCI को लिखे खुले पत्र पर साइन किया है: गौतम गंभीर की जगह नया हेड कोच लाइए। विराट और रोहित अब भी शतक बना रहे हैं। उन्हें और पूरी टीम को ऐसा कोच चाहिए जो टीम को जोड़े, तोड़े नहीं। भारतीय क्रिकेट किसी एक व्यक्ति से बड़ा है। आप भी साइन करें: ${link}`,
  xFrom: "BCCI को", xTo: ".@BCCI को",
  card: { brand: "Better Cricket", kicker: "BCCI को खुला पत्र", signed: "मैंने साइन किया।", head: "अब भारत को नया हेड कोच चाहिए।", sub: "खिलाड़ी तब सबसे अच्छा खेलते हैं जब वे सुरक्षित महसूस करें और उन्हें लय बनाने का समय मिले।", cta: "आप भी साइन करें। लिंक मेरी स्टोरी में।" },
  serif: '"Noto Serif Devanagari", "Source Serif 4", serif', sans: '"Noto Sans Devanagari", Inter, sans-serif',
  igMaking: "कार्ड बन रहा है...", ig: "Instagram स्टोरी", igSaved: "सेव हो गया। अपनी स्टोरी में लगाएं",
  copied: "कॉपी हो गया",
  errName: "कृपया अपना पहला और अंतिम नाम लिखें।", errEmail: "कृपया अपना ईमेल पता जांचें।", errTick: "अपना नाम जोड़ने के लिए बॉक्स पर टिक करें।",
  signing: "साइन हो रहा है...", errSave: "आपका हस्ताक्षर सेव नहीं हुआ। कृपया थोड़ी देर में फिर कोशिश करें।", signBtn: "पत्र पर साइन करें",
  noComments: "अभी कोई टिप्पणी नहीं। पहली टिप्पणी आपकी हो।", commentsFail: "टिप्पणियां लोड नहीं हो सकीं। कृपया पेज रीफ़्रेश करें।",
  errComment: "कृपया अपनी टिप्पणी लिखें।", posted: "पोस्ट हो गई। धन्यवाद। यह पत्र के नीचे दिखेगी।", postFail: "आपकी टिप्पणी पोस्ट नहीं हुई। कृपया फिर कोशिश करें।",
  locale: "hi-IN"
} : {
  goal: (n, g) => (n === 1 ? "fan has" : "fans have") + " signed. Help us reach " + nf(g) + ".",
  stick: n => " · " + nf(n) + " fans have",
  first: "Join the fans calling for change.",
  recent: "Just signed: ",
  mine0: "Your link hasn't brought anyone yet. Be the first in your group to share it.",
  mineN: n => "Your link has brought " + n + (n === 1 ? " fan" : " fans") + " so far. Keep going.",
  share: link => `I signed the open letter asking the BCCI to replace Gautam Gambhir. Virat and Rohit are still scoring hundreds. They and this team need a coach who builds the team, not one who breaks it apart. Indian cricket is bigger than any one man. Add your name: ${link}`,
  xFrom: "asking the BCCI", xTo: "asking .@BCCI",
  card: { brand: "Better Cricket", kicker: "Open letter to the BCCI", signed: "I signed.", head: "It's time for a new India head coach.", sub: "Players play their best when they feel safe and have time to build a rhythm.", cta: "Add your name. Link in my story." },
  serif: '"Source Serif 4", Georgia, serif', sans: 'Inter, sans-serif',
  igMaking: "Making your card...", ig: "Instagram story", igSaved: "Saved. Add it to your story",
  copied: "Copied",
  errName: "Please add your first and last name.", errEmail: "Please check your email address.", errTick: "Please tick the box to add your name.",
  signing: "Signing...", errSave: "Your signature didn't save. Please try again in a moment.", signBtn: "Sign the letter",
  noComments: "No comments yet. Be the first.", commentsFail: "Comments could not load. Please refresh the page.",
  errComment: "Please write a comment.", posted: "Posted. Thank you. You'll see it under the letter.", postFail: "Your comment didn't post. Please try again.",
  locale: undefined
};

const countries = [["India","भारत"],["United Arab Emirates","संयुक्त अरब अमीरात"],["United Kingdom","यूनाइटेड किंगडम"],["United States","अमेरिका"],["Australia","ऑस्ट्रेलिया"],["Canada","कनाडा"],["Singapore","सिंगापुर"],["Malaysia","मलेशिया"],["New Zealand","न्यूज़ीलैंड"],["South Africa","दक्षिण अफ्रीका"],["Saudi Arabia","सऊदी अरब"],["Qatar","क़तर"],["Other","अन्य"]];
const $ = id => document.getElementById(id);
$("co").innerHTML = countries.map(([en, hi]) => `<option value="${en}">${HI ? hi : en}</option>`).join("");

const SHOW_AT = 100; // the real count is shown once it reaches this
function showCount(n){
  n = Number(n) || 0;
  const goal = MILES.find(m => m > n) || n;
  const show = n >= SHOW_AT;
  $("count").hidden = !show;
  $("fill").parentElement.hidden = !show;
  $("count").textContent = nf(n);
  $("count2").textContent = show ? nf(n) + " " : "";
  $("goal").textContent = show ? T.goal(n, goal) : T.first;
  $("fill").style.width = Math.min(100, n / goal * 100) + "%";
  $("stickN").textContent = show ? T.stick(n) : "";
}
function renderRecent(list){
  if (!list || !list.length) return;
  const el = $("recent"); el.textContent = T.recent;
  list.slice(0, 3).forEach((r, i) => {
    const b = document.createElement("b"); b.textContent = r.name + (r.country ? " (" + r.country + ")" : "");
    el.append(b, document.createTextNode(i < Math.min(3, list.length) - 1 ? ", " : ""));
  });
  el.hidden = false;
}
function onCount(j){ showCount(j.count); renderRecent(j.recent); }
showCount(0);

function who(d){ return { name: d.first + (d.last ? " " + d.last[0].toUpperCase() + "." : ""), country: d.country === "Other" ? "" : d.country }; }
let signer = null;
try { signer = JSON.parse(localStorage.getItem("pwho") || "null"); } catch (e) {}
let myCode = "";
function showShare(code){
  if (signer) $("whyAs").textContent = signer.name + (signer.country ? ", " + signer.country : "");
  try { if (localStorage.getItem("pcommented")) $("why").hidden = true; } catch (e) {}
  if (!signer) $("why").hidden = true;
  const link = URL_LIVE + (code ? "?ref=" + code : "");
  const txt = T.share(link);
  $("msgTxt").value = txt;
  $("sWa").href = "https://wa.me/?text=" + encodeURIComponent(txt);
  $("sX").href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(txt.replace(T.xFrom, T.xTo) + " #NewCoachNow");
  $("sFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(link);
  $("f").hidden = true; $("share").hidden = false;
  myCode = code || ""; loadMine();
  document.body.classList.add("signed"); $("stick").classList.add("off");
}
function loadMine(){
  if (!myCode) return;
  fetch(ENDPOINT + "?action=ref&code=" + encodeURIComponent(myCode)).then(r => r.json()).then(j => {
    if (!j.ok || typeof j.brought !== "number") return;
    $("mine").textContent = j.brought === 0 ? T.mine0 : T.mineN(j.brought);
    $("mine").hidden = false;
  }).catch(() => {});
}
setInterval(loadMine, 60000);

function wrap(ctx, text, maxW){
  const words = text.split(" "), lines = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
async function storyCard(){
  const C = T.card;
  try { await document.fonts.load('700 110px ' + T.serif, C.head); await document.fonts.load('700 40px ' + T.sans, C.kicker); } catch (e) {}
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const x = c.getContext("2d"), L = 90, W = 900;
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "#1a1a1a"; x.font = '700 46px Inter, sans-serif'; x.fillText(C.brand, L, 190);
  x.fillStyle = "#b3121f"; x.font = '600 34px ' + T.sans; x.textAlign = "right"; x.fillText(C.kicker, L + W, 190); x.textAlign = "left";
  x.fillStyle = "#e3e3e3"; x.fillRect(L, 230, W, 3);
  x.fillStyle = "#b3121f"; x.font = '700 130px ' + T.serif; x.fillText(C.signed, L, 480);
  x.fillStyle = "#1a1a1a"; x.font = '700 84px ' + T.serif;
  let y = 650; for (const ln of wrap(x, C.head, W)) { x.fillText(ln, L, y); y += 110; }
  x.fillStyle = "#444"; x.font = '400 46px ' + T.sans; y += 50;
  for (const ln of wrap(x, C.sub, W)) { x.fillText(ln, L, y); y += 70; }
  x.fillStyle = "#b3121f"; x.beginPath(); x.roundRect(L, 1500, W, 150, 24); x.fill();
  x.fillStyle = "#fff"; x.font = '700 60px Inter, sans-serif'; x.textAlign = "center"; x.fillText("better-cricket.com", 540, 1597);
  x.fillStyle = "#555"; x.font = '500 38px ' + T.sans; x.fillText(C.cta, 540, 1730); x.textAlign = "left";
  x.fillStyle = "#b3121f"; x.fillRect(0, 1880, 1080, 40);
  return new Promise(r => c.toBlob(r, "image/png"));
}
$("sIg").onclick = async () => {
  const b = $("sIg"); b.textContent = T.igMaking;
  const blob = await storyCard();
  const file = new File([blob], "better-cricket-i-signed.png", { type: "image/png" });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); b.textContent = T.ig; return; }
  } catch (e) { b.textContent = T.ig; return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove();
  b.textContent = T.igSaved;
};
const io = new IntersectionObserver(es => { if (!document.body.classList.contains("signed")) $("stick").classList.toggle("off", es[0].isIntersecting); });
io.observe($("sign"));
$("sCp").onclick = () => {
  const done = () => { $("sCp").textContent = T.copied; };
  try { navigator.clipboard.writeText($("msgTxt").value).then(done, () => { $("msgTxt").select(); document.execCommand("copy"); done(); }); }
  catch (e) { $("msgTxt").select(); document.execCommand("copy"); done(); }
};
try { const c = localStorage.getItem("pcode"); if (c) showShare(c); } catch (e) {}

const wait = ms => new Promise(r => setTimeout(r, ms));
async function call(fn, data, tries){
  tries = tries || 4;
  for (let n = tries; n > 0; n--) {
    try {
      let r;
      if (fn === "getCount" || fn === "getComments") {
        r = await fetch(ENDPOINT + "?action=" + (fn === "getCount" ? "count" : "comments"));
      } else {
        r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({ action: fn === "sign" ? "sign" : "comment" }, data)) });
      }
      const j = await r.json();
      if (!j.ok) {
        if (n > 1 && /lock|timed out|Service|too many|try again/i.test(j.error || "")) { await wait(1500 + Math.random() * 2500); continue; }
        throw new Error(j.error || "Failed");
      }
      return fn === "getComments" ? j.comments : j;
    } catch (e) {
      if (n <= 1 || /name|email|tick|comment/i.test(e.message)) throw e.message;
      await wait(1500 + Math.random() * 2500);
    }
  }
}
call("getCount", null, 2).then(onCount).catch(() => {});

$("f").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("msg"); msg.classList.add("err");
  const d = { first: $("fn").value.trim(), last: $("ln").value.trim(), email: $("em").value.trim(), country: $("co").value, phone: "", consent: $("ok").checked, consentText: $("consentText").textContent, ref: REF, website: $("hp").value };
  if (!d.first || !d.last) { msg.textContent = T.errName; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { msg.textContent = T.errEmail; return; }
  if (!d.consent) { msg.textContent = T.errTick; return; }
  $("go").disabled = true; $("go").textContent = T.signing;
  call("sign", d).then(r => {
    try { localStorage.setItem("pcode", r.code || ""); localStorage.setItem("pwho", JSON.stringify(who(d))); } catch (e) {}
    signer = who(d); showCount(r.count); msg.classList.remove("err"); showShare(r.code);
  }).catch(m => {
    msg.textContent = /name/.test(m) ? T.errName : /email/.test(m) ? T.errEmail : /tick/.test(m) ? T.errTick : T.errSave;
    $("go").disabled = false; $("go").textContent = T.signBtn;
  });
});

function renderComments(list){
  const ul = $("clist"); ul.textContent = "";
  if (!list.length) { const li = document.createElement("li"); li.className = "note"; li.textContent = T.noComments; ul.append(li); return; }
  for (const c of list) {
    const li = document.createElement("li");
    const w = document.createElement("div"); w.className = "who"; w.textContent = c.name + (c.country ? ", " + c.country : "");
    const when = document.createElement("div"); when.className = "when"; when.textContent = new Date(c.at).toLocaleDateString(T.locale, { day: "numeric", month: "short", year: "numeric" });
    const p = document.createElement("p"); p.textContent = c.text;
    li.append(w, when, p); ul.append(li);
  }
}
function loadComments(){ call("getComments", null, 2).then(renderComments).catch(() => { $("clist").textContent = T.commentsFail; }); }
loadComments();

$("cf").addEventListener("submit", e => {
  e.preventDefault();
  const m = $("cmsg"); m.classList.add("err");
  if (!signer) return;
  const d = { name: signer.name, country: signer.country, text: $("ct").value.trim(), website: $("chp").value };
  if (d.text.length < 3) { m.textContent = T.errComment; return; }
  $("cgo").disabled = true;
  call("postComment", d).then(() => {
    try { localStorage.setItem("pcommented", "1"); } catch (e) {}
    $("cf").hidden = true; m.classList.remove("err");
    const done = document.createElement("p"); done.className = "note"; done.textContent = T.posted; $("why").append(done);
    loadComments();
  }).catch(() => { m.textContent = T.postFail; $("cgo").disabled = false; });
});

setInterval(() => call("getCount", null, 1).then(onCount).catch(() => {}), 30000);
}
