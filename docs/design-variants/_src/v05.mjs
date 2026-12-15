import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#fff4d6;--ink:#111;--y:#ffd23f;--p:#ff7ab6;--b:#5b8cff;--g:#4be08a;--o:#ff8a3d;--sh:6px 6px 0 var(--ink)}
body{background:var(--bg);color:var(--ink);font:500 17px/1.55 'Outfit',system-ui,sans-serif;background-image:radial-gradient(rgba(17,17,17,.16) 1.2px,transparent 1.4px);background-size:22px 22px;overflow-x:hidden}
.bx{border:3px solid var(--ink);border-radius:18px;background:#fff;box-shadow:var(--sh)}
header{position:sticky;top:14px;z-index:60;max-width:1180px;margin:14px auto 0;padding:0 18px}
header .bx{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px 10px 18px;background:var(--y)}
.logo{font:800 22px 'Unbounded';letter-spacing:-.04em;text-decoration:none}.logo span{display:inline-block;transition:transform .4s}.logo:hover span{transform:rotate(-14deg) scale(1.2)}
header nav{display:flex;gap:6px;flex-wrap:wrap}header nav a{padding:7px 14px;border:2px solid transparent;border-radius:999px;font:700 14px 'Outfit';text-decoration:none;transition:.15s}header nav a:hover{border-color:var(--ink);background:#fff}
.sb{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border:3px solid var(--ink);border-radius:14px;background:var(--p);font:800 15px 'Outfit';text-decoration:none;box-shadow:4px 4px 0 var(--ink);transition:transform .12s,box-shadow .12s;cursor:pointer}.sb:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 var(--ink)}.sb:active{transform:translate(4px,4px);box-shadow:0 0 0 var(--ink)}.sb.w{background:#fff}.sb.bl{background:var(--b);color:#fff}.sb.gr{background:var(--g)}
.w{max-width:1180px;margin:0 auto;padding:0 18px}
.hero{display:grid;grid-template-columns:1.25fr .75fr;gap:30px;padding:60px 0 50px;align-items:center}
.hi{display:inline-block;padding:7px 14px;border:3px solid var(--ink);border-radius:999px;background:var(--g);font:800 14px 'Outfit';transform:rotate(-3deg);box-shadow:3px 3px 0 var(--ink)}
h1{font:800 clamp(46px,8.4vw,128px)/.92 'Unbounded';letter-spacing:-.06em;margin:22px 0}
h1 .hl{display:inline-block;background:var(--y);border:3px solid var(--ink);border-radius:16px;padding:0 .14em;transform:rotate(-2deg);box-shadow:var(--sh);margin-left:-.04em}
h1 .u{background:linear-gradient(var(--p),var(--p)) 0 92%/100% .16em no-repeat}
.hero p{max-width:46ch;font-size:clamp(18px,1.7vw,22px)}.hero .row{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
.pic{position:relative;transform:rotate(3deg);transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.pic:hover{transform:rotate(-1.5deg) scale(1.03)}.pic .bx{overflow:hidden;background:var(--b);padding:12px;border-radius:26px}.pic img{border-radius:14px;border:3px solid var(--ink);width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%}
.stk{position:absolute;padding:8px 14px;border:3px solid var(--ink);border-radius:12px;font:800 14px 'Outfit';box-shadow:3px 3px 0 var(--ink);animation:bob 4s ease-in-out infinite}.stk.a{background:var(--y);top:-16px;left:-22px;transform:rotate(-8deg)}.stk.b{background:var(--p);bottom:34px;right:-24px;transform:rotate(6deg);animation-delay:-1.3s}.stk.c{background:var(--g);bottom:-16px;left:20px;transform:rotate(-3deg);animation-delay:-2.6s}@keyframes bob{50%{translate:0 -8px}}
.mq{background:var(--ink);color:var(--bg);border-block:3px solid var(--ink);overflow:hidden;white-space:nowrap;transform:rotate(-1.4deg);margin:34px -20px;box-shadow:0 6px 0 var(--y)}.mq div{display:inline-flex;gap:0;animation:mq 30s linear infinite;padding:14px 0}.mq span{font:800 clamp(22px,3.4vw,40px) 'Unbounded';letter-spacing:-.04em;padding:0 .6em;text-transform:uppercase}.mq span:nth-child(3n+1){color:var(--y)}.mq span:nth-child(3n+2){color:var(--p)}.mq span::after{content:"✦";margin-left:1.2em;color:var(--bg)}@keyframes mq{to{transform:translateX(-50%)}}
h2{font:800 clamp(34px,5.4vw,76px)/1 'Unbounded';letter-spacing:-.06em;margin:0 0 28px}h2 em{font-style:normal;display:inline-block;background:var(--b);color:#fff;border:3px solid var(--ink);border-radius:14px;padding:0 .16em;transform:rotate(1.6deg);box-shadow:5px 5px 0 var(--ink)}
section.s{padding:56px 0 20px}
.mets{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.met{padding:22px 20px;transition:rotate .25s,translate .25s}.met:nth-child(1){background:var(--y);rotate:-1.5deg}.met:nth-child(2){background:var(--p);rotate:1.2deg}.met:nth-child(3){background:var(--g);rotate:-1deg}.met:nth-child(4){background:var(--b);color:#fff;rotate:1.6deg}.met:hover{rotate:0deg;translate:0 -6px}.met b{display:block;font:800 clamp(42px,5vw,70px)/1 'Unbounded';letter-spacing:-.07em}.met span{font:700 14px 'Outfit';text-transform:uppercase;letter-spacing:.06em}
.stackcards{position:relative}.job{position:sticky;top:calc(96px + var(--k)*22px);margin-bottom:26px;padding:clamp(20px,2.4vw,32px);background:var(--c)}
.job .hd{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;align-items:flex-start}.job h3{font:800 clamp(22px,2.8vw,36px)/1.05 'Unbounded';letter-spacing:-.05em}.job .co{display:inline-block;margin-top:8px;padding:4px 12px;border:2px solid var(--ink);border-radius:999px;background:#fff;font:800 14px 'Outfit'}.job .dt{font:700 14px 'Outfit';padding:6px 12px;border:2px solid var(--ink);border-radius:10px;background:#fff}
.job .cols{display:grid;grid-template-columns:1.5fr 1fr;gap:26px;margin-top:20px}.job li{padding:7px 0 7px 28px;position:relative;font-size:16px;font-weight:500}.job li::before{content:"✱";position:absolute;left:0;font-weight:800}
.job .imp{padding:16px 18px;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:4px 4px 0 var(--ink);align-self:start;text-align:center}.job .imp b{display:block;font:800 clamp(34px,4vw,54px)/1 'Unbounded';letter-spacing:-.07em}.job .imp span{font:700 13px 'Outfit';text-transform:uppercase}
.tgs{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}.tgs span{padding:5px 11px;border:2px solid var(--ink);border-radius:999px;background:#fff;font:700 13px 'Outfit'}
.pj{display:grid;grid-template-columns:repeat(2,1fr);gap:26px}.pj a{display:flex;flex-direction:column;gap:10px;padding:0;text-decoration:none;overflow:hidden;transition:transform .15s,box-shadow .15s}.pj a:hover{transform:translate(-4px,-4px) rotate(-.6deg);box-shadow:11px 11px 0 var(--ink)}.pj a:nth-child(even):hover{transform:translate(-4px,-4px) rotate(.6deg)}
.pj .top{padding:22px 22px 18px;border-bottom:3px solid var(--ink);background:var(--c)}.pj .top b{display:block;font:800 clamp(48px,6vw,86px)/1 'Unbounded';letter-spacing:-.08em}.pj .top span{font:800 14px 'Outfit';text-transform:uppercase;letter-spacing:.04em}
.pj .bd{padding:6px 22px 24px}.pj h3{font:800 22px/1.15 'Unbounded';letter-spacing:-.04em;margin-bottom:8px}.pj .ty{display:inline-block;padding:3px 10px;border:2px solid var(--ink);border-radius:999px;font:800 12px 'Outfit';text-transform:uppercase;margin-bottom:10px;background:var(--bg)}
.sk{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:20px}.sk .bx{padding:18px 20px 20px;background:var(--c)}.sk h4{font:800 18px 'Unbounded';letter-spacing:-.04em;margin-bottom:12px}.sk div div{display:flex;flex-wrap:wrap;gap:6px}.sk span{padding:5px 11px;border:2px solid var(--ink);border-radius:10px;background:#fff;font:700 13.5px 'Outfit';transition:transform .15s}.sk span:hover{transform:translateY(-3px) rotate(-3deg);background:var(--y)}
.ab{display:grid;grid-template-columns:1.2fr .8fr;gap:26px}.ab .bx{padding:28px}.ab p{font-size:clamp(17px,1.5vw,20px)}.ab p+p{margin-top:14px}.ab dl div{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-bottom:2px dashed var(--ink)}.ab dt{font-weight:600;opacity:.65}.ab dd{font-weight:800;text-align:right}
.end{margin:60px auto 0;text-align:center;padding:clamp(34px,6vw,80px) 20px;background:var(--o)}.end h2{margin:0 auto 24px;max-width:14ch}.end .row{display:flex;justify-content:center;flex-wrap:wrap;gap:14px}.end .em{display:inline-block;margin-top:26px;font:800 clamp(16px,2vw,24px) 'Outfit';text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px}
footer{padding:36px 18px 50px;text-align:center;font-weight:700}
.js .rv{opacity:0;transform:translateY(40px) rotate(var(--r,0deg));transition:opacity .5s calc(var(--i)*70ms),transform .7s cubic-bezier(.3,1.5,.5,1) calc(var(--i)*70ms)}.js .rv.in{opacity:1;transform:none}
@media(max-width:900px){.hero,.ab{grid-template-columns:1fr}.pic{max-width:340px;margin:10px auto 0}.mets{grid-template-columns:1fr 1fr}.pj{grid-template-columns:1fr}.job{position:relative;top:auto}.job .cols{grid-template-columns:1fr}header nav a:nth-child(n+4){display:none}}
`

const js = String.raw`
U.reveal('.rv', 0.12)
`
const C = ['var(--y)', 'var(--p)', 'var(--g)', 'var(--b)']
const C2 = ['var(--b)', 'var(--g)', 'var(--y)', 'var(--p)']

export default {
  id: 'neo-pop',
  name: 'Neo-Brutalist Pop',
  vibe: 'Thick outlines · hard shadows · stickers · stacking cards',
  html() {
    const sk = Object.values(D.skills).flat()
    const body = `
<header><div class="bx"><a class="logo" href="#top"><span>UG</span>.dev</a><nav aria-label="Primary"><a href="#exp">Experience</a><a href="#work">Work</a><a href="#stack">Stack</a><a href="#about">About</a></nav><a class="sb w" href="#contact">Hire me ↗</a></div></header>
<div class="w" id="top"><section class="hero"><div><span class="hi">Hi, I'm ${esc(D.first)} — based in ${esc(D.city)}</span><h1>I build products that <span class="hl">matter</span><span class="u">.</span></h1><p>${esc(D.title)}. ${esc(D.tagline)}</p><div class="row"><a class="sb" href="mailto:${esc(D.email)}">Say hello ↗</a><a class="sb w" href="${esc(D.resume)}">Résumé ↓</a><a class="sb bl" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
<div class="pic"><div class="bx"><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"></div><span class="stk a">⚛ React</span><span class="stk b">✦ Claude Code</span><span class="stk c">$ Stripe</span></div></section></div>
<div class="mq" aria-hidden="true"><div>${each([...sk, ...sk], (s) => `<span>${esc(s)}</span>`)}</div></div>

<div class="w"><section class="s"><h2 class="rv">Numbers that <em>talk</em></h2><div class="mets">${each(D.metrics, (m) => `<div class="bx met rv"><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div></section>

<section class="s" id="exp"><h2 class="rv">Where I've <em>shipped</em></h2><div class="stackcards">${each(D.experience, (e, i) => `<article class="bx job" style="--k:${i};--c:${C[i]}"><div class="hd"><div><h3>${esc(e.role)}</h3><span class="co">@ ${esc(e.company)}</span>${e.sub ? ` <span style="font-weight:600;font-size:14px">· ${esc(e.sub)}</span>` : ''}</div><span class="dt">${esc(e.dates)}</span></div><div class="cols"><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div><div class="imp"><b>${esc(e.impact[0])}</b><span>${esc(e.impact[1])}</span></div><div class="tgs">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div></div></article>`)}</div></section>

<section class="s" id="work"><h2 class="rv">Stuff I <em>built</em></h2><div class="pj">${each(D.projects, (p, i) => `<a class="bx rv" href="#work"><div class="top" style="--c:${C2[i]}"><span>${esc(p.cap)}</span><b>${esc(p.fig)}</b></div><div class="bd"><span class="ty">${esc(p.type)} · ${esc(p.role)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="tgs">${each(p.tech.slice(0, 5), (t) => `<span>${esc(t)}</span>`)}</div></div></a>`)}</div></section>

<section class="s" id="stack"><h2 class="rv">My <em>toolbox</em></h2><div class="sk">${each(Object.entries(D.skills), ([k, v], i) => `<div class="bx rv" style="--c:${['var(--y)', '#fff', 'var(--p)', '#fff', 'var(--g)', '#fff', 'var(--b)'][i]}"><h4>${esc(k)}</h4><div>${each(v, (s) => `<span>${esc(s)}</span>`)}</div></div>`)}</div></section>

<section class="s" id="about"><h2 class="rv">The <em>human</em> bit</h2><div class="ab"><div class="bx rv">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div><div class="bx rv"><dl><div><dt>Role</dt><dd>${esc(D.title)}</dd></div><div><dt>Based</dt><dd>${esc(D.city)}, India</dd></div><div><dt>Education</dt><dd>B.Com, BKNMU</dd></div><div><dt>Languages</dt><dd>${esc(D.languages.join(', '))}</dd></div></dl></div></div></section>

<section class="bx end rv" id="contact"><h2>Let's build something <em>extraordinary</em></h2><div class="row"><a class="sb" href="mailto:${esc(D.email)}">Email me ↗</a><a class="sb bl" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="sb w" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div><a class="em" href="mailto:${esc(D.email)}">${esc(D.email)}</a></section></div>
<footer>© 2026 ${esc(D.name)} · ${esc(D.city)}, India</footer>`
    return page({
      title: `${D.name} — Neo-Brutalist Pop`,
      fonts: fontsLink(['Unbounded:wght@600;800', 'Outfit:wght@400;500;600;700;800']),
      css, body, js, themeColor: '#ffd23f',
    })
  },
}
