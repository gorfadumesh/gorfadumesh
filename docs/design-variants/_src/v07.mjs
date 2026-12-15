import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#070b22;--bg2:#0c1233;--cream:#f4efe6;--or:#ff5a1f;--mut:#8b94c4;--line:rgba(244,239,230,.14)}
body{background:var(--bg);color:var(--cream);font:400 17px/1.6 'Manrope',system-ui,sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
.cd{font-family:'Big Shoulders Display','Arial Narrow',sans-serif;text-transform:uppercase}
header{position:fixed;top:0;left:0;right:0;z-index:70;display:flex;justify-content:space-between;align-items:center;padding:18px clamp(18px,3vw,40px);mix-blend-mode:difference;color:#fff;font:700 13px 'Manrope';letter-spacing:.12em;text-transform:uppercase}
header nav{display:flex;gap:26px}header a{text-decoration:none}header a:hover{text-decoration:underline;text-underline-offset:5px}
.hero{position:relative;min-height:100svh;display:grid;grid-template-columns:1fr minmax(260px,32vw);align-items:end;gap:20px;padding:110px clamp(18px,3vw,40px) 30px;overflow:hidden;background:radial-gradient(80% 70% at 85% 30%,rgba(255,90,31,.28),transparent 60%),var(--bg)}
.hero h1{font:900 clamp(78px,17.5vw,300px)/.8 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.02em}.hero h1 .ln{display:block;overflow:hidden;padding-top:.04em}.hero h1 .ln>span{display:inline-block;transform:translateY(110%);animation:up 1.2s cubic-bezier(.2,.9,.2,1) forwards}.hero h1 .ln:nth-child(2)>span{animation-delay:.14s}
.hero h1 .o{-webkit-text-stroke:2px var(--cream);color:transparent}.hero h1 .ln:nth-child(2) .o{transition:color .5s,-webkit-text-stroke-color .5s}.hero h1:hover .o{color:var(--or);-webkit-text-stroke-color:var(--or)}
@keyframes up{to{transform:none}}
.hero .sub{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:30px;align-items:flex-end;justify-content:space-between}.hero .sub p{max-width:42ch;font-size:clamp(16px,1.5vw,19px);color:#c8cde6}.hero .sub p b{color:var(--or)}
.cta{display:flex;gap:10px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;gap:10px;padding:13px 22px;border:1.5px solid var(--cream);border-radius:999px;text-decoration:none;font:700 14px 'Manrope';letter-spacing:.04em;transition:.3s}.btn:hover{background:var(--cream);color:var(--bg)}.btn.f{background:var(--or);border-color:var(--or);color:#fff}.btn.f:hover{background:var(--cream);border-color:var(--cream);color:var(--bg)}
.pt{position:relative;align-self:stretch;min-height:320px;border-radius:200px 200px 0 0;overflow:hidden;background:var(--or)}.pt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 12%;filter:grayscale(1) contrast(1.15);mix-blend-mode:multiply;transform:scale(1.08);animation:zm 3s cubic-bezier(.2,.9,.2,1) forwards}@keyframes zm{from{transform:scale(1.3)}}
.pt::after{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--cream);transform:translate(10px,10px);pointer-events:none;opacity:.0}
.pt .tag{position:absolute;left:14px;bottom:14px;right:14px;z-index:2;padding:10px 14px;border-radius:14px;background:rgba(7,11,34,.82);backdrop-filter:blur(8px);font:700 12px 'Manrope';letter-spacing:.1em;text-transform:uppercase;display:flex;justify-content:space-between;gap:10px}
.scr{position:absolute;left:clamp(18px,3vw,40px);bottom:30px;font:700 12px 'Manrope';letter-spacing:.2em;text-transform:uppercase;color:var(--mut);display:none}
.band{display:grid;grid-template-columns:repeat(4,1fr);border-block:1px solid var(--line);background:var(--bg2)}.band div{padding:30px clamp(18px,3vw,40px);border-right:1px solid var(--line)}.band div:last-child{border:0}.band b{display:block;font:900 clamp(56px,8vw,128px)/.9 'Big Shoulders Display';color:var(--cream);letter-spacing:-.01em}.band b em{font-style:normal;color:var(--or)}.band span{font:700 12px 'Manrope';letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.lab{padding:clamp(70px,10vw,140px) clamp(18px,3vw,40px) 30px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}.lab h2{font:900 clamp(56px,10vw,170px)/.84 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.01em}.lab h2 span{color:var(--or)}.lab p{font:700 13px 'Manrope';letter-spacing:.16em;text-transform:uppercase;color:var(--mut);max-width:26ch;text-align:right}
.reel{position:relative}.pin{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;flex-direction:column}
.track{display:flex;gap:clamp(18px,2vw,34px);padding:90px clamp(18px,3vw,40px) 70px;height:100%;align-items:stretch;will-change:transform}
.pn{flex:0 0 min(84vw,980px);position:relative;display:grid;grid-template-columns:auto 1fr;gap:6px 30px;padding:clamp(22px,2.6vw,40px);border:1px solid var(--line);border-radius:28px;background:linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.01));overflow:hidden;transition:border-color .5s,background .5s}.pn.act{border-color:rgba(255,90,31,.7);background:linear-gradient(160deg,rgba(255,90,31,.14),rgba(255,255,255,.01))}
.pn .big{grid-row:1/3;font:900 clamp(120px,19vw,300px)/.78 'Big Shoulders Display';-webkit-text-stroke:2px rgba(244,239,230,.35);color:transparent;letter-spacing:-.03em;transition:.5s}.pn.act .big{-webkit-text-stroke-color:var(--or)}
.pn .hd{align-self:end}.pn .dt{font:700 12px 'Manrope';letter-spacing:.16em;text-transform:uppercase;color:var(--or)}.pn h3{font:900 clamp(34px,4.4vw,68px)/.9 'Big Shoulders Display';text-transform:uppercase;margin:8px 0}.pn .co{font:600 15px 'Manrope';color:#c8cde6}
.pn .bd{grid-column:1/-1;display:grid;grid-template-columns:1.25fr .75fr;gap:30px;align-self:end;margin-top:14px}.pn ul li{padding:7px 0 7px 22px;position:relative;font-size:15.5px;color:#d7daee}.pn ul li::before{content:"";position:absolute;left:0;top:1.2em;width:11px;height:2px;background:var(--or)}
.pn .im{font:900 clamp(46px,6vw,92px)/.9 'Big Shoulders Display';color:var(--or)}.pn .im small{display:block;font:700 12px 'Manrope';letter-spacing:.14em;text-transform:uppercase;color:var(--mut);margin-top:6px}.pn .tgs{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}.pn .tgs span{padding:5px 11px;border-radius:999px;border:1px solid var(--line);font:600 12px 'Manrope'}
.pn.pj{flex-basis:min(70vw,640px);grid-template-columns:1fr;align-content:space-between}.pn.pj .big{grid-row:auto;font-size:clamp(96px,13vw,200px)}.pn.pj .fg{font:900 clamp(60px,8vw,120px)/.85 'Big Shoulders Display';text-transform:uppercase;color:var(--or)}.pn.pj .fg small{display:block;font:700 12px 'Manrope';letter-spacing:.14em;color:var(--mut);margin-top:6px}.pn.pj h3{font-size:clamp(28px,3.2vw,46px)}.pn.pj p{color:#c8cde6;font-size:15.5px;max-width:44ch}
.bar{position:absolute;left:clamp(18px,3vw,40px);right:clamp(18px,3vw,40px);bottom:26px;display:flex;align-items:center;gap:16px;font:700 12px 'Manrope';letter-spacing:.14em;color:var(--mut)}.bar i{flex:1;height:2px;background:var(--line);position:relative}.bar i::after{content:"";position:absolute;left:0;top:0;height:100%;width:calc(var(--p,0)*100%);background:var(--or);box-shadow:0 0 10px var(--or)}.bar b{color:var(--cream);min-width:5ch;text-align:right}
.stack{padding:clamp(60px,8vw,110px) clamp(18px,3vw,40px)}.wall{display:flex;flex-wrap:wrap;gap:0 .35em;font:900 clamp(34px,6.2vw,104px)/1.02 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.005em}.wall span{transition:color .25s,transform .35s cubic-bezier(.3,1.6,.5,1);cursor:default;color:var(--cream)}.wall span:nth-child(3n){-webkit-text-stroke:1.5px var(--cream);color:transparent}.wall span:hover{color:var(--or);-webkit-text-stroke-color:var(--or);transform:translateY(-.08em) rotate(-2deg)}
.grp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:26px;margin-top:50px;border-top:1px solid var(--line);padding-top:26px}.grp h4{font:700 12px 'Manrope';letter-spacing:.16em;text-transform:uppercase;color:var(--or);margin-bottom:10px}.grp li{font-size:15.5px;padding:2px 0;color:#d7daee}
.ab{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,80px);padding:clamp(60px,9vw,130px) clamp(18px,3vw,40px);border-top:1px solid var(--line);background:var(--bg2)}.ab h2{font:900 clamp(46px,7.4vw,120px)/.88 'Big Shoulders Display';text-transform:uppercase}.ab h2 span{color:var(--or)}.ab p{font-size:clamp(17px,1.5vw,20px);color:#cdd1ea;max-width:54ch}.ab p+p{margin-top:16px;color:var(--mut)}
.end{padding:clamp(80px,12vw,180px) clamp(18px,3vw,40px) 40px;text-align:center;background:var(--or);color:var(--bg)}.end h2{font:900 clamp(60px,13vw,230px)/.82 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.01em}.end a.m{display:inline-block;margin-top:34px;font:800 clamp(18px,3vw,38px) 'Manrope';letter-spacing:-.02em;text-decoration:none;border-bottom:4px solid var(--bg);padding-bottom:4px;word-break:break-all}.end a.m:hover{letter-spacing:.01em}.end .cta{justify-content:center;margin-top:34px}.end .btn{border-color:var(--bg);color:var(--bg)}.end .btn:hover{background:var(--bg);color:var(--or)}.end .ft{margin-top:70px;font:700 12px 'Manrope';letter-spacing:.14em;text-transform:uppercase;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
.js .rv{opacity:0;transform:translateY(40px);transition:opacity .9s cubic-bezier(.2,.9,.2,1) calc(var(--i)*80ms),transform .9s cubic-bezier(.2,.9,.2,1) calc(var(--i)*80ms)}.js .rv.in{opacity:1;transform:none}
@media(max-width:860px){.hero{grid-template-columns:1fr;padding-top:96px}.pt{min-height:360px;border-radius:160px 160px 0 0;max-width:340px}.band{grid-template-columns:1fr 1fr}.band div:nth-child(2){border-right:0}.band div:nth-child(-n+2){border-bottom:1px solid var(--line)}.ab{grid-template-columns:1fr}.lab p{text-align:left}header nav{display:none}
.reel{height:auto!important}.pin{position:static;height:auto;overflow:visible}.track{flex-direction:column;padding:10px 18px 30px;transform:none!important}.pn,.pn.pj{flex-basis:auto}.pn{grid-template-columns:1fr}.pn .big{grid-row:auto;font-size:110px}.pn .bd{grid-template-columns:1fr}.bar{display:none}}
`

const js = String.raw`
U.reveal('.rv', 0.12)
var reels = U.$$('.reel'), mq = matchMedia('(max-width:860px)')
function setup() {
  reels.forEach(function (r) {
    var tr = U.$('.track', r)
    if (mq.matches) { r.style.height = ''; r._max = 0; tr.style.transform = ''; return }
    r._max = Math.max(0, tr.scrollWidth - innerWidth)
    r.style.height = (innerHeight + r._max) + 'px'
  })
  update()
}
function update() {
  reels.forEach(function (r) {
    if (!r._max) return
    var tr = U.$('.track', r), pn = U.$$('.pn', r), tot = r.offsetHeight - innerHeight
    var p = Math.max(0, Math.min(1, -r.getBoundingClientRect().top / tot))
    tr.style.transform = 'translate3d(' + (-p * r._max) + 'px,0,0)'
    var idx = Math.min(pn.length - 1, Math.round(p * (pn.length - 1)))
    pn.forEach(function (x, i) { x.classList.toggle('act', i === idx) })
    var bar = U.$('.bar', r); bar.firstElementChild.textContent = String(idx + 1).padStart(2, '0'); bar.children[1].style.setProperty('--p', p); bar.lastElementChild.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(pn.length).padStart(2, '0')
  })
}
addEventListener('resize', setup); addEventListener('scroll', update, { passive: true }); addEventListener('load', setup); setup()
`

export default {
  id: 'horizontal-reel',
  name: 'Horizontal Reel',
  vibe: 'Pinned sideways scroll · condensed giant type · navy + orange',
  html() {
    const sk = Object.values(D.skills).flat()
    const total = D.experience.length
    const body = `
<header><a href="#top">UG ®</a><nav><a href="#exp">Experience</a><a href="#work">Work</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav><span>${esc(D.city)} — IN</span></header>
<section class="hero" id="top"><div><h1 aria-label="${esc(D.name)}"><span class="ln"><span>${esc(D.first)}</span></span><span class="ln"><span class="o">${esc(D.last)}</span></span></h1>
<div class="sub"><p><b>${esc(D.title)}.</b> ${esc(D.tagline)}</p><div class="cta"><a class="btn f" href="mailto:${esc(D.email)}">Say hello ↗</a><a class="btn" href="${esc(D.resume)}">Résumé ↓</a></div></div></div>
<div class="pt"><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"><div class="tag"><span>${esc(D.title)}</span><span>${esc(D.city)}</span></div></div></section>
<div class="band">${each(D.metrics, (m) => `<div class="rv"><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div>

<div class="lab" id="exp"><h2 class="rv">Experience<span>.</span></h2><p>Scroll sideways through ${total} roles, 2020 — now</p></div>
<div class="reel"><div class="pin"><div class="track">${each(D.experience, (e, i) => `<article class="pn${i === 0 ? ' act' : ''}"><div class="big">${pad(i + 1)}</div><div class="hd"><div class="dt">${esc(e.dates)}</div><h3>${esc(e.role)}</h3><div class="co">${esc(e.company)}${e.sub ? ' — ' + esc(e.sub) : ''}</div></div><div class="bd"><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div><div class="im">${esc(e.impact[0])}<small>${esc(e.impact[1])}</small></div><div class="tgs">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div></div></article>`)}</div><div class="bar"><b>01</b><i></i><b>01 / ${pad(total)}</b></div></div></div>

<div class="lab" id="work"><h2 class="rv">Selected work<span>.</span></h2><p>Four products, shipped</p></div>
<div class="reel"><div class="pin"><div class="track">${each(D.projects, (p, i) => `<article class="pn pj${i === 0 ? ' act' : ''}"><div class="big">${pad(i + 1)}</div><div><div class="dt" style="font:700 12px Manrope;letter-spacing:.16em;color:var(--or);text-transform:uppercase">${esc(p.type)} · ${esc(p.role)}</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="tgs">${each(p.tech.slice(0, 5), (t) => `<span>${esc(t)}</span>`)}</div></div><div class="fg">${esc(p.fig)}<small>${esc(p.cap)}</small></div></article>`)}</div><div class="bar"><b>01</b><i></i><b>01 / ${pad(D.projects.length)}</b></div></div></div>

<section class="stack" id="stack"><div class="wall rv">${each(sk, (s) => `<span>${esc(s)}</span>`)}</div><div class="grp">${each(Object.entries(D.skills), ([k, v]) => `<div class="rv"><h4>${esc(k)}</h4><ul>${each(v, (s) => `<li>${esc(s)}</li>`)}</ul></div>`)}</div></section>

<section class="ab" id="about"><h2 class="rv">Commerce brain.<br><span>Engineer's hands.</span></h2><div class="rv">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div></section>

<section class="end" id="contact"><h2 class="rv">Let's build<br>something big.</h2><a class="m rv" href="mailto:${esc(D.email)}">${esc(D.email)}</a><div class="cta rv"><a class="btn" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a><a class="btn" href="${esc(D.resume)}">Résumé ↓</a></div><div class="ft"><span>© 2026 ${esc(D.name)}</span><span>${esc(D.location)}</span></div></section>`
    return page({
      title: `${D.name} — Horizontal Reel`,
      fonts: fontsLink(['Big+Shoulders+Display:wght@700;800;900', 'Manrope:wght@400;500;600;700;800']),
      css, body, js, themeColor: '#070b22',
    })
  },
}
