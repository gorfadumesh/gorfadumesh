import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--tx:#14161f;--mut:#5b6072;--gl:rgba(255,255,255,.72);--gb:rgba(255,255,255,.55);--ac:#2563eb;--sh:0 30px 80px -20px rgba(20,22,40,.5),0 0 0 .5px rgba(20,22,40,.25)}
html,body{height:100%;overflow:hidden}
body{font:400 15px/1.55 'Figtree',system-ui,sans-serif;color:var(--tx);-webkit-font-smoothing:antialiased;background:#e9d2c4;user-select:none}
.wp{position:fixed;inset:0;background:linear-gradient(165deg,#ffe6c8 0%,#ffbfa6 28%,#a9c4ff 70%,#6f95ff 100%);overflow:hidden}
.wp i{position:absolute;border-radius:50%;filter:blur(70px);animation:wf 24s ease-in-out infinite alternate}.wp i:nth-child(1){width:46vmax;height:46vmax;left:-10vmax;top:-12vmax;background:#fff3d6;opacity:.8}.wp i:nth-child(2){width:40vmax;height:40vmax;right:-8vmax;bottom:-10vmax;background:#3f6fff;opacity:.5;animation-delay:-8s}.wp i:nth-child(3){width:30vmax;height:30vmax;left:34vmax;top:30vh;background:#ff8e72;opacity:.45;animation-delay:-14s}@keyframes wf{to{transform:translate(8vmax,6vmax) scale(1.15)}}
.wp b{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font:800 clamp(80px,17vw,260px)/.8 'Figtree';letter-spacing:-.07em;color:rgba(255,255,255,.34);text-align:center;pointer-events:none;white-space:nowrap;mix-blend-mode:soft-light}
.mb{position:fixed;top:0;left:0;right:0;height:32px;z-index:2000;display:flex;align-items:center;gap:18px;padding:0 14px;background:rgba(255,255,255,.5);backdrop-filter:blur(24px) saturate(1.7);border-bottom:.5px solid rgba(20,22,40,.12);font:600 13.5px 'Figtree'}
.mb .m{display:flex;gap:18px;font-weight:500}.mb .m span{cursor:default;opacity:.85}.mb .sp{flex:1}.mb .r{display:flex;align-items:center;gap:14px;font:500 12.5px 'Geist Mono',monospace}.mb .r svg{width:17px;height:17px}
.ic{position:fixed;right:22px;top:58px;display:grid;gap:14px;z-index:5}.ic a{display:grid;justify-items:center;gap:5px;width:84px;text-decoration:none;color:#fff;font:600 12px 'Figtree';text-shadow:0 1px 5px rgba(0,0,0,.45);text-align:center;padding:6px 2px;border-radius:10px;transition:background .2s}.ic a:hover,.ic a:focus-visible{background:rgba(255,255,255,.25)}.ic a span{width:54px;height:54px;border-radius:14px;display:grid;place-items:center;background:var(--g);box-shadow:0 8px 20px -8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.5)}.ic a svg{width:28px;height:28px;stroke:#fff;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.win{position:fixed;z-index:10;width:min(680px,92vw);height:min(540px,calc(100vh - 150px));display:flex;flex-direction:column;border-radius:14px;background:var(--gl);backdrop-filter:blur(34px) saturate(1.8);box-shadow:var(--sh);overflow:hidden;transform-origin:50% 100%;animation:wo .42s cubic-bezier(.2,1.3,.4,1);user-select:text}
.win[hidden]{display:none}.win.cl{animation:wc .25s forwards}.win.mx{inset:40px 8px 96px 8px!important;width:auto;height:auto}.win:not(.fo){box-shadow:0 14px 40px -16px rgba(20,22,40,.35),0 0 0 .5px rgba(20,22,40,.2)}
@keyframes wo{from{opacity:0;transform:scale(.82) translateY(40px)}}@keyframes wc{to{opacity:0;transform:scale(.88) translateY(30px)}}
.tbr{display:flex;align-items:center;gap:10px;padding:0 14px;height:42px;flex:0 0 auto;cursor:grab;background:rgba(255,255,255,.55);border-bottom:.5px solid rgba(20,22,40,.12);touch-action:none}.tbr:active{cursor:grabbing}.tbr h2{flex:1;text-align:center;font:600 13.5px 'Figtree';color:#2c3040;margin-right:52px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tl{display:flex;gap:8px}.tl button{width:13px;height:13px;border-radius:50%;border:.5px solid rgba(0,0,0,.18);position:relative}.tl .c{background:#ff5f57}.tl .m{background:#febc2e}.tl .z{background:#28c840}.tl button:hover::after{content:"";position:absolute;inset:3px;background:rgba(0,0,0,.4);border-radius:50%}
.wb{flex:1;overflow:auto;padding:22px 24px 26px;overscroll-behavior:contain}.wb::-webkit-scrollbar{width:9px}.wb::-webkit-scrollbar-thumb{background:rgba(20,22,40,.25);border-radius:9px;border:2px solid transparent;background-clip:content-box}
.wb h3{font:800 clamp(24px,3.2vw,34px)/1.05 'Figtree';letter-spacing:-.035em}.wb .lab{font:600 11.5px 'Geist Mono';letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}.wb p{color:#2c3040}
.abt{display:grid;grid-template-columns:170px 1fr;gap:22px}.abt img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:12px;box-shadow:0 10px 24px -10px rgba(0,0,0,.5)}.abt p+p{margin-top:10px}.abt .mt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.abt .mt div{padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.7);border:.5px solid rgba(20,22,40,.1)}.abt .mt b{display:block;font:800 28px/1 'Figtree';letter-spacing:-.04em;color:var(--ac)}.abt .mt span{font-size:12px;color:var(--mut)}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.pill{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:var(--ac);color:#fff;text-decoration:none;font:600 13px 'Figtree';transition:.2s;border:0}.pill:hover{filter:brightness(1.12);transform:translateY(-1px)}.pill.g{background:rgba(255,255,255,.8);color:var(--tx);border:.5px solid rgba(20,22,40,.2)}
.exp{display:grid;grid-template-columns:180px 1fr;gap:18px;min-height:100%}.exp .ls{display:grid;gap:4px;align-content:start}.exp .ls button{text-align:left;padding:10px 12px;border-radius:10px;transition:.2s}.exp .ls button b{display:block;font:700 14px 'Figtree'}.exp .ls button span{font-size:12px;color:var(--mut)}.exp .ls button:hover{background:rgba(255,255,255,.55)}.exp .ls button[aria-selected=true]{background:var(--ac);color:#fff}.exp .ls button[aria-selected=true] span{color:rgba(255,255,255,.8)}
.exp .pn{animation:fi .4s}.exp .pn[hidden]{display:none}@keyframes fi{from{opacity:0;transform:translateY(8px)}}.exp .im{display:inline-flex;align-items:baseline;gap:8px;margin:10px 0;padding:6px 12px;border-radius:10px;background:rgba(37,99,235,.12)}.exp .im b{font:800 20px 'Figtree';color:var(--ac);letter-spacing:-.03em}.exp .im span{font-size:12.5px;color:var(--mut)}.exp li{padding:5px 0 5px 18px;position:relative;font-size:14.5px}.exp li::before{content:"";position:absolute;left:2px;top:.85em;width:6px;height:6px;border-radius:50%;background:var(--ac)}.exp .tg{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}.exp .tg span{padding:3px 9px;border-radius:7px;background:rgba(255,255,255,.75);border:.5px solid rgba(20,22,40,.12);font:500 11.5px 'Geist Mono'}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pc{padding:16px;border-radius:14px;background:rgba(255,255,255,.7);border:.5px solid rgba(20,22,40,.1);transition:.25s}.pc:hover{transform:translateY(-3px);box-shadow:0 14px 26px -14px rgba(20,22,40,.4);background:#fff}.pc b.f{display:block;font:800 36px/1 'Figtree';letter-spacing:-.05em;background:linear-gradient(120deg,#2563eb,#ff7a59);-webkit-background-clip:text;background-clip:text;color:transparent}.pc .cp{font-size:12px;color:var(--mut)}.pc h4{font:700 16px/1.2 'Figtree';margin:10px 0 4px}.pc p{font-size:13.5px}.pc .ty{font:600 10.5px 'Geist Mono';letter-spacing:.1em;text-transform:uppercase;color:var(--ac)}
.sg{display:grid;gap:14px}.sg h4{font:600 11.5px 'Geist Mono';letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin-bottom:6px}.sg .tg{display:flex;flex-wrap:wrap;gap:6px}.sg .tg span{padding:6px 12px;border-radius:10px;background:rgba(255,255,255,.78);border:.5px solid rgba(20,22,40,.12);font:600 13px 'Figtree';transition:.2s}.sg .tg span:hover{background:var(--ac);color:#fff;transform:translateY(-2px)}
.mail{display:grid;gap:0;border-radius:12px;overflow:hidden;border:.5px solid rgba(20,22,40,.15);background:rgba(255,255,255,.75)}.mail div{display:flex;gap:12px;padding:10px 14px;border-bottom:.5px solid rgba(20,22,40,.1);font-size:14px}.mail div span:first-child{color:var(--mut);min-width:60px}.mail .bd{display:block;padding:16px 14px;min-height:130px;font-size:15px}
.dock{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:1500;display:flex;align-items:flex-end;gap:10px;padding:9px 12px 9px;border-radius:24px;background:rgba(255,255,255,.4);backdrop-filter:blur(26px) saturate(1.8);border:.5px solid rgba(255,255,255,.7);box-shadow:0 20px 50px -20px rgba(20,22,40,.5)}
.dk{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:var(--g);box-shadow:0 8px 18px -8px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.55);transform-origin:50% 100%;transform:scale(var(--s,1));transition:transform .12s ease-out;color:#fff;text-decoration:none}.dk svg{width:28px;height:28px;stroke:#fff;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dk::after{content:attr(data-l);position:absolute;bottom:calc(100% + 12px);left:50%;transform:translateX(-50%) scale(calc(1/var(--s,1)));white-space:nowrap;padding:4px 10px;border-radius:7px;background:rgba(20,22,40,.85);color:#fff;font:600 12px 'Figtree';opacity:0;pointer-events:none;transition:.15s}.dk:hover::after,.dk:focus-visible::after{opacity:1}
.dk i{position:absolute;bottom:-7px;left:50%;width:4px;height:4px;border-radius:50%;background:#2c3040;transform:translateX(-50%) scale(0);transition:.25s}.dk.on i{transform:translateX(-50%) scale(1)}.dsep{width:1px;align-self:stretch;margin:6px 2px;background:rgba(20,22,40,.2)}
@media(max-width:760px){.ic,.mb .m,.wp b{display:none}.win,.win.mx{inset:32px 0 86px 0!important;width:auto;height:auto;border-radius:0}.tbr{cursor:default}.abt,.exp,.pgrid{grid-template-columns:1fr}.abt img{max-width:150px}.exp .ls{grid-auto-flow:column;overflow:auto}.exp .ls button{min-width:150px}.dock{gap:6px;padding:7px 8px;border-radius:20px;max-width:96vw}.dk{width:44px;height:44px;border-radius:12px}.dk svg{width:22px;height:22px}.dsep,.dk[data-hide]{display:none}}
`

const js = String.raw`
var wins = {}, z = 20, mobile = matchMedia('(max-width:760px)')
U.$$('.win').forEach(function (w) { wins[w.id] = w })
function focusWin(w) { Object.keys(wins).forEach(function (k) { wins[k].classList.remove('fo') }); w.classList.add('fo'); w.style.zIndex = ++z }
function dockState() { U.$$('.dk[data-w]').forEach(function (d) { d.classList.toggle('on', !wins[d.dataset.w].hidden) }) }
function openWin(id) {
  var w = wins[id]; if (!w) return
  if (mobile.matches) Object.keys(wins).forEach(function (k) { if (k !== id) wins[k].hidden = true })
  if (w.hidden) { w.hidden = false; w.classList.remove('cl'); w.style.animation = 'none'; void w.offsetWidth; w.style.animation = '' }
  focusWin(w); dockState()
}
function closeWin(id) { var w = wins[id]; w.classList.add('cl'); setTimeout(function () { w.hidden = true; w.classList.remove('cl', 'fo'); dockState() }, U.reduced ? 0 : 240) }
U.$$('.dk[data-w]').forEach(function (d) { d.addEventListener('click', function () { var w = wins[d.dataset.w]; if (!w.hidden && w.classList.contains('fo') && !mobile.matches) closeWin(d.dataset.w); else openWin(d.dataset.w) }) })
U.$$('.win').forEach(function (w, i) {
  var bar = U.$('.tbr', w)
  w.style.left = (mobile.matches ? 0 : 6 + i * 4.5) + '%'; w.style.top = (mobile.matches ? 32 : 58 + i * 28) + 'px'
  w.addEventListener('pointerdown', function () { focusWin(w) })
  U.$('.c', w).addEventListener('click', function () { closeWin(w.id) })
  U.$('.m', w).addEventListener('click', function () { closeWin(w.id) })
  U.$('.z', w).addEventListener('click', function () { w.classList.toggle('mx') })
  bar.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button') || mobile.matches || w.classList.contains('mx')) return
    var r = w.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top
    bar.setPointerCapture(e.pointerId)
    function mv(ev) { w.style.left = Math.max(-r.width + 120, Math.min(innerWidth - 120, ev.clientX - dx)) + 'px'; w.style.top = Math.max(34, Math.min(innerHeight - 90, ev.clientY - dy)) + 'px' }
    function up() { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up) }
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up)
  })
  bar.addEventListener('dblclick', function () { w.classList.toggle('mx') })
})
addEventListener('keydown', function (e) { if (e.key === 'Escape') { var f = U.$('.win.fo'); if (f) closeWin(f.id) } })
var dock = U.$('.dock'), dks = U.$$('.dk')
if (!U.reduced) {
  dock.addEventListener('pointermove', function (e) { dks.forEach(function (d) { var r = d.getBoundingClientRect(), dist = Math.abs(e.clientX - (r.left + r.width / 2)); d.style.setProperty('--s', 1 + .55 * Math.max(0, 1 - dist / 120)) }) })
  dock.addEventListener('pointerleave', function () { dks.forEach(function (d) { d.style.setProperty('--s', 1) }) })
}
var tabs = U.$$('[role=tab]'), panels = U.$$('[role=tabpanel]')
tabs.forEach(function (t, i) { t.addEventListener('click', function () { tabs.forEach(function (x, j) { x.setAttribute('aria-selected', j === i); panels[j].hidden = j !== i }) }) })
function clk() { var d = new Date(); U.$('#clk').textContent = d.toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).replace(',', '') + ' IST' }
clk(); setInterval(clk, 20000)
U.$$('.win').forEach(function (w) { w.hidden = true })
openWin('w-about'); if (!mobile.matches) openWin('w-exp')
U.$$('.win [data-n]').forEach(function (e) { e.textContent = (e.dataset.pre || '') + e.dataset.n + (e.dataset.suf || '') })
`

const G = {
  about: 'linear-gradient(135deg,#ff9a6b,#ff5e8a)',
  exp: 'linear-gradient(135deg,#4f8cff,#2540d4)',
  work: 'linear-gradient(135deg,#34d399,#0d9488)',
  stack: 'linear-gradient(135deg,#fbbf24,#f97316)',
  mail: 'linear-gradient(135deg,#60a5fa,#38bdf8)',
  file: 'linear-gradient(135deg,#94a3b8,#475569)',
  gh: 'linear-gradient(135deg,#3b3f4f,#14161f)',
  li: 'linear-gradient(135deg,#2f7fd6,#0a4d9e)',
}
const I = {
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>',
  brief: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" opacity=".7"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.2"/><path d="m4 7.5 8 6 8-6"/>',
  file: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.5 13h5M9.5 16.5h5"/>',
  gh: '<path d="M9 19c-4 1.2-4-2-5.6-2.5M14.5 21v-3a2.6 2.6 0 0 0-.7-2c2.5-.3 5-1.2 5-5.5a4.3 4.3 0 0 0-1.2-3 4 4 0 0 0-.1-3s-1-.3-3.1 1.2a10.6 10.6 0 0 0-5.6 0C6.7 3.7 5.7 4 5.7 4a4 4 0 0 0-.1 3 4.3 4.3 0 0 0-1.2 3c0 4.3 2.5 5.2 5 5.5a2.6 2.6 0 0 0-.7 2v3"/>',
  li: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 10.5v6M8.5 7.6v.01M12 16.5v-6m0 3c0-1.7 1-2.8 2.4-2.8s2.1 1 2.1 2.6v3.2"/>',
}
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`

export default {
  id: 'desktop-os',
  name: 'Desktop OS',
  vibe: 'Windowed desktop · draggable apps · magnifying dock',
  html() {
    const win = (id, title, content) => `<section class="win" id="${id}" role="dialog" aria-label="${esc(title)}" hidden><div class="tbr"><div class="tl"><button class="c" aria-label="Close"></button><button class="m" aria-label="Minimize"></button><button class="z" aria-label="Zoom"></button></div><h2>${esc(title)}</h2></div><div class="wb">${content}</div></section>`
    const about = `<div class="abt"><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"><div><div class="lab">Hello, I'm</div><h3>${esc(D.name)}</h3><p style="margin:6px 0 10px;color:var(--ac);font-weight:600">${esc(D.title)} · ${esc(D.location)}</p><p>${esc(D.about[0])}</p><p>${esc(D.about[1])}</p><div class="mt">${each(D.metrics, (m) => `<div><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div><div class="row"><a class="pill" href="mailto:${esc(D.email)}">Say hello</a><a class="pill g" href="${esc(D.resume)}">Open résumé</a></div></div></div>`
    const exp = `<div class="exp"><div class="ls" role="tablist" aria-label="Roles">${each(D.experience, (e, i) => `<button role="tab" id="et${i}" aria-controls="ep${i}" aria-selected="${i === 0}"><b>${esc(e.company)}</b><span>${esc(e.dates)}</span></button>`)}</div><div>${each(D.experience, (e, i) => `<div class="pn" role="tabpanel" id="ep${i}" aria-labelledby="et${i}"${i ? ' hidden' : ''}><h3>${esc(e.role)}</h3>${e.sub ? `<p style="color:var(--mut);font-size:13.5px">${esc(e.sub)}</p>` : ''}<div class="im"><b>${esc(e.impact[0])}</b><span>${esc(e.impact[1])}</span></div><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div class="tg">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div>`)}</div></div>`
    const work = `<div class="pgrid">${each(D.projects, (p) => `<div class="pc"><span class="ty">${esc(p.type)} · ${esc(p.role)}</span><b class="f" style="margin-top:8px">${esc(p.fig)}</b><div class="cp">${esc(p.cap)}</div><h4>${esc(p.name)}</h4><p>${esc(p.desc)}</p></div>`)}</div>`
    const stack = `<div class="sg">${each(Object.entries(D.skills), ([k, v]) => `<div><h4>${esc(k)}</h4><div class="tg">${each(v, (s) => `<span>${esc(s)}</span>`)}</div></div>`)}</div>`
    const mail = `<h3 style="margin-bottom:14px">Let's build something extraordinary.</h3><div class="mail"><div><span>To:</span><span>${esc(D.name)}</span></div><div><span>Email:</span><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></div><div><span>Subject:</span><span>Hello ${esc(D.first)} 👋</span></div><div class="bd"><p>Hi ${esc(D.first)},<br><br>I'd love to talk about…</p></div></div><div class="row"><a class="pill" href="mailto:${esc(D.email)}">Compose email</a><a class="pill g" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a class="pill g" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub</a></div><p class="lab" style="margin-top:18px">${esc(D.education)} · ${esc(D.languages.join(' / '))}</p>`
    const dk = (k, label, g, w) => `<button class="dk" data-w="${w}" data-l="${label}" style="--g:${g}" aria-label="${label}">${svg(k)}<i></i></button>`
    const dl = (k, label, g, href, ext) => `<a class="dk" data-l="${label}" style="--g:${g}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''} aria-label="${label}" data-hide>${svg(k)}</a>`
    const body = `
<div class="wp" aria-hidden="true"><i></i><i></i><i></i><b>${esc(D.first)}</b></div>
<div class="mb"><b> ${esc(D.first)}OS</b><div class="m"><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span></div><div class="sp"></div><div class="r"><span>${esc(D.city)}</span><svg viewBox="0 0 24 24" fill="none" stroke="#14161f" stroke-width="2" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r=".8" fill="#14161f"/></svg><span id="clk">—</span></div></div>
<div class="ic"><a href="${esc(D.resume)}" style="--g:${G.file}"><span>${svg('file')}</span>Résumé.pdf</a><a href="${esc(D.github)}" target="_blank" rel="noopener" style="--g:${G.gh}"><span>${svg('gh')}</span>GitHub</a><a href="${esc(D.linkedin)}" target="_blank" rel="noopener" style="--g:${G.li}"><span>${svg('li')}</span>LinkedIn</a></div>
${win('w-about', 'About — ' + D.name, about)}${win('w-exp', 'Experience', exp)}${win('w-work', 'Projects', work)}${win('w-stack', 'Stack', stack)}${win('w-mail', 'Contact', mail)}
<nav class="dock" aria-label="Apps">${dk('user', 'About', G.about, 'w-about')}${dk('brief', 'Experience', G.exp, 'w-exp')}${dk('grid', 'Projects', G.work, 'w-work')}${dk('layers', 'Stack', G.stack, 'w-stack')}${dk('mail', 'Contact', G.mail, 'w-mail')}<span class="dsep"></span>${dl('file', 'Résumé', G.file, D.resume)}${dl('gh', 'GitHub', G.gh, D.github, true)}</nav>`
    return page({
      title: `${D.name} — Desktop OS`,
      fonts: fontsLink(['Figtree:wght@400;500;600;700;800', 'Geist+Mono:wght@400;500;600']),
      css, body, js, themeColor: '#ffbfa6',
    })
  },
}
