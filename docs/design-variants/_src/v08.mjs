import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#0e3b8f;--ln:rgba(255,255,255,.16);--tx:#e8f0ff;--mut:#a4bff0;--y:#ffd84a;--c:#8fe6ff}
body{background:var(--bg);color:var(--tx);font:400 17px/1.6 'Barlow',system-ui,sans-serif;background-image:linear-gradient(rgba(255,255,255,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.075) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.14) 1px,transparent 1px);background-size:20px 20px,20px 20px,100px 100px,100px 100px;background-attachment:fixed;overflow-x:hidden;cursor:crosshair}
.mono{font-family:'Azeret Mono',monospace;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase}
.frame{position:fixed;inset:12px;border:1.5px solid rgba(255,255,255,.55);pointer-events:none;z-index:50}
.frame::before,.frame::after{content:"";position:absolute;inset:6px;border:1px solid var(--ln)}.frame::after{display:none}
.xh{position:fixed;inset:0;z-index:45;pointer-events:none}.xh i{position:absolute;background:rgba(255,216,74,.55)}.xh i:first-child{left:0;right:0;height:1px;top:var(--y,-10px)}.xh i:nth-child(2){top:0;bottom:0;width:1px;left:var(--x,-10px)}.xh b{position:absolute;left:calc(var(--x,-10px) + 10px);top:calc(var(--y,-10px) + 8px);font:500 10.5px 'Azeret Mono';color:var(--y);background:rgba(10,45,110,.8);padding:2px 6px;white-space:nowrap}
.tb{position:fixed;right:24px;bottom:24px;z-index:55;display:grid;grid-template-columns:auto auto;border:1.5px solid rgba(255,255,255,.7);background:rgba(10,45,115,.92);backdrop-filter:blur(6px);font:500 10.5px 'Azeret Mono';letter-spacing:.06em;text-transform:uppercase}.tb div{padding:5px 10px;border:.5px solid var(--ln)}.tb .l{color:var(--mut)}.tb .v{color:var(--y)}.tb .w{grid-column:1/-1;font:700 15px 'Barlow Condensed';letter-spacing:.14em;color:#fff;text-align:center;padding:7px}
.w{max-width:1240px;margin:0 auto;padding:0 clamp(30px,5vw,60px)}
nav.t{position:absolute;top:34px;left:0;right:0;display:flex;justify-content:space-between;gap:12px;z-index:5}nav.t a{text-decoration:none;color:var(--tx);padding:4px 0;border-bottom:1px dashed transparent;transition:.25s}nav.t a:hover{color:var(--y);border-color:var(--y)}nav.t div{display:flex;gap:22px;flex-wrap:wrap}
.hero{position:relative;min-height:100svh;padding-top:120px;padding-bottom:110px;display:grid;grid-template-columns:1.4fr .6fr;gap:30px;align-items:center}
.nmw{position:relative}.dim{display:flex;align-items:center;gap:0;color:var(--y);margin-bottom:12px}.dim::before,.dim::after{content:"";flex:1;height:1px;background:var(--y)}.dim span{padding:0 12px;font:500 11px 'Azeret Mono';letter-spacing:.14em;text-transform:uppercase}.dim i{width:1px;height:14px;background:var(--y)}
h1{font:300 clamp(70px,13.4vw,224px)/.84 'Barlow Condensed';text-transform:uppercase;letter-spacing:-.02em}h1 b{font-weight:700;display:block;color:#fff}h1 span{display:block;-webkit-text-stroke:1.3px var(--tx);color:transparent}
h1 .ch{display:inline-block;opacity:0;transform:translateY(16px);animation:ci .8s cubic-bezier(.2,.9,.2,1) forwards;animation-delay:calc(var(--k)*45ms + .2s)}@keyframes ci{to{opacity:1;transform:none}}
.vd{position:absolute;right:-26px;top:34px;bottom:0;width:20px;display:flex;flex-direction:column;align-items:center;color:var(--y)}.vd::before,.vd::after{content:"";flex:1;width:1px;background:var(--y)}.vd span{writing-mode:vertical-rl;padding:10px 0;font:500 11px 'Azeret Mono';letter-spacing:.14em;text-transform:uppercase}
.hero p.d{max-width:48ch;margin-top:26px;font-size:clamp(17px,1.5vw,20px);color:#d4e2ff}.hero p.d b{color:var(--y);font-weight:600}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border:1.5px solid var(--tx);text-decoration:none;font:500 12px 'Azeret Mono';letter-spacing:.1em;text-transform:uppercase;transition:.25s;position:relative}.btn:hover{background:var(--y);color:#0a2a6b;border-color:var(--y)}.btn.f{background:var(--y);color:#0a2a6b;border-color:var(--y)}.btn.f:hover{background:#fff;border-color:#fff}
.fig{position:relative;border:1.5px solid var(--tx);padding:10px;background:rgba(8,40,110,.5)}.fig img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;filter:grayscale(1) contrast(1.1) brightness(.9);mix-blend-mode:luminosity;opacity:.85}.fig::before{content:"";position:absolute;inset:10px;background:linear-gradient(var(--c),var(--c)) 0 0/100% 1px no-repeat;opacity:.0;animation:scan 5s ease-in-out infinite;pointer-events:none;box-shadow:0 0 14px var(--c)}@keyframes scan{0%{opacity:.9;transform:translateY(0)}50%{opacity:.9;transform:translateY(calc(100% * 0 + 250px))}100%{opacity:.9;transform:translateY(0)}}
.fig figcaption{display:flex;justify-content:space-between;gap:8px;margin-top:8px;color:var(--mut)}
.fig .c{position:absolute;width:14px;height:14px;border:2px solid var(--y)}.fig .c.a{left:-6px;top:-6px;border-right:0;border-bottom:0}.fig .c.b{right:-6px;top:-6px;border-left:0;border-bottom:0}.fig .c.c{left:-6px;bottom:-6px;border-right:0;border-top:0}.fig .c.d{right:-6px;bottom:-6px;border-left:0;border-top:0}
.sheet{padding:clamp(70px,10vw,130px) 0 20px;position:relative}.sh{display:flex;justify-content:space-between;gap:16px;align-items:baseline;border-bottom:1.5px solid var(--tx);padding-bottom:10px;margin-bottom:34px;flex-wrap:wrap}.sh h2{font:700 clamp(36px,5.6vw,80px)/.9 'Barlow Condensed';text-transform:uppercase;letter-spacing:.01em}.sh span{color:var(--y)}
.mets{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:1.5px solid var(--tx)}.mets div{padding:24px 22px;border-right:1px solid var(--ln);position:relative}.mets div:last-child{border:0}.mets div::before{content:attr(data-r);position:absolute;top:8px;right:10px;font:500 10px 'Azeret Mono';color:var(--mut)}.mets b{display:block;font:300 clamp(54px,7vw,104px)/.95 'Barlow Condensed';color:#fff}.mets span{font:500 11px 'Azeret Mono';letter-spacing:.12em;text-transform:uppercase;color:var(--c)}
.rev{border-top:1.5px solid var(--tx)}details.r{border-bottom:1px solid var(--ln)}details.r summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:70px 170px 1fr 160px 30px;gap:18px;align-items:center;padding:20px 0;transition:background .3s}details.r summary::-webkit-details-marker{display:none}details.r summary:hover{background:rgba(255,255,255,.05)}
.r .rv0{font:500 12px 'Azeret Mono';color:var(--y)}.r .dt{font:500 12px 'Azeret Mono';color:var(--mut);letter-spacing:.04em}.r h3{font:600 clamp(24px,2.8vw,40px)/1 'Barlow Condensed';text-transform:uppercase;letter-spacing:.01em}.r h3 small{display:block;font:400 15px 'Barlow';text-transform:none;letter-spacing:0;color:var(--mut);margin-top:4px}.r .im{font:500 22px 'Barlow Condensed';color:var(--c);text-align:right;text-transform:uppercase;letter-spacing:.04em}.r .pm{font:300 28px/1 'Barlow Condensed';transition:transform .35s;color:var(--y)}details[open] .pm{transform:rotate(45deg)}
.r .bd{display:grid;grid-template-columns:240px 1fr 1fr;gap:18px 36px;padding:6px 0 30px 0}.r .bd ul li{padding:6px 0 6px 20px;position:relative;font-size:16px;color:#d7e4ff}.r .bd ul li::before{content:"▸";position:absolute;left:0;color:var(--y);font-size:12px;top:.55em}.r .bd .tg{display:flex;flex-wrap:wrap;gap:6px;align-content:start}.r .bd .tg span{border:1px solid var(--tx);padding:3px 9px;font:500 11px 'Azeret Mono';letter-spacing:.04em}.r .bd .nt{font:500 11px/1.8 'Azeret Mono';color:var(--mut);text-transform:uppercase;letter-spacing:.06em}
.pj{display:grid;grid-template-columns:1fr 1fr;gap:26px}.pj a{display:block;border:1.5px solid var(--tx);padding:22px 22px 26px;text-decoration:none;position:relative;background:rgba(8,40,110,.35);transition:.35s}.pj a::before{content:attr(data-d);position:absolute;top:-1px;left:-1px;background:var(--tx);color:#0a2a6b;font:700 11px 'Azeret Mono';padding:3px 9px;letter-spacing:.08em}.pj a:hover{background:rgba(255,216,74,.1);border-color:var(--y);transform:translate(-4px,-4px);box-shadow:4px 4px 0 var(--y)}
.pj .bl{display:flex;align-items:center;gap:16px;margin:20px 0 12px}.pj .bl .o{flex:0 0 auto;min-width:96px;height:96px;border:1.5px solid var(--y);border-radius:50%;display:grid;place-items:center;font:600 34px 'Barlow Condensed';color:var(--y);padding:0 6px;position:relative}.pj .bl .o::after{content:"";position:absolute;left:100%;top:50%;width:60px;height:1px;background:var(--y);margin-left:6px}.pj .bl .o::before{content:"";position:absolute;inset:-6px;border:1px dashed rgba(255,216,74,.5);border-radius:50%;animation:rot 18s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}
.pj .bl .cp{margin-left:56px;font:500 11px/1.6 'Azeret Mono';text-transform:uppercase;letter-spacing:.08em;color:var(--c)}.pj h3{font:700 clamp(24px,2.6vw,36px)/1 'Barlow Condensed';text-transform:uppercase}.pj p{color:#d0def8;font-size:15.5px;margin-top:8px}.pj .ty{font:500 11px 'Azeret Mono';color:var(--mut);letter-spacing:.1em;margin-top:12px;text-transform:uppercase}
.dg{position:relative;border:1.5px solid var(--tx);background:rgba(8,40,110,.35);padding:14px;overflow-x:auto}.dg svg{min-width:860px;width:100%;height:auto;display:block}.dg .nd rect{fill:rgba(14,59,143,.95);stroke:var(--tx);stroke-width:1.5}.dg .nd.ai rect{stroke:var(--y)}.dg .nd .tt{font:600 22px 'Barlow Condensed';fill:#fff;letter-spacing:.1em;text-transform:uppercase}.dg .nd.ai .tt{fill:var(--y)}.dg .nd text.s{font:400 13px 'Azeret Mono';fill:var(--mut)}
.dg path.cn{fill:none;stroke:var(--c);stroke-width:1.5;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.2s cubic-bezier(.4,0,.2,1)}.dg path.cn.dsh{stroke:var(--y);stroke-dasharray:.02 .015}.dg.in path.cn{stroke-dashoffset:0}.dg.in path.cn.dsh{stroke-dashoffset:0}.dg path.cn:nth-of-type(2){transition-delay:.3s}.dg path.cn:nth-of-type(3){transition-delay:.6s}.dg path.cn:nth-of-type(4){transition-delay:.9s}.dg path.cn:nth-of-type(5){transition-delay:1.2s}
.dg .cap{display:flex;justify-content:space-between;gap:10px;margin-top:10px;color:var(--mut)}
.ab{display:grid;grid-template-columns:1.2fr .8fr;gap:40px}.ab p{font-size:clamp(17px,1.5vw,20px);color:#d7e4ff;max-width:58ch}.ab p+p{margin-top:16px;color:var(--mut)}.nts{border:1.5px solid var(--tx);padding:18px 20px}.nts h4{color:var(--y);margin-bottom:10px}.nts li{display:flex;gap:12px;padding:8px 0;border-top:1px dashed var(--ln);font-size:15px}.nts li b{font:500 11px 'Azeret Mono';color:var(--c);min-width:2ch}
.ct{text-align:center;padding:clamp(80px,12vw,170px) 0 110px}.ct h2{font:300 clamp(46px,9vw,150px)/.88 'Barlow Condensed';text-transform:uppercase}.ct h2 b{font-weight:700;color:var(--y)}.ct a.m{display:inline-block;margin-top:30px;font:500 clamp(15px,2.2vw,26px) 'Azeret Mono';text-decoration:none;border:1.5px solid var(--y);padding:14px 22px;color:var(--y);transition:.3s;word-break:break-all}.ct a.m:hover{background:var(--y);color:#0a2a6b}.ct .btns{justify-content:center}
.js .rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.9,.2,1) calc(var(--i)*70ms),transform .8s cubic-bezier(.2,.9,.2,1) calc(var(--i)*70ms)}.js .rv.in{opacity:1;transform:none}
@media(max-width:900px){.hero{grid-template-columns:1fr;padding-top:110px}.fig{max-width:340px}.vd{display:none}.mets{grid-template-columns:1fr 1fr}.mets div:nth-child(2){border-right:0}.mets div:nth-child(-n+2){border-bottom:1px solid var(--ln)}.pj,.ab{grid-template-columns:1fr}details.r summary{grid-template-columns:44px 1fr 24px}.r .dt,.r .im{display:none}.r .bd{grid-template-columns:1fr}.tb{display:none}nav.t div{display:none}.xh{display:none}}
@media(hover:none){.xh{display:none}}
`

const js = String.raw`
U.reveal('.rv', 0.12)
var xh = U.$('.xh'), rd = U.$('.xh b')
addEventListener('pointermove', function (e) { xh.style.setProperty('--x', e.clientX + 'px'); xh.style.setProperty('--y', e.clientY + 'px'); rd.textContent = 'X ' + String(Math.round(e.clientX)).padStart(4, '0') + '  Y ' + String(Math.round(e.clientY + scrollY)).padStart(4, '0') }, { passive: true })
U.io(U.$$('.dg'), function (e) { e.classList.add('in') }, { threshold: .3 })
var sheets = U.$$('.sheet,.hero'), sn = U.$('.tb .sn')
function spy() { var y = scrollY + innerHeight * .4, cur = 0; sheets.forEach(function (s, i) { if (s.offsetTop <= y) cur = i }); sn.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(sheets.length).padStart(2, '0') }
addEventListener('scroll', spy, { passive: true }); spy()
`

const nodes = [
  { id: 'AI & AGENTIC', k: 'AI & Agentic', x: 20, y: 24, w: 250, cls: 'ai' },
  { id: 'CLIENT', k: 'Frontend', x: 20, y: 214, w: 250 },
  { id: 'API', k: 'Backend', x: 375, y: 214, w: 250 },
  { id: 'DATA', k: 'Database', x: 730, y: 214, w: 210 },
  { id: 'PAYMENTS', k: 'Payments', x: 375, y: 24, w: 250 },
  { id: 'CLOUD', k: 'Cloud & DevOps', x: 375, y: 372, w: 250 },
  { id: 'QUALITY', k: 'Testing', x: 20, y: 372, w: 250 },
]

export default {
  id: 'blueprint',
  name: 'Blueprint',
  vibe: 'Engineering drawing · crosshair cursor · self-drawing stack diagram',
  html() {
    const svgNode = (n) => {
      const items = D.skills[n.k]
      const lines = []
      let cur = ''
      items.forEach((s) => { if ((cur + s).length > 26) { lines.push(cur.trim()); cur = '' } cur += s + ' · ' })
      if (cur) lines.push(cur.trim().replace(/ ·$/, ''))
      const h = 52 + lines.length * 20
      return `<g class="nd${n.cls ? ' ' + n.cls : ''}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${h}"/><text class="tt" x="${n.x + 16}" y="${n.y + 30}">${esc(n.id)}</text>${lines.map((l, i) => `<text class="s" x="${n.x + 16}" y="${n.y + 54 + i * 20}">${esc(l.replace(/ ·$/, ''))}</text>`).join('')}</g>`
    }
    const letters = (s, off) => [...s].map((c, i) => `<span class="ch" style="--k:${i + off}">${esc(c)}</span>`).join('')
    const body = `
<div class="frame" aria-hidden="true"></div><div class="xh" aria-hidden="true"><i></i><i></i><b>X 0000  Y 0000</b></div>
<div class="tb" aria-hidden="true"><div class="w">${esc(D.name)}</div><div class="l">Drawing</div><div class="v">UG-2026-01</div><div class="l">Sheet</div><div class="v sn">01 / 06</div><div class="l">Scale</div><div class="v">1:1</div><div class="l">Status</div><div class="v">Issued for review</div></div>
<div class="w"><section class="hero" id="top"><nav class="t mono" aria-label="Primary"><a href="#top">UG-01</a><div><a href="#metrics">Data</a><a href="#exp">Revisions</a><a href="#work">Details</a><a href="#stack">Stack</a><a href="#about">Notes</a><a href="#contact">Contact</a></div></nav>
<div><div class="nmw"><div class="dim"><i></i><span>${esc(D.title)}</span><i></i></div><h1 aria-label="${esc(D.name)}"><b>${letters(D.first, 0)}</b><span>${letters(D.last, 6)}</span></h1><div class="vd" aria-hidden="true"><span>${esc(D.city)} · 21.17°N</span></div></div><p class="d"><b>${esc(D.title)}.</b> ${esc(D.tagline)}</p><div class="btns"><a class="btn f" href="mailto:${esc(D.email)}">Contact ↗</a><a class="btn" href="${esc(D.resume)}">Résumé ↓</a><a class="btn" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
<figure class="fig"><i class="c a"></i><i class="c b"></i><i class="c c"></i><i class="c d"></i><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"><figcaption class="mono"><span>Fig. 0 — Author</span><span>${esc(D.city)}</span></figcaption></figure></section>

<section class="sheet" id="metrics"><div class="sh rv"><h2>Key dimensions</h2><span class="mono">Sheet 02 · Tolerances: none</span></div><div class="mets rv">${each(D.metrics, (m, i) => `<div data-r="D${i + 1}"><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div></section>

<section class="sheet" id="exp"><div class="sh rv"><h2>Revision history</h2><span class="mono">Sheet 03 · Rev. D → A</span></div><div class="rev rv">${each(D.experience, (e, i) => `<details class="r"${i === 0 ? ' open' : ''}><summary><span class="rv0">REV ${'DCBA'[i]}</span><span class="dt">${esc(e.dates)}</span><h3>${esc(e.role)}<small>${esc(e.company)}${e.sub ? ' — ' + esc(e.sub) : ''}</small></h3><span class="im">${esc(e.impact[0])} ${esc(e.impact[1])}</span><span class="pm">+</span></summary><div class="bd"><div class="nt">Tech used<div class="tg" style="margin-top:8px;text-transform:none">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div><ul>${each(e.bullets.slice(0, Math.ceil(e.bullets.length / 2)), (b) => `<li>${esc(b)}</li>`)}</ul><ul>${each(e.bullets.slice(Math.ceil(e.bullets.length / 2)), (b) => `<li>${esc(b)}</li>`)}</ul></div></details>`)}</div></section>

<section class="sheet" id="work"><div class="sh rv"><h2>Detail views</h2><span class="mono">Sheet 04 · 4 products</span></div><div class="pj">${each(D.projects, (p, i) => `<a class="rv" href="#work" data-d="DETAIL ${'ABCD'[i]}"><div class="bl"><div class="o">${esc(p.fig)}</div><div class="cp">${esc(p.cap)}</div></div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="ty">${esc(p.type)} · ${esc(p.role)} · ${esc(p.tech.slice(0, 4).join(' / '))}</div></a>`)}</div></section>

<section class="sheet" id="stack"><div class="sh rv"><h2>System diagram</h2><span class="mono">Sheet 05 · Fig. 1 — Skills grouped by layer</span></div><div class="dg rv"><svg viewBox="0 0 960 520" role="img" aria-label="Stack diagram: AI and agentic tools drive the client and API layers, which connect to data, payments and cloud.">
<path class="cn dsh" pathLength="1" d="M270 70 H320 V240 H375"/><path class="cn dsh" pathLength="1" d="M145 130 V214"/><path class="cn" pathLength="1" d="M270 250 H375"/><path class="cn" pathLength="1" d="M625 250 H730"/><path class="cn" pathLength="1" d="M500 214 V150"/><path class="cn" pathLength="1" d="M500 330 V372"/><path class="cn" pathLength="1" d="M270 402 H375"/>
${nodes.map(svgNode).join('')}</svg><div class="cap mono"><span>— solid: runtime dependency</span><span>- - dashed: agent-assisted workflow</span></div></div></section>

<section class="sheet" id="about"><div class="sh rv"><h2>General notes</h2><span class="mono">Sheet 06</span></div><div class="ab"><div class="rv">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div><div class="nts rv"><h4 class="mono">Notes</h4><ul>${each(D.strengths, (s, i) => `<li><b>${i + 1}.</b><span><strong>${esc(s[0])}</strong> — ${esc(s[1])}</span></li>`)}<li><b>5.</b><span>${esc(D.education)}</span></li></ul></div></div></section>

<section class="ct" id="contact"><h2 class="rv">Let's build<br><b>something extraordinary.</b></h2><a class="m rv" href="mailto:${esc(D.email)}">${esc(D.email)}</a><div class="btns rv"><a class="btn" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a><a class="btn" href="${esc(D.resume)}">Résumé ↓</a></div></section></div>`
    return page({
      title: `${D.name} — Blueprint`,
      fonts: fontsLink(['Barlow+Condensed:wght@300;500;600;700', 'Barlow:wght@400;500;600', 'Azeret+Mono:wght@400;500;700']),
      css, body, js, themeColor: '#0e3b8f',
    })
  },
}
