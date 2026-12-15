import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#f1f0ec;--card:#fff;--ink:#0f1115;--mut:#5d6370;--line:rgba(15,17,21,.08);--blue:#2f5bff;--orange:#ff8a4c;--mint:#16c79a;--r:28px}
body{background:var(--bg);color:var(--ink);font:400 16px/1.6 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.nav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:4px;padding:6px;background:rgba(255,255,255,.78);backdrop-filter:blur(16px);border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 40px -16px rgba(15,17,21,.25)}
.nav a{padding:9px 16px;border-radius:999px;text-decoration:none;font:600 14px 'Plus Jakarta Sans';color:var(--mut);transition:.25s}.nav a:hover{background:var(--bg);color:var(--ink)}.nav .cta{background:var(--ink);color:#fff}.nav .cta:hover{background:var(--blue);color:#fff}
.grid{max-width:1240px;margin:0 auto;padding:92px 18px 40px;display:grid;grid-template-columns:repeat(12,1fr);gap:14px}
.c{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:clamp(22px,2.4vw,34px);overflow:hidden;transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s;--mx:50%;--my:50%}
.c::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(420px circle at var(--mx) var(--my),rgba(47,91,255,.10),transparent 60%);opacity:0;transition:opacity .35s}.c:hover::after{opacity:1}
.c:hover{box-shadow:0 24px 50px -28px rgba(15,17,21,.35)}
.lab{font:600 12px 'Plus Jakarta Sans';letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}
.s8{grid-column:span 8}.s4{grid-column:span 4}.s3{grid-column:span 3}.s6{grid-column:span 6}.s5{grid-column:span 5}.s7{grid-column:span 7}.s12{grid-column:span 12}.r2{grid-row:span 2}
.hero{min-height:520px;display:flex;flex-direction:column;justify-content:flex-end;background:#0f1115;color:#fff;border-color:#0f1115}
.blob{position:absolute;border-radius:50%;filter:blur(60px);opacity:.75;animation:fl 14s ease-in-out infinite alternate}.b1{width:380px;height:380px;background:var(--blue);top:-120px;right:-60px}.b2{width:300px;height:300px;background:var(--orange);top:40px;right:220px;animation-delay:-4s;opacity:.55}.b3{width:260px;height:260px;background:var(--mint);bottom:-100px;left:-40px;animation-delay:-8s;opacity:.4}
@keyframes fl{to{transform:translate(40px,30px) scale(1.15)}}
.hero>*{position:relative;z-index:2}
.chip{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);font:600 13px 'Plus Jakarta Sans';backdrop-filter:blur(6px);width:max-content}.chip i{width:7px;height:7px;border-radius:50%;background:var(--mint);animation:pu 2s infinite}@keyframes pu{50%{opacity:.3}}
h1{font:800 clamp(40px,6.4vw,88px)/.98 'Plus Jakarta Sans';letter-spacing:-.045em;margin:20px 0 16px}h1 em{font-style:normal;background:linear-gradient(100deg,#8fb0ff,#ffb48a 55%,#6af0c8);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% 100%;animation:sh 6s linear infinite}@keyframes sh{to{background-position:-200% 0}}
.hero p{max-width:50ch;color:rgba(255,255,255,.78);font-size:clamp(16px,1.5vw,19px)}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:999px;font:700 14px 'Plus Jakarta Sans';text-decoration:none;transition:.3s;border:1px solid transparent}.btn.w{background:#fff;color:#0f1115}.btn.w:hover{transform:translateY(-3px);box-shadow:0 12px 30px -8px rgba(255,255,255,.4)}.btn.g{border-color:rgba(255,255,255,.3);color:#fff}.btn.g:hover{background:rgba(255,255,255,.12)}
.ph{padding:0;min-height:520px;background:#dcd8cf}.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.4s cubic-bezier(.22,1,.36,1)}.ph:hover img{transform:scale(1.05)}
.fc{position:absolute;z-index:3;padding:9px 14px;border-radius:14px;background:rgba(255,255,255,.88);backdrop-filter:blur(8px);font:700 13px 'Plus Jakarta Sans';box-shadow:0 10px 30px -10px rgba(0,0,0,.3);animation:bob 5s ease-in-out infinite}.fc:nth-of-type(1){top:22px;left:18px}.fc:nth-of-type(2){top:42%;right:16px;animation-delay:-1.6s}.fc:nth-of-type(3){bottom:22px;left:26px;animation-delay:-3.2s}@keyframes bob{50%{transform:translateY(-10px)}}
.met b{display:block;font:800 clamp(44px,5vw,72px)/1 'Plus Jakarta Sans';letter-spacing:-.05em;margin:14px 0 6px}.met .bar{height:6px;border-radius:9px;background:var(--bg);overflow:hidden}.met .bar i{display:block;height:100%;width:0;border-radius:9px;transition:width 1.6s cubic-bezier(.22,1,.36,1)}.met.in .bar i{width:var(--w)}
.tabs{display:grid;grid-template-columns:240px 1fr;gap:24px;margin-top:18px}.tl{display:grid;gap:6px;align-content:start}.tl button{text-align:left;padding:14px 16px;border-radius:16px;border:1px solid transparent;transition:.3s}.tl button b{display:block;font:700 15px 'Plus Jakarta Sans'}.tl button span{font-size:12.5px;color:var(--mut)}.tl button:hover{background:var(--bg)}.tl button[aria-selected=true]{background:var(--ink);color:#fff}.tl button[aria-selected=true] span{color:rgba(255,255,255,.65)}
.tp{animation:tin .5s cubic-bezier(.22,1,.36,1)}@keyframes tin{from{opacity:0;transform:translateY(10px)}}.tp[hidden]{display:none}.tp h3{font:800 clamp(24px,2.6vw,34px)/1.1 'Plus Jakarta Sans';letter-spacing:-.03em}.tp .imp{display:inline-flex;align-items:baseline;gap:10px;margin:14px 0;padding:10px 16px;border-radius:16px;background:linear-gradient(120deg,rgba(47,91,255,.1),rgba(22,199,154,.12))}.tp .imp b{font:800 30px 'Plus Jakarta Sans';letter-spacing:-.04em;color:var(--blue)}.tp .imp span{font-size:13px;color:var(--mut)}
.tp li{position:relative;padding:7px 0 7px 22px;color:#2b2f38;font-size:15px}.tp li::before{content:"";position:absolute;left:0;top:1.05em;width:10px;height:2px;background:var(--orange);border-radius:2px}.tgs{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.tgs span{padding:5px 11px;border-radius:999px;background:var(--bg);font:600 12px 'Plus Jakarta Sans'}
.steps li{display:grid;grid-template-columns:34px 1fr;gap:14px;padding-bottom:20px;position:relative}.steps li:not(:last-child)::before{content:"";position:absolute;left:16px;top:34px;bottom:2px;width:2px;background:linear-gradient(var(--blue),transparent);transform-origin:top;transform:scaleY(0);transition:transform 1s .3s}.steps.in li::before{transform:none}
.steps .n{width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:700 13px 'Plus Jakarta Sans'}.steps b{display:block;font:700 17px 'Plus Jakarta Sans'}.steps p{font-size:14px;color:var(--mut)}
.pj{padding:0;display:flex;flex-direction:column;text-decoration:none;color:inherit}.pj .cv{height:190px;position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:18px 24px;color:#fff;transition:.5s}.pj .cv::before{content:"";position:absolute;inset:-20%;background:var(--g);transition:transform 1s cubic-bezier(.22,1,.36,1)}.pj:hover .cv::before{transform:scale(1.15) rotate(3deg)}
.pj .cv b{position:relative;font:800 clamp(40px,4.4vw,60px)/1 'Plus Jakarta Sans';letter-spacing:-.05em}.pj .cv span{position:relative;margin-left:12px;font:600 13px 'Plus Jakarta Sans';opacity:.9;padding-bottom:8px}
.pj .bd{padding:22px 26px 26px;display:flex;flex-direction:column;gap:8px;flex:1}.pj h3{font:800 22px/1.15 'Plus Jakarta Sans';letter-spacing:-.025em;display:flex;justify-content:space-between;gap:10px}.pj h3 i{font-style:normal;transition:transform .35s;color:var(--blue)}.pj:hover h3 i{transform:translate(4px,-4px)}.pj p{color:var(--mut);font-size:15px}
.sk{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px 28px;margin-top:16px}.sk h4{font:700 13px 'Plus Jakarta Sans';margin-bottom:10px;color:var(--blue)}.sk div div{display:flex;flex-wrap:wrap;gap:6px}.sk span{padding:6px 12px;border-radius:999px;background:var(--bg);font:600 13px 'Plus Jakarta Sans';transition:.25s}.sk span:hover{background:var(--ink);color:#fff;transform:translateY(-2px)}
.about p{font-size:clamp(17px,1.5vw,20px);line-height:1.6;max-width:62ch}.about p+p{color:var(--mut);margin-top:14px}
.facts dl{display:grid;gap:0;margin-top:10px}.facts dl div{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14.5px}.facts dt{color:var(--mut)}.facts dd{font-weight:600;text-align:right}
.ct{background:var(--blue);color:#fff;border-color:var(--blue);text-align:center;padding:clamp(40px,6vw,90px) 24px}.ct h2{font:800 clamp(34px,6vw,84px)/1 'Plus Jakarta Sans';letter-spacing:-.05em}.ct a.m{display:inline-block;margin-top:20px;font:700 clamp(18px,2.4vw,30px) 'Plus Jakarta Sans';text-decoration:none;border-bottom:3px solid rgba(255,255,255,.5);padding-bottom:4px}.ct a.m:hover{border-color:#fff}.ct .btns{justify-content:center}
.ct::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 80% at 50% 120%,rgba(255,255,255,.28),transparent 70%)}.ct>*{position:relative}
.js .rv{opacity:0;transform:translateY(30px) scale(.985);transition:opacity .8s cubic-bezier(.22,1,.36,1) calc(var(--i)*80ms),transform .8s cubic-bezier(.22,1,.36,1) calc(var(--i)*80ms),box-shadow .5s}.js .rv.in{opacity:1;transform:none}
@media(max-width:960px){.s8,.s4,.s3,.s7,.s5,.s6{grid-column:span 12}.s3{grid-column:span 6}.r2{grid-row:auto}.ph{min-height:420px}.tabs{grid-template-columns:1fr}.tl{grid-auto-flow:column;overflow-x:auto}.tl button{min-width:170px}.nav a:not(.cta){display:none}}
`

const js = String.raw`
U.reveal('.rv', 0.1)
U.$$('.c').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px') }) })
var tabs = U.$$('[role=tab]'), panels = U.$$('[role=tabpanel]')
tabs.forEach(function (t, i) { t.addEventListener('click', function () { tabs.forEach(function (x, j) { x.setAttribute('aria-selected', j === i); panels[j].hidden = j !== i }) }) })
`
const grads = [
  'linear-gradient(135deg,#2f5bff,#16c79a)',
  'linear-gradient(135deg,#ff8a4c,#ff4d6d)',
  'linear-gradient(135deg,#16c79a,#2f9bff)',
  'linear-gradient(135deg,#ffb84c,#ff6f4c)',
]

export default {
  id: 'bento-light',
  name: 'Bento Light',
  vibe: 'Soft SaaS · bento cards · spotlight glow · tabs',
  html() {
    const widths = ['90%', '70%', '84%', '55%']
    const body = `
<nav class="nav" aria-label="Primary"><a href="#top">Home</a><a href="#exp">Experience</a><a href="#work">Work</a><a href="#stack">Stack</a><a class="cta" href="#contact">Say hello</a></nav>
<div class="grid" id="top">
<section class="c hero s8 r2 rv"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><span class="chip"><i></i>${esc(D.location)}</span><h1>${esc(D.first)} ${esc(D.last)} builds products that <em>matter.</em></h1><p>${esc(D.tagline)}</p><div class="btns"><a class="btn w" href="${esc(D.resume)}">Download résumé ↓</a><a class="btn g" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn g" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></section>
<figure class="c ph s4 r2 rv"><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"><span class="fc">⚛ React</span><span class="fc">✦ Claude Code</span><span class="fc">▲ NestJS</span></figure>
${each(D.metrics, (m, i) => `<div class="c met s3 rv"><span class="lab">${esc(m.label)}</span><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><div class="bar"><i style="--w:${widths[i]};background:${['var(--blue)', 'var(--orange)', 'var(--mint)', 'var(--ink)'][i]}"></i></div></div>`)}
<section class="c s8 rv" id="exp"><span class="lab">Experience</span><div class="tabs"><div class="tl" role="tablist" aria-label="Roles">${each(D.experience, (e, i) => `<button role="tab" aria-selected="${i === 0}" id="t${i}" aria-controls="p${i}"><b>${esc(e.company)}</b><span>${esc(e.dates)}</span></button>`)}</div><div>${each(D.experience, (e, i) => `<div class="tp" role="tabpanel" id="p${i}" aria-labelledby="t${i}"${i ? ' hidden' : ''}><h3>${esc(e.role)}</h3>${e.sub ? `<p style="color:var(--mut)">${esc(e.sub)}</p>` : ''}<div class="imp"><b>${esc(e.impact[0])}</b><span>${esc(e.impact[1])}</span></div><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div class="tgs">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div>`)}</div></div></section>
<section class="c s4 rv"><span class="lab">How I work with agents</span><ol class="steps rv" style="margin-top:18px">${each(D.method, (m, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(m[0])}</b><p>${esc(m[1])}</p></div></li>`)}</ol></section>
<div class="s12" id="work" style="margin-top:6px"><span class="lab" style="padding:0 8px">Selected work</span></div>
${each(D.projects, (p, i) => `<a class="c pj s6 rv" href="#work"><div class="cv" style="--g:${grads[i]}"><b>${esc(p.fig)}</b><span>${esc(p.cap)}</span></div><div class="bd"><span class="lab">${esc(p.type)} · ${esc(p.role)}</span><h3>${esc(p.name)} <i>↗</i></h3><p>${esc(p.desc)}</p><div class="tgs">${each(p.tech.slice(0, 5), (t) => `<span>${esc(t)}</span>`)}</div></div></a>`)}
<section class="c s12 rv" id="stack"><span class="lab">Stack</span><div class="sk">${each(Object.entries(D.skills), ([k, v]) => `<div><h4>${esc(k)}</h4><div>${each(v, (s) => `<span>${esc(s)}</span>`)}</div></div>`)}</div></section>
<section class="c about s7 rv"><span class="lab">About</span><div style="margin-top:14px">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div></section>
<section class="c facts s5 rv"><span class="lab">At a glance</span><dl><div><dt>Role</dt><dd>${esc(D.title)}</dd></div><div><dt>Based</dt><dd>${esc(D.city)}, India</dd></div><div><dt>Education</dt><dd>B.Com, BKNMU</dd></div><div><dt>Languages</dt><dd>${esc(D.languages.join(', '))}</dd></div><div><dt>Focus</dt><dd>Payments, agentic dev</dd></div></dl></section>
<section class="c ct s12 rv" id="contact"><h2>Let's build something<br>extraordinary.</h2><a class="m" href="mailto:${esc(D.email)}">${esc(D.email)}</a><div class="btns"><a class="btn w" href="mailto:${esc(D.email)}">Say hello ↗</a><a class="btn g" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a></div></section>
</div>`
    return page({ title: `${D.name} — Bento Light`, fonts: fontsLink(['Plus+Jakarta+Sans:wght@400;500;600;700;800']), css, body, js, themeColor: '#f1f0ec' })
  },
}
