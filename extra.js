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

