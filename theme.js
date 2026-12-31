(() => {
document.head.insertAdjacentHTML("beforeend", `<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap" rel="stylesheet"><style>
:root{color-scheme:dark;--red:#e50935;--ink:#fff;--bg:#080b12;--card:#101827;--line:#ffffff1f;--cy:#00d9ff}
body{background:#080b12;color:#fff;font-family:"Plus Jakarta Sans",system-ui,sans-serif}body::before{display:none}
#bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#bg i{position:absolute;width:50vmax;height:50vmax;border-radius:50%;filter:blur(100px);opacity:.28;background:#e50935;top:-20%;left:-15%;animation:drift 18s infinite alternate ease-in-out}
#bg i+i{background:#0b5cff;top:auto;left:auto;right:-15%;bottom:-20%;animation-delay:-9s}
#bg span{position:absolute;bottom:-20px;color:var(--cy);opacity:.35;animation:rise linear infinite}
@keyframes drift{to{transform:translate(15vw,10vh) scale(1.2)}}@keyframes rise{to{transform:translateY(-110vh) rotate(180deg)}}
@keyframes up{from{opacity:0;transform:translateY(14px)}}@keyframes beat{10%,30%{transform:scale(1.15)}20%{transform:scale(1)}}
header{position:sticky;top:0;z-index:1000;background:#101827cc;backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
header b{display:flex;gap:8px;align-items:center}nav{flex-wrap:nowrap;overflow-x:auto;padding:4px}
nav a{display:flex;gap:6px;align-items:center;white-space:nowrap;border-color:var(--line);border-radius:10px;transition:.25s}
nav a:hover{border-color:var(--cy)}nav a.on{background:var(--red);color:#fff;box-shadow:0 0 18px #e50935aa}
main{max-width:1000px}main.in{animation:up .5s}h1,h2{color:#fff}a{color:var(--cy)}.note{color:#aab4c5}
.card,.card.Critical{background:#101827b3!important;border:1px solid var(--line);border-radius:18px;backdrop-filter:blur(12px);transition:transform .25s,box-shadow .25s}
.card.Critical{border-color:var(--red)}.card:hover{transform:translateY(-3px);box-shadow:0 12px 30px #e5093533}
input,select{background:#080b12cc!important;color:#fff!important;border-color:var(--line)!important;border-radius:12px!important}
input:focus,select:focus{outline:2px solid var(--cy)}
button,.btn{background:linear-gradient(90deg,#e50935,#a3062a);transition:.25s}button:hover,.btn:hover{box-shadow:0 0 22px #e5093599}
svg.lucide{width:20px;height:20px;color:var(--cy);filter:drop-shadow(0 0 5px #00d9ff88)}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;align-items:center}.hero h1{font-size:clamp(2.2rem,6vw,3.6rem);font-weight:800}
.pic{min-height:300px;border-radius:24px;display:grid;place-items:center;background:radial-gradient(#e5093566,#101827 70%);box-shadow:0 0 60px #e5093555;overflow:hidden}
.pic img{width:100%;height:100%;object-fit:cover}.pic svg.lucide{width:120px;height:120px;animation:beat 1.6s infinite}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.groups{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.groups button{background:#101827;border:1px solid var(--line)}.groups button.on{background:var(--red);box-shadow:0 0 18px #e50935}
.num{font-size:2rem;font-weight:800;color:var(--cy)}
.bar{display:flex;gap:8px;align-items:center}.bar em{height:10px;border-radius:9px;background:linear-gradient(90deg,#e50935,#00d9ff)}
#mic{width:96px;height:96px;border-radius:50%;display:block;margin:16px auto;animation:beat 1.6s infinite}
#auth{background:#080b12}#auth .main{background:linear-gradient(90deg,#e50935,#8a0f4a)}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`);
document.body.insertAdjacentHTML("afterbegin", `<div id="bg"><i></i><i></i>${Array.from({length:22},(_, n)=>`<span style="left:${n*4.6}%;animation-duration:${12+n%7*3}s;animation-delay:-${n*2}s">${n%4?"•":"✚"}</span>`).join("")}</div>`);

const icon = n => `<i data-lucide="${n}"></i>`;
const icons = () => window.lucide && lucide.createIcons();
const navIcons = {home:"home",search:"droplet",request:"hospital",donors:"bell",dash:"activity",call:"headset"};
document.querySelectorAll("nav a").forEach(a => a.insertAdjacentHTML("afterbegin", icon(navIcons[a.hash.slice(1)])));
document.querySelector("header b").insertAdjacentHTML("afterbegin", icon("heart-pulse"));

pages.home = () => `<div class="hero"><div><h1>Every Drop Matters. Every Second Counts.</h1><p>Connecting hospitals, blood banks and eligible donors through one intelligent blood availability network.</p><a class="btn" href="#request">Request Blood</a> <a class="btn" href="#search">Find Blood Availability</a></div>
<div class="pic">${icon("droplet")}</div></div><div class="grid">${[["activity","Blood Availability","Sample stock search","search"],["map-pin","Nearby Blood Banks","Map and distances","search"],["users","Donor Network","Compatible donor alerts","donors"],["clipboard-check","Request Tracking","Follow every request","dash"]].map(c=>`<a class="card" href="#${c[3]}">${icon(c[0])}<br><b>${c[1]}</b><br><span class="note">${c[2]}</span></a>`).join("")}</div>`;

const extra = [["patient","Patient name (use a sample name)"],["hospital","Hospital name"],["place","Location"],["phone","Contact number"]];
function decorate() {
  const p = location.hash.slice(1) || "home";
  app.classList.remove("in"); void app.offsetWidth; app.classList.add("in");
  if (p === "home") {
    const img = new Image(); img.alt = "Healthcare worker holding a blood bag";
    img.onload = () => app.querySelector(".pic")?.replaceChildren(img); img.src = "hero.jpg";
  }
  const sel = app.querySelector("select[name=g]");
  if (sel) {
    sel.parentElement.insertAdjacentHTML("beforebegin", `<div class="groups">${G.map(g=>`<button type="button" data-g="${g}" class="${g===sel.value?"on":""}">${g}</button>`).join("")}</div>`);
    const mark = () => app.querySelectorAll("[data-g]").forEach(b => b.classList.toggle("on", b.dataset.g === sel.value));
    app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { sel.value = b.dataset.g; mark(); });
    sel.onchange = mark;
  }
  if (p === "search") app.querySelector("#find button").insertAdjacentHTML("beforebegin", `<label>Blood bank<select name="bank"><option value="">All sample banks</option>${banks.map(b=>`<option>${b[0]}</option>`).join("")}</select></label>`);
  if (p === "request") app.querySelector("#new button:not([data-g])").insertAdjacentHTML("beforebegin", extra.map(f=>`<label>${f[1]}<input name="${f[0]}" required ${f[0]==="phone"?'type="tel" pattern="[0-9+ ]{10,15}" title="10 to 15 digits"':""}></label>`).join(""));
  if (p === "dash") {
    const stock = G.map(g => [g, banks.reduce((t,b) => t + (b[2][g] || 0), 0)]);
    const stats = [["Sample units in stock", stock.reduce((t,s)=>t+s[1],0)], ["Open requests", reqs.filter(r=>r.status!=="Fulfilled").length], ["Fulfilled", reqs.filter(r=>r.status==="Fulfilled").length], ["Donor acceptances", reqs.reduce((t,r)=>t+r.acc.length,0)]];
    app.querySelector("h2").insertAdjacentHTML("afterend", `<div class="grid">${stats.map(s=>`<div class="card">${s[0]}<div class="num" data-n="${s[1]}">${s[1]}</div></div>`).join("")}</div><div class="card"><b>Stock by blood group (sample)</b>${stock.map(s=>`<div class="bar"><span style="width:36px">${s[0]}</span><em style="width:${s[1]*5}%"></em>${s[1]}</div>`).join("")}</div>`);
    app.querySelectorAll("[data-n]").forEach(e => { let i = 0; const t = setInterval(() => { e.textContent = Math.min(i, +e.dataset.n); if (i++ >= +e.dataset.n) clearInterval(t); }, 40); });
    app.querySelectorAll(".card").forEach(c => {
      const r = reqs.find(r => c.textContent.includes("REQ-" + r.id));
      if (r?.patient) { const d = document.createElement("div"); d.className = "note"; d.textContent = extra.map(f => r[f[0]]).join(" · "); c.append(d); }
    });
  }
  if (p === "call") {
    app.querySelector("h2").insertAdjacentHTML("afterend", `<button id="mic" aria-label="Read the call script aloud">${icon("mic")}</button>`);
    app.querySelector("#mic").onclick = () => app.querySelector("[data-a=speak]").click();
  }
  icons();
}
app.addEventListener("submit", e => {
  const f = Object.fromEntries(new FormData(e.target));
  if (e.target.id === "new") { extra.forEach(x => reqs[0][x[0]] = f[x[0]]); save(); }
  else if (f.bank) out.querySelectorAll(".card").forEach(c => c.hidden = !c.textContent.startsWith(f.bank));
});
const base = show;
show = () => { base(); decorate(); };
onhashchange = show;
show();
const s = document.createElement("script");
s.src = "https://cdn.jsdelivr.net/npm/lucide@0.383.0/dist/umd/lucide.min.js";
s.onload = icons;
document.body.append(s);
})();
