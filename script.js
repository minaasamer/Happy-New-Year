/* ===== EDIT HERE ===== */
const CFG = {
  password: "2027",
  song: "song.mp3",
  cover: "photos/song.jpg",               // picture shown on the music card
  photos: n => `photos/${n}.jpg`,
  title: "Happy New Year",
  year: "2027",
  letter: "A year passed filled with all our little moments, our laughter, our ups and downs, and every memory we made together. Every picture holds a story I love, and having you by my side was the best part of my days. I hope we keep making memories, loving each other more, and choosing each other every single year.",
  final: "The sweetest 365 days, and the sweetest person in every single one of them is you.",
  months: ["January","February","March","April","May","June","July","August","September","October","November","December"]
};
/* ===================== */
const $ = id => document.getElementById(id);
const img = n => { const i = new Image(); i.className = "ph"; i.alt = ""; i.loading = "lazy"; const src = typeof n === "string" ? n : CFG.photos(n); i.src = src;
  i.onerror = () => { i.onerror = null; i.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400'><rect width='300' height='400' fill='#b9cfc6'/><text x='150' y='205' font-size='50' text-anchor='middle'>📷</text><text x='150' y='255' font-size='18' fill='#2b1b3d' text-anchor='middle' font-family='sans-serif'>${src}</text></svg>`); };
  return i; };

/* confetti */
const cf = $("cf"), cx = cf.getContext("2d"); let C = [];
const fit = () => { cf.width = innerWidth; cf.height = innerHeight; }; fit(); addEventListener("resize", fit);
function burst(x, y, k = 80) { const cols = ["#f2675a","#9fe0c8","#f4b93e","#b9a5e0","#ffffff","#f9d98a"];
  for (let i = 0; i < k; i++) { const a = Math.random()*6.283, s = 3 + Math.random()*9;
    C.push({x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s - 5, w: 6 + Math.random()*6, h: 4 + Math.random()*5, r: Math.random()*6, vr: (Math.random()-.5)*.4, c: cols[i % cols.length], l: 1}); } }
const showers = () => { for (let k = 0; k < 8; k++) setTimeout(() => burst(innerWidth*(.1 + Math.random()*.8), innerHeight*.35, 70), k*300); };
const FL = Array.from({length: 60}, () => ({x: Math.random()*innerWidth, y: Math.random()*innerHeight, r: 1 + Math.random()*2.4, s: .4 + Math.random()*.8, d: Math.random()*6}));
(function loop() {
  cx.clearRect(0, 0, cf.width, cf.height); cx.fillStyle = "rgba(255,255,255,.75)";
  FL.forEach(f => { f.y += f.s; f.d += .012; f.x += Math.sin(f.d)*.4; if (f.y > cf.height + 4) { f.y = -4; f.x = Math.random()*cf.width; } cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill(); }); C = C.filter(p => p.l > 0 && p.y < cf.height + 30);
  C.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .25; p.vx *= .985; p.r += p.vr; p.l -= .005;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.l*2); cx.fillStyle = p.c; cx.fillRect(-p.w/2, -p.h/2, p.w, p.h); cx.restore(); });
  requestAnimationFrame(loop);
})();

/* tree: 12 polaroid cards (x %, y %, tilt) laid out as in the reference */
const tree = $("tree"); let n = 1; const tbg = new Image(); tbg.src = "assets/tree-xmas.webp"; tbg.className = "bg"; tbg.alt = ""; tree.append(tbg);
[[39.9,27.5,-4],[60,27.5,3],[29.8,41.8,-2],[49.9,41.8,0],[70,41.8,2],[29.8,56.8,1],[49.9,56.8,-1],[70,56.8,1],[19.8,71.6,-3],[40.9,71.6,2],[60,71.6,-2],[80.3,71.6,3]].forEach(([x, y, r]) => {
  const t = document.createElement("div"); t.className = "tag"; t.style.cssText = `left:${x}%;top:${y}%;--r:${r}deg`; t.append(img(n++)); tree.append(t); });

