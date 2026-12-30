(() => {
const css = `
#auth{position:fixed;inset:0;z-index:9999;overflow:auto;display:flex;padding:20px;background:#09090f;color:#fff;font-family:Inter,system-ui,sans-serif}
#auth i{position:fixed;width:45vmax;height:45vmax;border-radius:50%;filter:blur(90px);opacity:.35;background:#8b2cff;top:-15%;left:-10%;animation:orb 14s ease-in-out infinite alternate}
#auth i+i{background:#2563ff;top:auto;left:auto;bottom:-20%;right:-10%;animation-delay:-7s}
#auth .spin{display:inline-block;width:14px;height:14px;border:2px solid #fff6;border-top-color:#fff;border-radius:50%;animation:turn .7s linear infinite;vertical-align:-2px}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes orb{to{transform:translate(8vw,6vh) scale(1.15)}}
@keyframes in{from{opacity:0;transform:translateY(12px)}}
#auth form{position:relative;margin:auto;width:100%;max-width:400px;padding:32px 28px;border-radius:24px;background:#ffffff0d;border:1px solid #ffffff1f;backdrop-filter:blur(22px);box-shadow:0 0 60px #7c3aed40,0 30px 60px #000a;animation:in .4s}
#auth h2,#auth p{margin:6px 0;text-align:center}#auth p{color:#b9b9c6}
#auth svg{display:block;margin:auto}
#auth label{display:block;margin:14px 0 0;font-size:.9rem;color:#d5d5df}
#auth .field{display:flex;align-items:center;gap:8px;padding:0 12px;border:1px solid #ffffff26;border-radius:12px;background:#0006;transition:.2s}
#auth .field:focus-within{border-color:#a855f7;box-shadow:0 0 0 3px #a855f74d}
#auth input:not([type=checkbox]){flex:1;width:100%;min-width:0;padding:12px 0;border:0;outline:0;background:none;color:#fff;font:inherit}
#auth input[type=checkbox]{width:18px;height:18px;margin:0;padding:0;accent-color:#8b5cf6}
#auth .row{flex-wrap:wrap;gap:8px}
#auth .row{display:flex;justify-content:space-between;align-items:center;margin:12px 0}#auth .row label{display:flex;gap:6px;margin:0}
#auth button{font:inherit;cursor:pointer;color:#fff;background:none;border:0;margin:0;padding:4px;border-radius:8px;transition:.2s}
#auth button:focus-visible{outline:2px solid #c084fc}#auth button:disabled{opacity:.6;cursor:wait}
#auth .link{color:#c4a1ff;font-weight:700}
#auth .main,#auth .google{width:100%;padding:13px;border-radius:12px;font-weight:700}
#auth .main{background:linear-gradient(90deg,#8b2cff,#2563ff)}
#auth .google{display:flex;justify-content:center;gap:10px;border:1px solid #ffffff33}
#auth .main:hover,#auth .google:hover{transform:translateY(-2px);box-shadow:0 8px 24px #7c3aed66}
#auth .or{display:flex;align-items:center;gap:10px;margin:18px 0;font-size:.75rem;color:#9d9dac}
#auth .or:before,#auth .or:after{content:"";flex:1;height:1px;background:#ffffff1f}
#auth #msg{min-height:1.5em;color:#ff8fa3;font-size:.9rem}
@media(prefers-reduced-motion:reduce){#auth *{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML("beforeend", `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet"><style>${css}</style>`);

const box = document.createElement("div");
box.id = "auth";
document.body.append(box);
const lock = on => { box.style.display = on ? "flex" : "none"; document.querySelectorAll("header,main").forEach(e => e.inert = on); };
lock(true);

let mode = "in";
const titles = { in: ["Welcome Back!", "Sign in to continue your journey.", "Sign In"], up: ["Create Account", "Join the blood network demo.", "Create Account"], forgot: ["Reset Password", "Password recovery is not connected in demo mode. No email will be sent.", "Send Reset Link"] };
const field = (icon, html) => `<div class="field"><span aria-hidden="true">${icon}</span>${html}</div>`;

const input = (id, label, icon, type, auto) => `<label for="${id}">${label}</label>` + field(icon, `<input id="${id}" type="${type}" autocomplete="${auto}" autocapitalize="none">${type === "password" ? `<button type="button" data-do="eye" data-for="${id}" aria-label="Show ${label}">Show</button>` : ""}`);

function draw() {
  const [h, sub, action] = titles[mode];
  box.innerHTML = `<i></i><i></i><form novalidate>
  <svg width="52" height="52" viewBox="0 0 24 24" role="img" aria-label="Blood network logo"><path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z" fill="#8b5cf6"/><path d="M12 12v6M9 15h6" stroke="#fff" stroke-width="2"/></svg>
  <h2>${h}</h2><p>${sub}</p>
  ${mode === "up" ? input("n", "Full Name", "👤", "text", "name") + input("u", "Username", "@", "text", "username") : ""}
  ${mode === "in" ? input("u", "Email or username", "👤", "text", "username") : input("e", "Email", "✉", "email", "email")}
  ${mode !== "forgot" ? input("p", "Password", "🔒", "password", mode === "up" ? "new-password" : "current-password") : ""}
  ${mode === "up" ? input("c", "Confirm Password", "🔒", "password", "new-password") : ""}
  ${mode === "in" ? `<div class="row"><label><input type="checkbox" id="r"> Remember Me</label><button type="button" class="link" data-do="forgot">Forgot Password?</button></div>` : ""}
  <p id="msg" role="alert"></p>
  <button class="main">${action}</button>
  ${mode !== "forgot" ? `<div class="or">OR CONTINUE WITH</div><button type="button" class="google" data-do="google"><img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" width="20" height="20">Google</button>` : ""}
  <p>${mode === "in" ? `Don't have an account? <button type="button" class="link" data-do="up">Create Account</button>` : `<button type="button" class="link" data-do="in">Back to Sign In</button>`}</p>
  <p><small>Demo mode: accounts stay in this browser. Do not use a real password.</small></p></form>`;
}

const say = (t, good) => { const m = box.querySelector("#msg"); m.textContent = t; m.style.color = good ? "#6ee7a8" : ""; };

function enter(user) {
  lock(false);
  const b = document.createElement("button");
  b.id = "logout";
  b.textContent = "Log out (" + user.name + ")";
  b.onclick = () => { Auth.logout(); location.hash = "home"; location.reload(); };
  document.querySelector("header").append(b);
}

// TEMPORARY DEMO AUTH. Not secure: replace this object with a real backend before production.
const Auth = (() => {
  const demo = { username: "demo", name: "Demo User", email: "demo@example.com", h: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92" };
  const read = (s, k, d) => { try { return JSON.parse(s.getItem(k)) || d; } catch (e) { return d; } };
  const users = () => [demo, ...read(localStorage, "sban_users", [])];
  const hash = async t => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, "0")).join("");
  return {
    current: () => read(sessionStorage, "sban_session", null) || read(localStorage, "sban_session", null),
    async login(id, pass, remember) {
      const h = await hash(pass);
      const u = users().find(x => (x.username === id || x.email === id) && x.h === h);
      if (!u) return null;
      const user = { name: u.name, username: u.username, email: u.email };
      (remember ? localStorage : sessionStorage).setItem("sban_session", JSON.stringify(user));
      return user;
    },
    async signup(name, username, email, pass) {
      if (users().some(x => x.username === username || x.email === email)) return false;
      localStorage.setItem("sban_users", JSON.stringify([...users().slice(1), { name, username, email, h: await hash(pass) }]));
      return true;
    },
    logout() { localStorage.removeItem("sban_session"); sessionStorage.removeItem("sban_session"); }
  };
})();

box.onsubmit = async e => {
  e.preventDefault();
  const v = id => box.querySelector("#" + id)?.value || "";
  const name = v("n").trim(), id = v("u").trim().toLowerCase(), email = v("e").trim().toLowerCase(), pass = v("p");
  const okMail = /^\S+@\S+\.\S+$/.test(email);
  if (mode === "forgot") return say(okMail ? "Demo mode: no reset email was sent." : "Enter a valid email address.");
  if (mode === "up") {
    if (!name || !id || !email || !pass || !v("c")) return say("Please fill in all fields.");
    if (!/^[a-z0-9_.]{3,}$/.test(id)) return say("Username: 3+ letters, numbers, dots or underscores.");
    if (!okMail) return say("Enter a valid email address.");
    if (pass.length < 6) return say("Password needs at least 6 characters.");
    if (pass !== v("c")) return say("Passwords do not match.");
  } else if (!id || !pass) return say("Enter your username and password.");

  const btn = box.querySelector(".main"), label = btn.textContent, remember = box.querySelector("#r")?.checked;
  const buttons = box.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
  btn.innerHTML = '<span class="spin"></span> Please wait';
  say("");
  await new Promise(r => setTimeout(r, 700));
  try {
    if (mode === "up") {
      if (await Auth.signup(name, id, email, pass)) { mode = "in"; draw(); return say("Account created. Sign in now.", true); }
      say("That username or email is already taken.");
    } else {
      const user = await Auth.login(id, pass, remember);
      if (user) { location.hash = "dash"; return enter(user); }
      say("Invalid username or password. Please try again.");
    }
  } catch (err) { say("Something went wrong. Check browser storage and try again."); }
  buttons.forEach(b => b.disabled = false);
  btn.textContent = label;
};

box.onclick = e => {
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const a = b.dataset.do;
  if (a === "eye") {
    const p = box.querySelector("#" + b.dataset.for), show = p.type === "password";
    p.type = show ? "text" : "password"; b.textContent = show ? "Hide" : "Show";
  } else if (a === "google") {
    say("Google sign-in is not connected in demo mode.");
  } else { mode = a; draw(); }
};

draw();
const current = Auth.current();
if (current) enter(current);
})();
