(() => {
document.head.insertAdjacentHTML("beforeend", `<style>
body{background:#050b1a}header{background:#0b1530cc;border-bottom:1px solid #00d9ff66;box-shadow:0 0 20px #00d9ff33;display:flex;justify-content:space-between;align-items:center}
header nav,header #logout{display:none}
#burger{background:none;border:1px solid #00d9ff88;border-radius:12px;width:48px;height:44px;margin:0;padding:11px;flex:none}
#burger i,#burger:before,#burger:after{content:"";display:block;height:2px;margin:3px 0;background:#00d9ff}
#shade{position:fixed;inset:0;z-index:1001;background:#0009;opacity:0;visibility:hidden;transition:.3s}
#drawer{position:fixed;top:0;bottom:0;right:0;z-index:1002;width:min(300px,85vw);overflow:auto;padding:16px;background:#0b1530;border-left:1px solid #00d9ff66;transform:translateX(100%);visibility:hidden;transition:.3s}
.open #shade{opacity:1;visibility:visible}.open #drawer{transform:none;visibility:visible}
#drawer a,#drawer button{display:flex;gap:12px;align-items:center;width:100%;margin:6px 0;padding:12px;border-radius:12px;border:1px solid transparent;color:#fff;text-decoration:none;background:none;font:inherit}
#drawer a.on{background:#ff1744;box-shadow:0 0 16px #ff174488}#drawer a:hover{border-color:#00d9ff}
.hero h1 em{font-style:normal;background:linear-gradient(90deg,#00d9ff,#ff1744);-webkit-background-clip:text;background-clip:text;color:transparent}
.pic{display:block;padding:16px 16px 0;background:radial-gradient(circle at 50% 75%,#00d9ff33,#0b1530 70%);border:1px solid #00d9ff44;box-shadow:0 0 40px #00d9ff33}
.pic svg.lucide{width:22px;height:22px;animation:none}
.say{position:relative;z-index:1;background:linear-gradient(135deg,#0869c9,#3b4fd0);border-radius:18px;padding:12px 14px;white-space:pre-line;min-height:11.5em}
.quick{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.quick a,.quick button{font:inherit;font-size:.85rem;color:#fff;background:#050b1a;border:1px solid #00d9ff;border-radius:99px;padding:6px 12px;margin:0;text-decoration:none}
.stage{position:relative;text-align:center}.stage img{width:min(100%,360px);height:auto;display:block;margin:auto;animation:idle 4s ease-in-out infinite}
.float{position:absolute;font-size:1.5rem;animation:idle 3s ease-in-out infinite}
.ecg{display:block;width:100%;height:36px;fill:none;stroke:#00d9ff;stroke-width:2;stroke-dasharray:500;animation:ecg 3s linear infinite}
#talk{animation:pulse 2s infinite}
@keyframes idle{50%{transform:translateY(-7px)}}@keyframes ecg{from{stroke-dashoffset:500}to{stroke-dashoffset:-500}}@keyframes pulse{50%{box-shadow:0 0 0 7px #00d9ff33}}
</style>`);

const items = [["home","home","Home"],["search","droplet","Search Blood"],["request","hospital","Hospital Request"],["donors","bell","Donor Alerts"],["dash","activity","Dashboard"],["call","headset","Call Assistant"],["profile","user","Profile"]];
const icon = n => `<i data-lucide="${n}"></i>`;
const icons = () => window.lucide && lucide.createIcons();

document.querySelector("header").insertAdjacentHTML("beforeend", `<button id="burger" aria-label="Open menu" aria-expanded="false"><i></i></button>`);
const wrap = document.createElement("div");
wrap.innerHTML = `<div id="shade"></div><aside id="drawer" aria-label="Main menu"><button data-x>✕ Close</button>${items.map(i => `<a href="#${i[0]}">${icon(i[1])}${i[2]}</a>`).join("")}<button data-out>${icon("log-out")}Log Out</button></aside>`;
document.body.append(wrap);
const open = on => { wrap.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); };
burger.onclick = () => open(true);
wrap.onclick = e => {
  if (e.target.closest("[data-out]")) document.querySelector("#logout")?.click();
  if (e.target.closest("a,button,#shade")) open(false);
};
addEventListener("keydown", e => e.key === "Escape" && open(false));

pages.profile = () => `<h2>Profile</h2><div class="card"><p>Name: <b id="pn"></b></p><p>Email: <span id="pe"></span></p><p class="note">Demo account stored in this browser.</p></div>`;

const hello = "Hello! 👋\nI'm your Smart Blood Assistant.\nI can help you find blood availability, connect with donors and submit blood requests.\nHow can I help you today?";
let timer;
function decorate() {
  const p = location.hash.slice(1) || "home";
  clearInterval(timer);
  wrap.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.hash === "#" + p));
  if (p === "profile") {
    let u = {};
    try { u = JSON.parse(sessionStorage.getItem("sban_session") || localStorage.getItem("sban_session")) || {}; } catch (e) {}
    app.querySelector("#pn").textContent = u.name || "Not signed in";
    app.querySelector("#pe").textContent = u.email || "-";
  }
  if (p === "home") {
    app.querySelector(".hero h1").innerHTML = "Every <em>Drop</em> Matters. Every <em>Second</em> Counts.";
    const pic = app.querySelector(".pic");
    pic.className = "pic";
    pic.innerHTML = `<div class="say" aria-label="${hello.replace(/\n/g, " ")}"></div>
    <div class="quick"><a href="#search">Find Blood Availability</a><a href="#request">Request Blood</a><a href="#call">Contact Hospital</a><button id="talk" aria-label="Read the welcome message aloud">🎤</button></div>
    <div class="stage"><span class="float" style="left:0;top:10%">🩸</span><span class="float" style="right:0;top:30%;color:#ff1744">✚</span><img src="nurse.png" alt="Virtual assistant waving hello"></div>
    <svg class="ecg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H90l10-14 14 30 12-24 8 8h60l10-12 12 22 10-10h74"/></svg>`;
    const say = pic.querySelector(".say"), chars = [...hello];
    let n = matchMedia("(prefers-reduced-motion:reduce)").matches ? chars.length : 0;
    say.textContent = chars.slice(0, n).join("");
    timer = setInterval(() => { say.textContent = chars.slice(0, ++n).join(""); if (n >= chars.length) clearInterval(timer); }, 25);
    pic.querySelector("#talk").onclick = () => { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(hello.replace("👋", ""))); };
  }
  icons();
}
const base = show;
show = () => { base(); decorate(); };
onhashchange = show;
show();
})();
