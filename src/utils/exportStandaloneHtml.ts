import { ANANYA_VIDEOS, INTERNAL_VIDEOS } from '../data/editions';

function escapeJsonForHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildStandaloneHtml(): string {
  const internalJson = escapeJsonForHtml(INTERNAL_VIDEOS);
  const ananyaJson = escapeJsonForHtml(ANANYA_VIDEOS);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Internal &amp; Ananya X Cheats — Alya Blue Edition</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Outfit:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  :root{
    --bg:#04091a;--surface:#0a1430;--surface-2:#0f1d42;
    --line:rgba(125,211,252,.15);--sky:#38bdf8;--blue:#2563eb;--text:#f1f5f9;--muted:#94a3b8;
  }
  body{
    font-family:'Plus Jakarta Sans','Segoe UI',sans-serif;
    background:
      radial-gradient(1000px 580px at 12% -5%, rgba(37,99,235,.22), transparent 60%),
      radial-gradient(900px 520px at 90% 8%, rgba(56,189,248,.14), transparent 58%),
      var(--bg);
    color:var(--text);min-height:100vh;overflow-x:hidden;
  }
  #snow-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
  ::-webkit-scrollbar{width:9px}
  ::-webkit-scrollbar-track{background:#04091a}
  ::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#38bdf8,#1d4ed8);border-radius:999px}
  .display{font-family:'Outfit',sans-serif}
  .mono{font-family:'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}
  .container{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:2}
  header{border-bottom:1px solid var(--line);background:rgba(4,9,26,.8);backdrop-filter:blur(12px);position:sticky;top:0;z-index:20}
  .nav-inner{display:flex;align-items:center;justify-content:space-between;gap:20px;height:64px}
  .brand{font-family:'Outfit',sans-serif;font-weight:700;font-size:19px;color:#fff;white-space:nowrap}
  .brand span{color:var(--sky)}
  .nav-links{display:flex;align-items:center;gap:22px;font-size:14px}
  .nav-links a,.nav-links button{color:#cbd5e1;text-decoration:none;background:none;border:none;font:inherit;cursor:pointer;white-space:nowrap}
  .nav-links a:hover,.nav-links button:hover{color:#fff}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 20px;border-radius:10px;border:1px solid transparent;font-weight:600;font-size:14px;cursor:pointer;text-decoration:none;color:#fff;transition:.2s;white-space:nowrap}
  .btn-blue{background:var(--blue)}
  .btn-blue:hover{background:#3b82f6;transform:translateY(-1px)}
  .btn-sky{background:rgba(56,189,248,.16);border-color:rgba(125,211,252,.3);color:#e0f2fe}
  .btn-sky:hover{background:#0ea5e9;color:#fff}
  .btn-discord{background:#5865F2}
  .btn-discord:hover{background:#4752c4}
  .btn-yt{background:#dc2626}
  .btn-yt:hover{background:#ef4444}
  .btn-done{background:#059669!important;pointer-events:none}

  /* LAUNCHER */
  #launcher{min-height:100vh;display:flex;flex-direction:column}
  .launcher-main{flex:1;display:flex;flex-direction:column;justify-content:center;padding:56px 0}
  .kicker{color:var(--sky);font-size:12px;font-weight:600;letter-spacing:.03em;margin-bottom:10px;text-align:center}
  .launcher-title{font-family:'Outfit',sans-serif;font-size:clamp(32px,4.5vw,52px);line-height:1.1;text-align:center;margin-bottom:12px}
  .launcher-sub{color:var(--muted);text-align:center;max-width:560px;margin:0 auto 40px;line-height:1.6;font-size:15px}
  .choice-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;max-width:920px;margin:0 auto;width:100%}
  .choice-card{background:rgba(10,20,48,.92);border:1px solid var(--line);border-radius:18px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:.2s}
  .choice-card:hover{border-color:rgba(56,189,248,.6);transform:translateY(-3px)}
  .choice-meta{font-size:12px;color:var(--sky);margin-bottom:10px}
  .choice-card h2{font-family:'Outfit',sans-serif;font-size:26px;margin-bottom:8px}
  .choice-card h2 span{color:var(--sky)}
  .choice-card p{color:#cbd5e1;font-size:14px;line-height:1.6;margin-bottom:24px}

  /* WORKSPACE */
  #workspace{display:none;min-height:100vh;flex-direction:column}
  .hero{padding:48px 0 28px}
  .hero-box{background:linear-gradient(125deg,#09173a 0%,#061029 58%,#0d2152 100%);border:1px solid var(--line);border-radius:20px;padding:44px;display:flex;flex-direction:column;gap:14px}
  .hero-box h1{font-family:'Outfit',sans-serif;font-size:clamp(30px,4vw,46px);line-height:1.1}
  .hero-box p{color:#cbd5e1;max-width:600px;line-height:1.6;font-size:15px}
  .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
  .meta-strip{display:flex;flex-wrap:wrap;gap:10px;font-size:13px;color:var(--muted);margin-top:16px}
  .toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin:28px 0 20px}
  .search-input{background:var(--surface);border:1px solid var(--line);color:#fff;padding:10px 14px;border-radius:10px;width:280px;max-width:100%;font-size:14px}
  .search-input:focus{outline:none;border-color:var(--sky)}
  .video-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;padding-bottom:60px}
  .v-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;transition:.2s;display:flex;flex-direction:column}
  .v-card:hover{border-color:rgba(56,189,248,.5);transform:translateY(-3px)}
  .v-thumb{position:relative;aspect-ratio:16/9;background:#071128;overflow:hidden;cursor:pointer}
  .v-thumb img{width:100%;height:100%;object-fit:cover;display:block}
  .v-body{padding:14px;display:flex;flex-direction:column;gap:6px;flex:1;justify-content:space-between}
  .v-ep{font-size:11px;color:var(--sky)}
  .v-title{font-size:14px;font-weight:600;color:#fff}
  .v-foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:10px;margin-top:10px;font-size:12px}
  .v-foot a{color:var(--sky);text-decoration:none;font-weight:600}
  .empty-box{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:48px 24px;text-align:center;margin-bottom:60px}
  .empty-box h2{font-family:'Outfit',sans-serif;font-size:26px;margin-bottom:10px}
  .empty-box p{color:#cbd5e1;max-width:520px;margin:0 auto 22px;line-height:1.6;font-size:14px}

  /* OVERLAYS */
  .overlay{position:fixed;inset:0;background:rgba(4,9,26,.86);backdrop-filter:blur(12px);z-index:50;display:none;align-items:center;justify-content:center;padding:16px}
  .overlay.active{display:flex}
  .gate-card{background:var(--surface);border:1px solid rgba(125,211,252,.22);border-radius:20px;padding:32px;max-width:420px;width:100%;text-align:center}
  .gate-card h2{font-family:'Outfit',sans-serif;font-size:28px;margin-bottom:10px}
  .gate-card h2 span{color:var(--sky)}
  .gate-card p{color:#cbd5e1;font-size:14px;line-height:1.6;margin-bottom:22px}
  .progress-wrap{display:none;margin-top:18px;text-align:left}
  .progress-track{height:12px;background:#1e293b;border-radius:999px;overflow:hidden}
  .progress-fill{height:100%;width:0%;background:linear-gradient(90deg,#1d4ed8,#38bdf8);transition:width .08s linear}
  .progress-meta{display:flex;justify-content:space-between;margin-top:8px;font-size:12px;color:#cbd5e1}

  /* RESOURCES PAGE */
  #resPage{position:fixed;inset:0;background:rgba(4,9,26,.97);z-index:45;display:none;flex-direction:column}
  #resPage.active{display:flex}
  .res-head{border-bottom:1px solid var(--line);padding:16px 24px;display:flex;justify-content:space-between;align-items:center;background:#071128}
  .res-list{flex:1;overflow-y:auto;padding:24px;max-width:960px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:12px}
  .res-row{display:flex;align-items:center;gap:16px;background:var(--surface);border:1px solid var(--line);padding:12px;border-radius:12px}
  .res-row img{width:150px;aspect-ratio:16/9;object-fit:cover;border-radius:8px}
  .res-info{flex:1}
  .music-btn{position:fixed;bottom:16px;right:16px;z-index:60;display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(10,20,48,.92);border:1px solid rgba(125,211,252,.28);color:#e0f2fe;font-size:12px;font-weight:600;cursor:pointer;backdrop-filter:blur(10px);transition:.2s}
  .music-btn:hover{border-color:rgba(56,189,248,.6);background:#0f1d42}
  footer{border-top:1px solid var(--line);padding:20px 24px;text-align:center;font-size:12px;color:var(--muted);position:relative;z-index:2}

  @media(max-width:980px){.video-grid{grid-template-columns:repeat(2,1fr)}}
  @media(max-width:700px){
    .choice-grid{grid-template-columns:1fr}
    .nav-links{display:none}
    .hero-box{padding:26px}
    .res-row{flex-direction:column;align-items:flex-start}
    .res-row img{width:100%}
  }
</style>
</head>
<body>
<canvas id="snow-canvas"></canvas>
<audio id="bgMusic" src="./assets/aistudio/Golden_Brown_-_Stranglers__mp3.pm__930a9497.mp3" loop preload="auto"></audio>
<button class="music-btn" id="musicBtn" onclick="toggleBgMusic()">Play Music</button>

<!-- 1. LAUNCHER: 2 MENU OPTIONS -->
<div id="launcher">
  <header>
    <div class="container nav-inner">
      <div class="brand">X Cheats <span>Hub</span></div>
      <div class="nav-links">
        <button onclick="selectEdition('ananya')">Ananya X Cheats</button>
        <button onclick="selectEdition('internal')">Internal X Cheats</button>
      </div>
    </div>
  </header>
  <main class="container launcher-main">
    <p class="kicker">Alya Winter Edition · Blue Theme</p>
    <h1 class="launcher-title">Choose Your Edition to Continue</h1>
    <p class="launcher-sub">Select Ananya X Cheats or Internal X Cheats to open the video library and downloadable panel resources.</p>
    <div class="choice-grid">
      <div class="choice-card" onclick="selectEdition('ananya')">
        <div>
          <div class="choice-meta">Alya Edition · <span class="mono" id="ananyaCount">0 Videos</span></div>
          <h2>ANANYA <span>X</span> CHEATS</h2>
          <p>Dedicated hub for upcoming Ananya X Cheats videos and matching resource downloads.</p>
        </div>
        <button class="btn btn-sky" style="width:100%">Continue with ANANYA X CHEATS →</button>
      </div>
      <div class="choice-card" onclick="selectEdition('internal')">
        <div>
          <div class="choice-meta">Blue Winter Edition · <span class="mono" id="internalCount">32 Videos</span></div>
          <h2>INTERNAL <span>X</span> CHEATS</h2>
          <p>Complete archive containing all existing panel making series videos and direct resource links.</p>
        </div>
        <button class="btn btn-blue" style="width:100%">Continue with INTERNAL X CHEATS →</button>
      </div>
    </div>
  </main>
  <footer>Internal X Cheats &amp; Ananya X Cheats · Alya Blue Edition</footer>
</div>

<!-- 2. YOUTUBE SUBSCRIBE GATE -->
<div class="overlay" id="gateOverlay">
  <div class="gate-card">
    <h2 id="gateTitle">INTERNAL <span>X</span> CHEATS</h2>
    <p id="gateDesc">Please subscribe to our YouTube channel before continuing.</p>
    <a class="btn btn-yt" id="gateYtBtn" href="https://www.youtube.com/@internalxcheat?sub_confirmation=1" target="_blank" rel="noopener noreferrer" onclick="handleGateSubscribe()" style="width:100%">▶ Subscribe YouTube Channel</a>
    <div id="gateDoneMsg" style="display:none;color:#34d399;font-size:13px;font-weight:600;margin-top:12px">Step completed! Entering edition...</div>
    <div class="progress-wrap" id="progressWrap">
      <div class="progress-track"><div class="progress-fill" id="progressFill"></div></div>
      <div class="progress-meta"><span id="progressStatus">Loading...</span><span class="mono" id="progressPct">0%</span></div>
    </div>
    <button onclick="closeGate()" id="gateBackBtn" style="margin-top:18px;background:none;border:none;color:#94a3b8;font-size:12px;cursor:pointer">← Back to menu</button>
  </div>
</div>

<!-- 3. EDITION WORKSPACE -->
<div id="workspace">
  <header>
    <div class="container nav-inner">
      <div class="brand" id="wsBrand">INTERNAL <span>X</span> CHEATS</div>
      <div class="nav-links">
        <a href="#videoGrid">Videos</a>
        <button onclick="openResources()">Resources</button>
        <button onclick="showLauncher()">Switch Edition</button>
        <a href="https://discord.gg/3JvJSsJkh7" target="_blank" rel="noopener noreferrer">Discord</a>
      </div>
      <a class="btn btn-blue" href="https://www.youtube.com/@internalxcheat?sub_confirmation=1" target="_blank" rel="noopener noreferrer" style="padding:8px 16px;font-size:12px">Subscribe</a>
    </div>
  </header>

  <main class="container" style="flex:1">
    <section class="hero">
      <div class="hero-box">
        <span style="color:var(--sky);font-size:12px;font-weight:600">Alya Winter Edition</span>
        <h1 id="wsHeroTitle">Panel Making Series</h1>
        <p id="wsHeroDesc"></p>
        <div class="hero-actions">
          <a class="btn btn-discord" href="https://discord.gg/3JvJSsJkh7" target="_blank" rel="noopener noreferrer">Join Discord</a>
          <a class="btn btn-yt" href="https://www.youtube.com/@internalxcheat?sub_confirmation=1" target="_blank" rel="noopener noreferrer">Subscribe YouTube</a>
          <button class="btn btn-blue" onclick="openResources()">Video Resources</button>
        </div>
      </div>
      <div class="meta-strip">
        <span class="mono" id="wsCount">32 Episodes</span><span>·</span><span id="wsEditionTag">INTERNAL X CHEATS</span>
      </div>
    </section>

    <div class="toolbar" id="wsToolbar">
      <h2 class="display" style="font-size:22px">All Videos</h2>
      <input type="text" class="search-input" id="searchBox" placeholder="Search videos..." oninput="renderGrid()" />
    </div>

    <div class="video-grid" id="videoGrid"></div>
    <div class="empty-box" id="emptyBox" style="display:none">
      <h2>Ananya X Cheats Videos Coming Soon</h2>
      <p>Add your Ananya X Cheats YouTube video IDs and resource URLs to the ANANYA_VIDEOS array inside this HTML file to populate this section instantly.</p>
      <button class="btn btn-blue" onclick="showLauncher()">Switch to Internal X Cheats</button>
    </div>
  </main>

  <footer><span id="footerBrand">INTERNAL X CHEATS</span> · Alya Blue Edition</footer>
</div>

<!-- 4. VIDEO RESOURCES OVERLAY -->
<div id="resPage">
  <div class="res-head">
    <div>
      <strong class="display" style="font-size:18px">Video Resources</strong>
      <div style="font-size:12px;color:var(--muted)" id="resSub"></div>
    </div>
    <button class="btn btn-blue" onclick="closeResources()" style="padding:8px 16px;font-size:12px">Close</button>
  </div>
  <div class="res-list" id="resList"></div>
</div>

<script>
const INTERNAL_VIDEOS = ${internalJson};
const ANANYA_VIDEOS = ${ananyaJson};

const EDITIONS = {
  internal: {
    name: "INTERNAL X CHEATS",
    htmlBrand: "INTERNAL <span>X</span> CHEATS",
    title: "Panel Making Series",
    desc: "Browse the complete Internal X Cheats tutorial library with instant YouTube playback and direct resource links.",
    videos: INTERNAL_VIDEOS
  },
  ananya: {
    name: "ANANYA X CHEATS",
    htmlBrand: "ANANYA <span>X</span> CHEATS",
    title: "Ananya Panel Making Series",
    desc: "Dedicated hub for Ananya X Cheats tutorials and downloadable project files.",
    videos: ANANYA_VIDEOS
  }
};

let currentId = null;
let gateStarted = false;
const verified = {};

document.getElementById("ananyaCount").textContent = ANANYA_VIDEOS.length > 0 ? ANANYA_VIDEOS.length + " Videos" : "Coming Soon";
document.getElementById("internalCount").textContent = INTERNAL_VIDEOS.length + " Videos";

function selectEdition(id){
  currentId = id;
  if(verified[id]){ enterWorkspace(id); return; }
  const ed = EDITIONS[id];
  document.getElementById("gateTitle").innerHTML = ed.htmlBrand;
  document.getElementById("gateDesc").textContent = "Welcome to " + ed.name + ". Please subscribe to the YouTube channel below to continue.";
  document.getElementById("gateDoneMsg").style.display = "none";
  document.getElementById("progressWrap").style.display = "none";
  document.getElementById("progressFill").style.width = "0%";
  document.getElementById("gateBackBtn").style.display = "inline-block";
  const btn = document.getElementById("gateYtBtn");
  btn.classList.remove("btn-done");
  btn.innerHTML = "▶ Subscribe YouTube Channel";
  gateStarted = false;
  document.getElementById("gateOverlay").classList.add("active");
}

function closeGate(){
  document.getElementById("gateOverlay").classList.remove("active");
}

function handleGateSubscribe(){
  if(gateStarted) return;
  gateStarted = true;
  const btn = document.getElementById("gateYtBtn");
  btn.classList.add("btn-done");
  btn.innerHTML = "✓ Subscribed · Verified";
  document.getElementById("gateDoneMsg").style.display = "block";
  document.getElementById("gateBackBtn").style.display = "none";
  setTimeout(startGateProgress, 600);
}

function startGateProgress(){
  document.getElementById("progressWrap").style.display = "block";
  let p = 0;
  const fill = document.getElementById("progressFill");
  const pct = document.getElementById("progressPct");
  const st = document.getElementById("progressStatus");
  const timer = setInterval(()=>{
    p += 2;
    fill.style.width = p + "%";
    pct.textContent = p + "%";
    if(p < 30) st.textContent = "Loading...";
    else if(p < 60) st.textContent = "Preparing Website...";
    else if(p < 90) st.textContent = "Almost Ready...";
    else st.textContent = "Entering Edition...";
    if(p >= 100){
      clearInterval(timer);
      verified[currentId] = true;
      setTimeout(()=>{
        document.getElementById("gateOverlay").classList.remove("active");
        enterWorkspace(currentId);
      }, 500);
    }
  }, 35);
}

function enterWorkspace(id){
  const ed = EDITIONS[id];
  document.getElementById("launcher").style.display = "none";
  document.getElementById("workspace").style.display = "flex";
  document.getElementById("wsBrand").innerHTML = ed.htmlBrand;
  document.getElementById("wsHeroTitle").textContent = ed.title;
  document.getElementById("wsHeroDesc").textContent = ed.desc;
  document.getElementById("wsCount").textContent = ed.videos.length + " Episodes";
  document.getElementById("wsEditionTag").textContent = ed.name;
  document.getElementById("footerBrand").textContent = ed.name;
  document.getElementById("searchBox").value = "";
  renderGrid();
  window.scrollTo(0, 0);
}

function showLauncher(){
  document.getElementById("workspace").style.display = "none";
  document.getElementById("launcher").style.display = "flex";
  window.scrollTo(0, 0);
}

function renderGrid(){
  const ed = EDITIONS[currentId];
  const grid = document.getElementById("videoGrid");
  const empty = document.getElementById("emptyBox");
  const toolbar = document.getElementById("wsToolbar");
  const q = document.getElementById("searchBox").value.trim().toLowerCase();

  if(!ed.videos.length){
    toolbar.style.display = "none";
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  toolbar.style.display = "flex";
  empty.style.display = "none";
  const list = ed.videos.filter(v => {
    if(!q) return true;
    const ep = String(v.episode).padStart(2,"0");
    return ("episode " + ep).includes(q) || ("episode " + v.episode).includes(q) || ("video " + v.episode).includes(q) || ep.includes(q);
  });
  grid.innerHTML = list.map(v =>
    '<div class="v-card">' +
      '<a class="v-thumb" href="https://youtu.be/' + v.id + '" target="_blank" rel="noopener noreferrer">' +
        '<img src="https://img.youtube.com/vi/' + v.id + '/hqdefault.jpg" alt="Episode ' + String(v.episode).padStart(2,"0") + '" referrerpolicy="no-referrer" />' +
      '</a>' +
      '<div class="v-body">' +
        '<div class="v-ep mono" style="font-size:13px;font-weight:600">Episode ' + String(v.episode).padStart(2,"0") + '</div>' +
        '<div class="v-foot">' +
          '<a href="https://youtu.be/' + v.id + '" target="_blank" rel="noopener noreferrer">Watch Video</a>' +
          '<a href="' + v.url + '" target="_blank" rel="noopener noreferrer" style="color:#cbd5e1">Resources ↗</a>' +
        '</div>' +
      '</div>' +
    '</div>'
  ).join("");
}

function openResources(){
  const ed = EDITIONS[currentId];
  document.getElementById("resSub").textContent = ed.name + " · " + ed.videos.length + " listed items";
  const list = document.getElementById("resList");
  if(!ed.videos.length){
    list.innerHTML = '<div class="empty-box" style="margin-top:40px"><h2>No Resources Yet</h2><p>Add videos for Ananya X Cheats to display download links here.</p></div>';
  } else {
    list.innerHTML = ed.videos.map(v =>
      '<div class="res-row">' +
        '<img src="https://img.youtube.com/vi/' + v.id + '/hqdefault.jpg" alt="Episode ' + String(v.episode).padStart(2,"0") + '" referrerpolicy="no-referrer" />' +
        '<div class="res-info"><div class="v-ep mono" style="font-size:14px;font-weight:600">Episode ' + String(v.episode).padStart(2,"0") + '</div></div>' +
        '<a class="btn btn-blue" href="' + v.url + '" target="_blank" rel="noopener noreferrer">Resources ↗</a>' +
      '</div>'
    ).join("");
  }
  document.getElementById("resPage").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeResources(){
  document.getElementById("resPage").classList.remove("active");
  document.body.style.overflow = "";
}

// Falling snow animation
(function(){
  const c = document.getElementById("snow-canvas");
  const ctx = c.getContext("2d");
  let w, h, flakes = [];
  function resize(){ w = c.width = window.innerWidth; h = c.height = window.innerHeight; }
  function mk(ry){ return { x:Math.random()*w, y:ry?Math.random()*h:-10, r:Math.random()*2.2+.8, s:Math.random()*.9+.35, o:Math.random()*.45+.2 }; }
  resize();
  for(let i=0;i<90;i++) flakes.push(mk(true));
  window.addEventListener("resize", resize);
  (function loop(){
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<flakes.length;i++){
      const f = flakes[i];
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      ctx.fillStyle = "rgba(224,242,254,"+f.o+")"; ctx.fill();
      f.y += f.s; f.x += Math.sin(f.y*0.008)*0.3;
      if(f.y > h+10) flakes[i] = mk(false);
    }
    requestAnimationFrame(loop);
  })();
})();

// Background music loop (Golden Brown)
(function(){
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");
  audio.volume = 0.45;
  function syncLabel(){
    if(audio.paused) btn.textContent = "Play Music";
    else if(audio.muted) btn.textContent = "Muted";
    else btn.textContent = "Golden Brown";
  }
  function tryPlay(){
    audio.play().then(syncLabel).catch(syncLabel);
  }
  tryPlay();
  function unlock(){
    if(audio.paused){ audio.play().then(()=>{ syncLabel(); }).catch(()=>{}); }
    if(!audio.paused){
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    }
  }
  window.addEventListener("pointerdown", unlock, { passive: true });
  window.addEventListener("keydown", unlock);
  window.toggleBgMusic = function(){
    if(audio.paused){ audio.muted = false; tryPlay(); return; }
    audio.muted = !audio.muted;
    syncLabel();
  };
})();
</script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'internal-ananya-x-cheats-alya-edition.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