/* text */
$("ltitle").textContent = CFG.title; $("ltext").textContent = CFG.letter; $("fin").textContent = CFG.final; $("yr").textContent = CFG.year;

/* 12 polaroid cards: strictly alternating (1st clockwise / left, 2nd counter-clockwise / right, ...) */
CFG.months.forEach((m, i) => { const d = document.createElement("button"); d.type = "button"; d.className = "pol";
  const left = i % 2 === 0;
  d.style.cssText = `align-self:${left ? "flex-start" : "flex-end"};margin-${left ? "left" : "right"}:6%;margin-top:${i ? 20 : 0}px;--r:${left ? 4 : -4}deg;--t:${left ? -3 : 3}deg;z-index:${i}`;
  d.innerHTML = `<span class="pic"></span><span class="nm">${m}</span>`; d.querySelector(".pic").append(img(i + 1));
  d.onclick = () => d.classList.toggle("on"); $("pols").append(d); });

/* music */
const aud = $("aud"), pl = $("play"), CT = "Click here to listen to music";
const PLAY = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#f1ede4"/></svg>', PAUSE = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#f1ede4"/></svg>';
aud.src = CFG.song; $("cover").append(img(CFG.cover));
pl.onclick = () => { if (aud.paused) aud.play().catch(() => {}); else aud.pause(); };
$("prev").onclick = () => { aud.currentTime = 0; };
$("next").onclick = () => { if (aud.duration) aud.currentTime = Math.min(aud.duration - 1, aud.currentTime + 10); };
$("bar").onclick = e => { const r = $("bar").getBoundingClientRect(); if (aud.duration) aud.currentTime = aud.duration * Math.min(1, Math.max(0, (e.clientX - r.left)/r.width)); };
aud.ontimeupdate = () => { const p = aud.duration ? aud.currentTime/aud.duration*100 : 0; $("fill").style.width = p + "%"; $("knob").style.left = p + "%"; };
aud.onplay = () => { pl.innerHTML = PAUSE; $("ct").textContent = "Now playing"; };
aud.onpause = () => { pl.innerHTML = PLAY; $("ct").textContent = CT; };

$("wish").onclick = () => showers();

/* year text inside the doorway */
$("inside").innerHTML = `<span>${CFG.year}</span><small>Welcome to<br>the new year</small>`;

/* gate: open the door, then zoom into the 2027 scene; the confetti starts when the zoom arrives */
function zoomK(a) { const ox = a.left + a.width/2, oy = a.top + a.height/2, R = a.width/2, h = a.height, cy = -h/2 + R;
  const pts = [[0, 0], [innerWidth, 0], [0, innerHeight], [innerWidth, innerHeight]];
  for (let k = 1; k < 40; k += .05) { if (pts.every(([x, y]) => { const dx = (x - ox)/k, dy = (y - oy)/k;
    if (Math.abs(dx) > R || dy > h/2) return false; return dy < cy ? Math.hypot(dx, dy - cy) <= R : true; })) return k*1.06; } return 12; }
$("pw").onsubmit = e => { e.preventDefault(); const g = $("gate"), dw = $("dw"), st = $("stage");
  if ($("code").value.trim() === CFG.password) {
    g.classList.add("open"); dw.classList.add("open"); $("code").blur(); aud.play().catch(() => {});
    setTimeout(() => { const a = $("inside").getBoundingClientRect(), b = st.getBoundingClientRect();
      st.style.transformOrigin = `${a.left + a.width/2 - b.left}px ${a.top + a.height/2 - b.top}px`;
      st.style.transition = "transform 2.4s cubic-bezier(.55,0,.2,1)"; st.style.transform = `scale(${zoomK(a)})`; }, 1000);
    setTimeout(() => { showers(); burst(innerWidth/2, innerHeight/2, 140); }, 3400);
    setTimeout(() => { $("main").classList.add("show"); window.scrollTo(0, 0); g.classList.add("fade"); }, 5000);
    setTimeout(() => g.remove(), 6000);
  } else { dw.classList.remove("bad"); void dw.offsetWidth; dw.classList.add("bad"); $("hint").textContent = "Wrong code, try again."; $("code").select(); } };