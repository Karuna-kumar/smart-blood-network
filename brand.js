(() => {
const NAME = "KARESHMA – Smart Blood Network", TAG = "Two Minds. One Mission. Saving Lives.";
document.title = NAME;
document.head.insertAdjacentHTML("beforeend", `<link rel="icon" type="image/svg+xml" href="icon.svg"><link rel="apple-touch-icon" href="favicon.png"><style>
.kl{mix-blend-mode:screen;object-fit:contain}
header b .kl{width:58px;height:40px}header b small{display:block;font-size:.7rem;color:#00d9ff;font-weight:400}
#auth .kl{display:block;width:150px;height:auto;margin:auto}#auth form{backdrop-filter:none;background:#05070f}
.devs{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.devs .card{text-align:center;font-size:1.1rem}
#intro{position:fixed;inset:0;z-index:10000;background:#050b1a;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;color:#fff;padding:16px;transition:opacity .8s}
#intro.out{opacity:0;pointer-events:none}
#intro:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 25% 30%,#00d9ff33,transparent 45%),radial-gradient(circle at 75% 70%,#ff174433,transparent 45%);animation:fade 1s both}
#intro>*{position:relative}
.stage-logo{width:min(80vw,400px);mix-blend-mode:screen;animation:zoom 1.5s 1s both cubic-bezier(.2,.8,.2,1),hover 2s 2.5s ease-in-out infinite}
.stage-logo img{width:100%;height:auto;display:block;mix-blend-mode:screen}
.stage-logo:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,#fff6 50%,transparent 60%) no-repeat;background-size:250% 100%;mix-blend-mode:overlay;animation:sweep 1.4s 2s both}
#intro h1{margin:8px 0 0;font-size:clamp(2rem,9vw,3.6rem);letter-spacing:.2em;background:linear-gradient(90deg,#fff,#00d9ff);-webkit-background-clip:text;background-clip:text;color:transparent;animation:rise .7s 2.5s both}
#intro h2{margin:0;font-size:.95rem;letter-spacing:.35em;animation:rise .7s 2.8s both}
#intro p{color:#cfd8ea;animation:rise .8s 3.2s both}
#intro svg{width:min(90vw,600px);height:50px;fill:none;stroke:#ff1744;stroke-width:2;stroke-dasharray:700;animation:draw 2.5s .4s both}
#intro i{position:absolute;bottom:-10px;width:4px;height:4px;border-radius:50%;background:#00d9ff;animation:float 5s linear both}
#intro em{position:absolute;font-style:normal;font-size:2rem;filter:drop-shadow(0 0 12px #ff1744);animation:fade 1s 2.5s both,hover 2s infinite}
#intro button{position:absolute;top:16px;right:16px;margin:0;background:#ffffff14;border:1px solid #00d9ff88}
@keyframes fade{from{opacity:0}}@keyframes zoom{from{opacity:0;transform:scale(.25)}}@keyframes hover{50%{transform:translateY(-8px)}}
@keyframes sweep{from{background-position:150% 0}to{background-position:-50% 0}}@keyframes rise{from{opacity:0;transform:translateY(16px)}}
@keyframes draw{from{stroke-dashoffset:700}}@keyframes float{to{transform:translateY(-100vh)}}
.founders{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:700px;margin:auto}
.founders .card{text-align:center;padding:22px;border-color:#00d9ff66;box-shadow:0 0 24px #3b82f644,0 0 40px #8b5cf633}
.founders .reshma{border-color:#a855f7;box-shadow:0 0 30px #a855f788,0 0 50px #00d9ff44}
.founders div{width:100%;max-width:240px;aspect-ratio:1;margin:auto;overflow:hidden;border-radius:24px;border:2px solid #00d9ff}
.founders .reshma div{border-color:#a855f7}
.founders img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}.founders .card:hover img{transform:scale(1.06)}
.founders h3{margin:12px 0 2px}.founders span{color:#00d9ff}
@media(max-width:600px){.founders{grid-template-columns:1fr}}
</style>`);

// Intro: once per browser session, skipped for reduced motion
let seen = false;
try { seen = sessionStorage.getItem("kr_intro"); sessionStorage.setItem("kr_intro", "1"); } catch (e) {}
if (!seen && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const el = document.createElement("div");
  el.id = "intro";
  el.innerHTML = `${Array.from({length:18},(_, n)=>`<i style="left:${n*5.7}%;animation-delay:${n%6*.4}s"></i>`).join("")}
  <button>Skip Intro</button><em style="left:10%;top:14%">❤️</em><em style="right:10%;top:82%">🩸</em>
  <div class="stage-logo"><img src="logo.png" alt="KARESHMA logo"></div>
  <h1>KARESHMA</h1><h2>SMART BLOOD NETWORK</h2><p>"${TAG}"</p>
  <svg viewBox="0 0 600 50" aria-hidden="true"><path d="M0 25H220l15-18 20 38 18-30 12 10H600"/></svg>`;
  document.body.append(el);
  const end = () => { el.classList.add("out"); setTimeout(() => el.remove(), 800); };
  el.querySelector("button").onclick = () => el.remove();
  el.querySelector("img").onerror = e => e.target.remove();
  addEventListener("keydown", e => e.key === "Escape" && el.remove());
  setTimeout(end, 4700);
}

const logo = `<img class="kl" src="icon.svg" alt="">`;
document.querySelector("header b").innerHTML = `${logo}<span>KARESHMA<small>Smart Blood Network</small></span>`;
document.querySelector("#drawer")?.insertAdjacentHTML("afterbegin", `<p style="text-align:center">${logo.replace('class="kl"','class="kl" width="110" height="76"')}<br><b>${NAME}</b></p>`);
document.querySelector("main.note")?.insertAdjacentHTML("afterbegin", `<p><b>${NAME}</b><br>${TAG}</p>`);

// Put the logo and name on the login and signup cards
const auth = document.querySelector("#auth");
const brandAuth = () => {
  const svg = auth?.querySelector("form > svg");
  if (svg) svg.outerHTML = `<img class="kl" src="logo.png" alt="KARESHMA logo"><p><b>${NAME}</b></p>`;
};
if (auth) { new MutationObserver(brandAuth).observe(auth, { childList: true }); brandAuth(); }

function decorate() {
  if ((location.hash.slice(1) || "home") !== "home") return;
  const people = [["reshma","Reshma","Founder & Developer"],["karun","Karun","Co-Founder & Developer"]];
  app.insertAdjacentHTML("beforeend", `<section><h2>Meet the Founders & Developers</h2><h3>Built with Innovation. Driven by Compassion.</h3>
  <p>KARESHMA is an innovative healthcare technology initiative developed by Karun and Reshma to connect hospitals, blood banks and eligible donors through a smarter blood availability network.</p>
  <div class="founders">${people.map(([f,n,r])=>`<article class="card ${f}"><div><img src="${f}.jpg" alt="Photo of ${n}" width="600" height="600" loading="lazy"></div><h3>${n}</h3><span>${r}</span></article>`).join("")}</div></section>`);
}
const base = show;
show = () => { base(); decorate(); };
onhashchange = show;
show();
})();
