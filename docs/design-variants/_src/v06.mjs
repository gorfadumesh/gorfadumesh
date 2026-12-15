import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#0d0c0a;--bg2:#15130f;--ivory:#ece5d6;--mut:#8f887a;--gold:#c9a45c;--line:rgba(236,229,214,.14)}
body{background:var(--bg);color:var(--ivory);font:400 17px/1.7 'Hanken Grotesk',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.serif{font-family:'Cormorant Garamond',Georgia,serif}
.shell{display:grid;grid-template-columns:minmax(360px,41%) 1fr;min-height:100vh}
aside{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:34px 38px 30px;border-right:1px solid var(--line);overflow:hidden;background:var(--bg)}
.bgp{position:absolute;inset:0;z-index:0}.bgp img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) contrast(1.12) brightness(.55);mix-blend-mode:luminosity;opacity:.9;transform:scale(1.06);animation:kb 24s ease-in-out infinite alternate}@keyframes kb{to{transform:scale(1.14) translate(-1.5%,-1%)}}
.bgp::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,var(--bg) 8%,rgba(13,12,10,.35) 55%,rgba(13,12,10,.78)),linear-gradient(90deg,rgba(201,164,92,.16),transparent 70%)}
aside>*{position:relative;z-index:1}
.mono{font:500 11.5px 'DM Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
aside .top{display:flex;justify-content:space-between;align-items:center}
.nm{font:500 italic clamp(58px,7.6vw,118px)/.84 'Cormorant Garamond';letter-spacing:-.025em;margin-bottom:16px}.nm span{display:block}.nm span:last-child{margin-left:.42em;font-style:normal;font-weight:300}
aside p.rl{font:400 15px/1.5 'Hanken Grotesk';color:#cfc7b6;max-width:30ch}
.idx{margin:28px 0 0;display:grid;gap:2px}.idx a{display:flex;align-items:center;gap:14px;padding:7px 0;text-decoration:none;font:500 13px 'DM Mono';letter-spacing:.14em;text-transform:uppercase;color:var(--mut);transition:.35s}
.idx a i{display:block;width:22px;height:1px;background:currentColor;transition:width .45s cubic-bezier(.2,.9,.2,1)}.idx a:hover,.idx a.on{color:var(--ivory)}.idx a.on i,.idx a:hover i{width:62px;background:var(--gold)}
.sd{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;font:500 12px 'DM Mono';letter-spacing:.1em;color:var(--mut)}.sd a{color:var(--ivory);text-decoration:none;border-bottom:1px solid var(--gold)}.sd a:hover{color:var(--gold)}
.prog{position:absolute;right:0;top:0;bottom:0;width:2px;background:var(--line);z-index:2}.prog i{display:block;width:100%;height:calc(var(--p,0)*100%);background:var(--gold);box-shadow:0 0 12px var(--gold)}
main{padding:0 clamp(26px,6vw,96px)}
section{padding:clamp(90px,13vh,150px) 0 40px;border-bottom:1px solid var(--line)}section:last-of-type{border:0}
.no{font:500 12px 'DM Mono';letter-spacing:.2em;color:var(--gold);display:flex;align-items:center;gap:16px;margin-bottom:26px}.no::after{content:"";height:1px;flex:1;background:var(--line);transform-origin:left;transform:scaleX(0);transition:transform 1.4s .2s cubic-bezier(.2,.9,.2,1)}.no.in::after{transform:none}
h2{font:400 clamp(38px,5.4vw,78px)/1.0 'Cormorant Garamond';letter-spacing:-.02em;max-width:15ch;margin-bottom:34px}h2 em{color:var(--gold)}
.lede{font:300 clamp(26px,3vw,40px)/1.22 'Cormorant Garamond';color:var(--ivory);max-width:26ch}.lede em{color:var(--gold)}
.mets{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:50px;border-top:1px solid var(--line)}.mets div{padding:26px 0;border-bottom:1px solid var(--line)}.mets div:nth-child(odd){border-right:1px solid var(--line);padding-right:22px}.mets div:nth-child(even){padding-left:28px}
.mets b{display:block;font:300 clamp(54px,7vw,100px)/1 'Cormorant Garamond';letter-spacing:-.03em}.mets b sup{font-size:.4em;color:var(--gold)}.mets span{font:500 11.5px 'DM Mono';letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.job{display:grid;grid-template-columns:150px 1fr;gap:6px 30px;padding:34px 0;border-top:1px solid var(--line)}.job:first-of-type{border-top:0;padding-top:0}
.job .dt{font:500 12px/1.7 'DM Mono';letter-spacing:.1em;color:var(--mut);padding-top:10px}.job h3{font:500 clamp(28px,3.2vw,44px)/1.05 'Cormorant Garamond';letter-spacing:-.015em}.job .co{display:block;color:var(--gold);font:500 13px 'DM Mono';letter-spacing:.14em;text-transform:uppercase;margin:6px 0 16px}
.job .imp{font:italic 300 clamp(30px,3.6vw,48px)/1 'Cormorant Garamond';color:var(--gold);margin-bottom:12px}.job .imp small{font:400 13px 'Hanken Grotesk';color:var(--mut);margin-left:10px;letter-spacing:0;font-style:normal}
.job details summary{cursor:pointer;list-style:none;font:500 12px 'DM Mono';letter-spacing:.16em;text-transform:uppercase;color:var(--mut);padding:6px 0;transition:.3s}.job summary::-webkit-details-marker{display:none}.job summary::before{content:"+";display:inline-block;margin-right:10px;transition:transform .35s;color:var(--gold)}.job details[open] summary::before{transform:rotate(45deg)}.job summary:hover{color:var(--ivory)}
.job ul{margin-top:10px}.job li{padding:7px 0 7px 22px;position:relative;color:#d2cab9;font-size:16px}.job li::before{content:"—";position:absolute;left:0;color:var(--gold)}.job .tg{margin-top:12px;font:400 12px/1.9 'DM Mono';color:var(--mut)}
.pj{display:grid;gap:0}.pj a{display:grid;grid-template-columns:70px 1fr auto;gap:8px 22px;align-items:baseline;padding:28px 0;border-top:1px solid var(--line);text-decoration:none;position:relative;transition:padding .5s cubic-bezier(.2,.9,.2,1)}.pj a:last-child{border-bottom:1px solid var(--line)}
.pj a::before{content:"";position:absolute;inset:0 -20px;background:linear-gradient(90deg,rgba(201,164,92,.1),transparent);opacity:0;transition:.4s}.pj a:hover::before{opacity:1}.pj a:hover{padding-left:16px}
.pj .n{font:500 12px 'DM Mono';color:var(--gold);letter-spacing:.1em}.pj h3{font:400 clamp(26px,3vw,40px)/1.1 'Cormorant Garamond';letter-spacing:-.015em}.pj .fg{font:italic 300 clamp(28px,3.4vw,46px)/1 'Cormorant Garamond';color:var(--gold);text-align:right}
.pj .ds{grid-column:2;color:#b4ac9c;font-size:15px;max-width:52ch}.pj .tc{grid-column:2/4;font:400 11.5px 'DM Mono';color:var(--mut);letter-spacing:.06em}.pj .ty{grid-column:3;text-align:right;font:500 11px 'DM Mono';letter-spacing:.16em;text-transform:uppercase;color:var(--mut);grid-row:2}
.sk{display:grid;gap:0}.sk div{display:grid;grid-template-columns:150px 1fr;gap:18px;padding:16px 0;border-top:1px solid var(--line)}.sk div:last-child{border-bottom:1px solid var(--line)}.sk h4{font:500 12px 'DM Mono';letter-spacing:.14em;text-transform:uppercase;color:var(--gold);padding-top:6px}.sk p{font:300 clamp(20px,2vw,27px)/1.35 'Cormorant Garamond'}.sk p span+span::before{content:" · ";color:var(--gold)}
.ab p{font-size:18px;color:#d2cab9;max-width:56ch}.ab p+p{margin-top:16px;color:var(--mut)}.ab p:first-child::first-letter{font:400 4.6em/.8 'Cormorant Garamond';float:left;padding:6px 12px 0 0;color:var(--gold)}
.ct a.big{display:block;font:300 italic clamp(30px,5vw,68px)/1.05 'Cormorant Garamond';text-decoration:none;word-break:break-word;transition:color .3s}.ct a.big:hover{color:var(--gold)}.ct .l{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:32px;font:500 12px 'DM Mono';letter-spacing:.16em;text-transform:uppercase}.ct .l a{text-decoration:none;color:var(--ivory);border-bottom:1px solid var(--gold);padding-bottom:3px}.ct .l a:hover{color:var(--gold)}
.ft{padding:30px 0 50px;font:500 11px 'DM Mono';letter-spacing:.16em;color:var(--mut);text-transform:uppercase}
.js .rv{opacity:0;transform:translateY(26px);transition:opacity 1.1s cubic-bezier(.2,.9,.2,1) calc(var(--i)*100ms),transform 1.1s cubic-bezier(.2,.9,.2,1) calc(var(--i)*100ms)}.js .rv.in{opacity:1;transform:none}
@media(max-width:900px){.shell{grid-template-columns:1fr}aside{position:relative;height:auto;min-height:92svh;border-right:0;border-bottom:1px solid var(--line)}.prog{display:none}.idx{display:none}.job,.sk div{grid-template-columns:1fr}.pj a{grid-template-columns:44px 1fr}.pj .fg,.pj .ty{grid-column:2;text-align:left}}
`

const js = String.raw`
U.reveal('.rv', 0.12)
U.$$('.no').forEach(function (n) { U.io([n], function (e) { e.classList.add('in') }, { threshold: 1 }) })
var bar = U.$('.prog i')
U.progress(function (p) { bar.style.setProperty('--p', p) })
var links = U.$$('.idx a'), secs = links.map(function (a) { return U.$(a.getAttribute('href')) })
function spy() { var y = scrollY + innerHeight * .35, cur = 0; secs.forEach(function (s, i) { if (s.offsetTop <= y) cur = i }); links.forEach(function (a, i) { a.classList.toggle('on', i === cur) }) }
addEventListener('scroll', spy, { passive: true }); spy()
`

export default {
  id: 'noir-split',
  name: 'Noir Split',
  vibe: 'Luxe serif · fixed identity panel · gold hairlines',
  html() {
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
    const body = `
<div class="shell">
<aside><div class="bgp" aria-hidden="true"><img src="${esc(D.portrait)}" alt="" width="800" height="1021"></div><div class="prog" aria-hidden="true"><i></i></div>
<div class="top"><span class="mono">Portfolio · MMXXVI</span><span class="mono">${esc(D.city)}</span></div>
<div><h1 class="nm serif" aria-label="${esc(D.name)}"><span>${esc(D.first)}</span><span>${esc(D.last)}</span></h1><p class="rl">${esc(D.title)} — ${esc(D.tagline)}</p>
<nav class="idx" aria-label="Sections"><a href="#intro" class="on"><i></i>Intro</a><a href="#exp"><i></i>Experience</a><a href="#work"><i></i>Work</a><a href="#stack"><i></i>Stack</a><a href="#about"><i></i>About</a><a href="#contact"><i></i>Contact</a></nav></div>
<div class="sd"><span>Scroll ↓</span><a href="${esc(D.resume)}">Résumé (PDF)</a></div></aside>
<main>
<section id="intro"><div class="no">I — INTRODUCTION</div><p class="lede rv">I build products that <em>matter</em> — and I read every feature as a business decision: what it costs, what it earns, who it serves.</p>
<div class="mets">${each(D.metrics, (m) => `<div class="rv"><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div></section>

<section id="exp"><div class="no">II — EXPERIENCE</div><h2 class="rv">Four chapters, one <em>craft.</em></h2>${each(D.experience, (e, i) => `<article class="job rv"><div class="dt">${esc(e.dates)}</div><div><h3>${esc(e.role)}</h3><span class="co">${esc(e.company)}${e.sub ? ' — ' + esc(e.sub) : ''}</span><div class="imp">${esc(e.impact[0])}<small>${esc(e.impact[1])}</small></div><details${i === 0 ? ' open' : ''}><summary>Highlights</summary><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div class="tg">${esc(e.tech.join(' · '))}</div></details></div></article>`)}</section>

<section id="work"><div class="no">III — SELECTED WORK</div><h2 class="rv">Selected <em>commissions.</em></h2><div class="pj">${each(D.projects, (p, i) => `<a class="rv" href="#work"><span class="n">${roman[i]}.</span><h3>${esc(p.name)}</h3><span class="fg">${esc(p.fig)}</span><p class="ds">${esc(p.desc)}</p><span class="ty">${esc(p.type)}</span><span class="tc">${esc(p.tech.join(' / '))}</span></a>`)}</div></section>

<section id="stack"><div class="no">IV — INSTRUMENTS</div><h2 class="rv">The <em>toolkit.</em></h2><div class="sk">${each(Object.entries(D.skills), ([k, v]) => `<div class="rv"><h4>${esc(k)}</h4><p>${each(v, (s) => `<span>${esc(s)}</span>`)}</p></div>`)}</div></section>

<section id="about"><div class="no">V — ABOUT</div><h2 class="rv">A commerce mind, <em>an engineer's hands.</em></h2><div class="ab rv">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div></section>

<section id="contact" class="ct"><div class="no">VI — CORRESPONDENCE</div><h2 class="rv">Let's build something <em>extraordinary.</em></h2><a class="big rv" href="mailto:${esc(D.email)}">${esc(D.email)}</a><div class="l rv"><a href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a><a href="${esc(D.resume)}">Résumé ↓</a></div><p class="ft">© 2026 ${esc(D.name)} · ${esc(D.education)}</p></section>
</main></div>`
    return page({
      title: `${D.name} — Noir Split`,
      fonts: fontsLink(['Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500', 'Hanken+Grotesk:wght@300;400;500;600', 'DM+Mono:wght@400;500']),
      css, body, js, themeColor: '#0d0c0a',
    })
  },
}
