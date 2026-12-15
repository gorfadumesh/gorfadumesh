import { D, each, esc, pad, allSkills, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#eeede8;--ink:#0d0d0d;--red:#ff3b1f;--line:rgba(13,13,13,.16)}
body{background:var(--bg);color:var(--ink);font:400 16px/1.5 'Archivo',Helvetica,Arial,sans-serif;overflow-x:hidden}
.gl{position:fixed;inset:0 28px;pointer-events:none;z-index:0;background:linear-gradient(to right,var(--line) 1px,transparent 1px) 0 0/calc(100%/6) 100%;border-right:1px solid var(--line)}
header{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:18px 28px;color:#fff;mix-blend-mode:difference;font:600 13px 'Archivo';letter-spacing:.06em;text-transform:uppercase}
header nav{display:flex;gap:28px}header a{text-decoration:none}header a:hover{text-decoration:underline;text-underline-offset:4px}
.wrap{position:relative;z-index:1;padding:0 28px}
.hero{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding-top:110px;padding-bottom:28px}
.mega{font:900 min(25.5vw,380px)/.78 'Archivo';font-stretch:68%;letter-spacing:-.045em;text-transform:uppercase;margin-left:-.04em}
.mega .ln{display:block;overflow:hidden;padding-top:.05em}.mega .ln>span{display:inline-block;transform:translateY(105%);animation:rise 1.1s cubic-bezier(.2,.9,.2,1) forwards}
.mega .ln:nth-child(2)>span{animation-delay:.12s;color:var(--red)}.mega sup{font-size:.14em;vertical-align:top;letter-spacing:0;color:var(--ink);margin-left:.1em}
@keyframes rise{to{transform:none}}
.meta{display:grid;grid-template-columns:repeat(6,1fr);gap:0 0;margin-top:34px;border-top:2px solid var(--ink);padding-top:14px}
.meta div{padding-right:20px;font-size:14px}.meta small{display:block;font:600 11px 'Archivo';letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-bottom:4px}
.meta .w2{grid-column:span 2}.meta .big{font:500 clamp(20px,2.3vw,32px)/1.12 'Archivo';letter-spacing:-.02em}
.meta .big em{font-style:normal;background:linear-gradient(var(--red),var(--red)) 0 90%/100% .22em no-repeat}
.mq{background:var(--red);color:var(--ink);overflow:hidden;border-block:2px solid var(--ink);position:relative;z-index:1;white-space:nowrap}
.mq div{display:inline-flex;animation:mq 38s linear infinite;padding:10px 0}.mq span{font:800 clamp(28px,5vw,64px)/1 'Archivo';font-stretch:75%;text-transform:uppercase;padding:0 .5em;letter-spacing:-.02em}.mq span::after{content:"✱";margin-left:1em;font-size:.6em;vertical-align:.18em}
@keyframes mq{to{transform:translateX(-50%)}}
section{padding:clamp(70px,10vw,150px) 0 0}
.sh{display:flex;justify-content:space-between;align-items:baseline;border-top:2px solid var(--ink);padding-top:12px;margin-bottom:clamp(28px,4vw,60px)}
.sh h2{font:800 clamp(34px,5.6vw,84px)/.95 'Archivo';font-stretch:75%;letter-spacing:-.03em;text-transform:uppercase}.sh span{font:600 13px 'Archivo';letter-spacing:.08em}
.mets{display:grid;grid-template-columns:repeat(4,1fr)}.met{border-left:1px solid var(--ink);padding:0 18px 26px}.met b{display:block;font:900 clamp(54px,11vw,176px)/.9 'Archivo';font-stretch:70%;letter-spacing:-.05em}.met span{font:600 12px 'Archivo';letter-spacing:.1em;text-transform:uppercase}
.rows{border-top:2px solid var(--ink)}
details.row{border-bottom:1px solid var(--ink);position:relative;overflow:hidden}
details.row::before{content:"";position:absolute;inset:0;background:var(--ink);transform:translateX(-101%);transition:transform .5s cubic-bezier(.2,.9,.2,1);z-index:0}
details.row:hover::before,details.row[open]::before{transform:none}
details.row>*{position:relative;z-index:1;transition:color .3s}details.row:hover>*,details.row[open]>*{color:var(--bg)}
summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:64px 1.5fr 1fr 170px 40px;gap:16px;align-items:center;padding:22px 0}summary::-webkit-details-marker{display:none}
summary .n{font:600 13px 'Archivo'}summary .t{font:700 clamp(22px,3vw,44px)/1 'Archivo';font-stretch:80%;letter-spacing:-.02em;text-transform:uppercase}summary .t small{display:block;font:500 14px 'Archivo';text-transform:none;letter-spacing:0;opacity:.7;margin-top:6px}
summary .d{font:500 13px 'Archivo'}summary .i{font:800 clamp(22px,2.6vw,36px) 'Archivo';font-stretch:75%;text-align:right;color:var(--red)}summary .p{font:300 34px/1 'Archivo';transition:transform .4s}details[open] summary .p{transform:rotate(45deg)}
.det{padding:4px 0 30px 80px;display:grid;grid-template-columns:1.4fr 1fr;gap:30px;max-width:1100px}.det li{padding:7px 0;border-top:1px solid rgba(255,255,255,.25);font-size:15px}.det .tg{display:flex;flex-wrap:wrap;gap:6px;align-content:start}.det .tg span{border:1px solid currentColor;padding:4px 9px;font:600 11px 'Archivo';letter-spacing:.06em;text-transform:uppercase}
.pj{display:grid;grid-template-columns:1fr 1fr;border-top:2px solid var(--ink);border-left:1px solid var(--ink)}
.pj a{display:block;text-decoration:none;border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:22px 22px 30px;min-height:340px;position:relative;transition:background .35s,color .35s;display:flex;flex-direction:column}
.pj a:hover{background:var(--red)}.pj .no{font:900 clamp(80px,12vw,180px)/.8 'Archivo';font-stretch:68%;-webkit-text-stroke:2px var(--ink);color:transparent;letter-spacing:-.04em;transition:.35s}.pj a:hover .no{color:var(--ink)}
.pj h3{font:800 clamp(24px,2.8vw,40px)/1 'Archivo';font-stretch:80%;text-transform:uppercase;letter-spacing:-.02em;margin-top:auto;padding-top:34px}.pj p{max-width:44ch;margin-top:10px;font-size:15px}.pj .ty{display:flex;justify-content:space-between;font:600 12px 'Archivo';letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}
.sk{display:grid;grid-template-columns:repeat(3,1fr);gap:0}.sk div{border-top:1px solid var(--ink);padding:14px 20px 28px 0}.sk h4{font:700 13px 'Archivo';letter-spacing:.1em;text-transform:uppercase;color:var(--red);margin-bottom:8px}.sk li{font:500 clamp(18px,1.9vw,26px)/1.35 'Archivo';letter-spacing:-.01em}
.foot{padding:clamp(80px,12vw,180px) 0 40px}.say{display:block;font:900 min(15.5vw,260px)/.84 'Archivo';font-stretch:68%;letter-spacing:-.045em;text-transform:uppercase;text-decoration:none;transition:color .3s}.say:hover{color:var(--red)}.say span{display:inline-block;transition:transform .5s cubic-bezier(.2,.9,.2,1)}.say:hover span{transform:translate(.04em,-.04em) rotate(8deg)}
.fl{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 28px;border-top:2px solid var(--ink);margin-top:40px;padding-top:14px;font:600 13px 'Archivo';letter-spacing:.06em;text-transform:uppercase}.fl a{text-decoration:none}.fl a:hover{color:var(--red)}
.cur{position:fixed;left:0;top:0;width:16px;height:16px;border-radius:50%;background:#fff;mix-blend-mode:difference;pointer-events:none;z-index:99;transform:translate(-50%,-50%);transition:width .25s,height .25s}.cur.big{width:64px;height:64px}
.js .rv{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.9,.2,1) calc(var(--i)*70ms),transform .9s cubic-bezier(.2,.9,.2,1) calc(var(--i)*70ms)}.js .rv.in{opacity:1;transform:none}
@media(max-width:860px){.meta{grid-template-columns:1fr 1fr;gap:18px 0}.meta .w2{grid-column:span 2}.mets{grid-template-columns:1fr 1fr}.pj{grid-template-columns:1fr}.sk{grid-template-columns:1fr 1fr}summary{grid-template-columns:36px 1fr 40px}summary .d,summary .i{display:none}.det{padding-left:0;grid-template-columns:1fr}header nav{display:none}.gl{background-size:calc(100%/3) 100%}}
@media(hover:none){.cur{display:none}}
`

const js = String.raw`
U.reveal('.rv')
var c = U.$('.cur')
if (c && !U.reduced) {
  addEventListener('pointermove', function (e) { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px' }, { passive: true })
  U.$$('a,summary').forEach(function (e) { e.addEventListener('pointerenter', function () { c.classList.add('big') }); e.addEventListener('pointerleave', function () { c.classList.remove('big') }) })
}
`

export default {
  id: 'swiss-grid',
  name: 'Swiss Grid',
  vibe: 'Typographic · brutal grid · red accent · giant type',
  html() {
    const sk = Object.entries(D.skills)
    const body = `
<div class="gl"></div><div class="cur"></div>
<header><a href="#top">UG®</a><nav><a href="#work">Work</a><a href="#exp">Experience</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav><span>${esc(D.city)} 21.17°N 72.83°E</span></header>
<div class="wrap hero" id="top"><h1 class="mega" aria-label="${esc(D.name)}"><span class="ln"><span>${esc(D.first)}</span></span><span class="ln"><span>${esc(D.last)}<sup>®</sup></span></span></h1>
<div class="meta"><div class="w2"><small>(01) Role</small><div class="big">${esc(D.title)} — builds products that <em>matter</em>.</div></div><div><small>(02) Based</small>${esc(D.location)}</div><div><small>(03) Since</small>2020 — 5+ years</div><div class="w2"><small>(04) Method</small>${esc(D.tagline)}</div></div></div>
<div class="mq" aria-hidden="true"><div>${each([...Object.values(D.skills).flat(), ...Object.values(D.skills).flat()], (s) => `<span>${esc(s)}</span>`)}</div></div>

<div class="wrap"><section><div class="sh rv"><h2>Numbers</h2><span>(A) 4 figures</span></div><div class="mets">${each(D.metrics, (m) => `<div class="met rv"><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div></section>

<section id="exp"><div class="sh rv"><h2>Experience</h2><span>(B) 4 roles</span></div><div class="rows rv">${each(D.experience, (e, i) => `<details class="row"${i === 0 ? ' open' : ''}><summary data-c><span class="n">${pad(i + 1)}</span><span class="t">${esc(e.role)}<small>${esc(e.company)}${e.sub ? ' — ' + esc(e.sub) : ''}</small></span><span class="d">${esc(e.dates)}</span><span class="i">${esc(e.impact[0])}</span><span class="p">+</span></summary><div class="det"><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div class="tg">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div></details>`)}</div></section>

<section id="work"><div class="sh rv"><h2>Selected work</h2><span>(C) 4 projects</span></div><div class="pj">${each(D.projects, (p, i) => `<a href="#work" class="rv" data-c><div class="ty"><span>${esc(p.type)}</span><span>${esc(p.role)}</span></div><div class="no">${pad(i + 1)}</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></a>`)}</div></section>

<section id="stack"><div class="sh rv"><h2>Stack</h2><span>(D) 7 groups</span></div><div class="sk">${each(sk, ([k, v]) => `<div class="rv"><h4>${esc(k)}</h4><ul>${each(v, (s) => `<li>${esc(s)}</li>`)}</ul></div>`)}</div></section>

<section class="foot" id="contact"><a class="say rv" href="mailto:${esc(D.email)}" data-c>Say hello <span>↗</span></a><div class="fl"><span>${esc(D.email)}</span><a href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a><a href="${esc(D.resume)}">Résumé ↓</a><span>© 2026 ${esc(D.name)}</span></div></section></div>`
    return page({ title: `${D.name} — Swiss Grid`, fonts: fontsLink(['Archivo:wdth,wght@62..125,100..900']), css, body, js, themeColor: '#eeede8' })
  },
}
