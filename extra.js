const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><filter id="m"><feTurbulence type="turbulence" baseFrequency=".004 .008" numOctaves="4" seed="8" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .82  0 0 0 0 .84  -9 0 0 0 1"/></filter><rect width="100%" height="100%" filter="url(#m)"/></svg>`;
const style = document.createElement("style");
style.textContent = `
body::before{content:"";position:fixed;inset:-50%;z-index:-1;opacity:.3;background:url("data:image/svg+xml,${encodeURIComponent(svg)}");animation:drift 40s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(12%,8%) rotate(8deg)}}
@media(prefers-reduced-motion:reduce){body::before{animation:none}}
.card{background:#111111e6}
#login{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;background:#000c}
#login form{width:100%;max-width:340px}`;
document.head.append(style);

let user = sessionStorage.getItem("user");
if (user) {
  const out = document.createElement("button");
  out.textContent = "Log out (" + user + ")";
  out.onclick = () => { sessionStorage.removeItem("user"); location.reload(); };
  document.querySelector("header").append(out);
} else {
  document.body.insertAdjacentHTML("beforeend", `<div id="login"><form class="card">
  <h2>Log in</h2>
  <label>Name<input name="n" required></label>
  <label>Role<select><option>Hospital</option><option>Donor</option><option>Blood bank</option></select></label>
  <label>OTP (demo code: 123456)<input name="o" inputmode="numeric" pattern="123456" required></label>
  <button>Log in</button></form></div>`);
  document.querySelector("#login form").onsubmit = e => {
    e.preventDefault();
    sessionStorage.setItem("user", e.target.n.value);
    location.reload();
  };
}
style.textContent += `
#login form{background:linear-gradient(145deg,#d90429,#4a0010);border:1px solid #ff6b7a;color:#fff;box-shadow:0 0 40px #ff1f3d66}
#login input,#login select{background:#fff;color:#111}
#login button{background:#fff;color:#b0002a;width:100%}`;
