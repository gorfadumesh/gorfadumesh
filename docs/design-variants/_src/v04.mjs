import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const css = String.raw`
:root{--bg:#04060a;--tx:#e8f0f2;--mut:#8b9aa3;--mint:#3ef2c1;--sky:#4cc9f0;--amb:#ffd166;--glass:rgba(255,255,255,.045);--bd:rgba(255,255,255,.10)}
body{background:var(--bg);color:var(--tx);font:400 16px/1.65 'Bricolage Grotesque',system-ui,sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
.aur{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.aur i{position:absolute;border-radius:50%;filter:blur(90px);mix-blend-mode:screen;opacity:.55;will-change:transform}
.aur i:nth-child(1){width:62vmax;height:62vmax;left:-18vmax;top:-22vmax;background:radial-gradient(circle,#0fb89a,transparent 65%);animation:d1 22s ease-in-out infinite alternate}
.aur i:nth-child(2){width:54vmax;height:54vmax;right:-20vmax;top:6vmax;background:radial-gradient(circle,#1b7fb8,transparent 65%);animation:d2 26s ease-in-out infinite alternate}
.aur i:nth-child(3){width:44vmax;height:44vmax;left:24vmax;bottom:-26vmax;background:radial-gradient(circle,#c88a1c,transparent 65%);opacity:.32;animation:d3 30s ease-in-out infinite alternate}
@keyframes d1{to{transform:translate(14vmax,10vmax) scale(1.12)}}@keyframes d2{to{transform:translate(-12vmax,14vmax) scale(.9)}}@keyframes d3{to{transform:translate(-16vmax,-8vmax) scale(1.2)}}
.grn{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.nav{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:60;display:flex;gap:2px;padding:5px;border-radius:999px;background:rgba(10,14,18,.55);backdrop-filter:blur(18px) saturate(1.4);border:1px solid var(--bd)}
.nav a{padding:9px 16px;border-radius:999px;font:500 14px 'Bricolage Grotesque';text-decoration:none;color:var(--mut);transition:.3s}.nav a:hover,.nav a.on{color:#04060a;background:var(--mint)}
main{position:relative;z-index:2}.w{max-width:1180px;margin:0 auto;padding:0 24px}
.hero{min-height:100svh;display:grid;grid-template-columns:1.15fr .85fr;align-items:center;gap:40px;padding-top:110px;padding-bottom:70px}
.kick{display:inline-flex;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;border:1px solid var(--bd);background:var(--glass);font:500 13px 'DM Mono',monospace;color:var(--mint);backdrop-filter:blur(8px)}.kick i{width:8px;height:8px;border-radius:50%;background:var(--mint);box-shadow:0 0 14px var(--mint);animation:pl 2s infinite}@keyframes pl{50%{opacity:.35}}
h1{font:800 clamp(52px,9.2vw,138px)/.88 'Bricolage Grotesque';letter-spacing:-.055em;margin:22px 0 22px;font-stretch:90%}
h1 span{display:block;background:linear-gradient(95deg,#fff 10%,var(--mint) 55%,var(--sky));-webkit-background-clip:text;background-clip:text;color:transparent;background-size:180% 100%;animation:gs 8s ease-in-out infinite alternate}h1 span:nth-child(2){animation-delay:-2s}@keyframes gs{to{background-position:100% 0}}
.lead{font-size:clamp(17px,1.6vw,21px);color:#b9c7cd;max-width:46ch}.lead b{color:#fff;font-weight:600}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.btn{position:relative;display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:999px;font:600 15px 'Bricolage Grotesque';text-decoration:none;transition:.35s;overflow:hidden}
.btn.p{background:var(--mint);color:#03130e;box-shadow:0 0 0 0 rgba(62,242,193,.5)}.btn.p:hover{transform:translateY(-3px);box-shadow:0 14px 40px -8px rgba(62,242,193,.65)}.btn.g{border:1px solid var(--bd);background:var(--glass);backdrop-filter:blur(8px)}.btn.g:hover{border-color:var(--mint);color:var(--mint)}
.orb{position:relative;aspect-ratio:1;max-width:460px;margin-left:auto;width:100%}
.orb .ph{position:absolute;inset:14%;border-radius:50%;overflow:hidden;border:1px solid var(--bd);box-shadow:0 0 90px -10px rgba(62,242,193,.45),inset 0 0 40px rgba(0,0,0,.4)}.orb img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:saturate(.9) contrast(1.05)}
.ring{position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(255,255,255,.16);animation:rot 40s linear infinite}.ring.r2{inset:7%;animation-duration:60s;animation-direction:reverse;border-color:rgba(62,242,193,.22)}@keyframes rot{to{transform:rotate(360deg)}}
.ring b{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);padding:6px 12px;border-radius:999px;background:rgba(8,12,16,.8);border:1px solid var(--bd);font:500 12px 'DM Mono';color:var(--tx);white-space:nowrap;backdrop-filter:blur(8px)}
.ring b:nth-child(2){left:100%;top:50%}.ring b:nth-child(3){left:50%;top:100%}.ring b:nth-child(4){left:0;top:50%}
.ring b span{display:inline-block;animation:rot 40s linear infinite reverse}.ring.r2 b span{animation-duration:60s;animation-direction:normal}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:1px solid var(--bd);border-radius:24px;background:var(--glass);backdrop-filter:blur(14px);overflow:hidden}
.stats div{padding:28px 26px;border-right:1px solid var(--bd)}.stats div:last-child{border:0}.stats b{display:block;font:800 clamp(38px,5vw,66px)/1 'Bricolage Grotesque';letter-spacing:-.045em;background:linear-gradient(180deg,#fff,var(--mint));-webkit-background-clip:text;background-clip:text;color:transparent}.stats span{font:500 12px 'DM Mono';color:var(--mut);text-transform:uppercase;letter-spacing:.1em}
section.s{padding:clamp(80px,11vw,150px) 0 0}.eyebrow{font:500 13px 'DM Mono';color:var(--mint);letter-spacing:.14em;text-transform:uppercase}h2{font:800 clamp(34px,5.2vw,72px)/.98 'Bricolage Grotesque';letter-spacing:-.045em;margin:10px 0 40px;max-width:16ch}
.tl{position:relative;padding-left:46px}.tl::before{content:"";position:absolute;left:11px;top:6px;bottom:6px;width:2px;background:linear-gradient(var(--mint),var(--sky) 60%,transparent);transform-origin:top;transform:scaleY(var(--p,0));filter:drop-shadow(0 0 6px var(--mint))}
.tl::after{content:"";position:absolute;left:11px;top:6px;bottom:6px;width:2px;background:var(--bd);z-index:-1}
.job{position:relative;margin-bottom:22px}.job::before{content:"";position:absolute;left:-42px;top:34px;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--mint);box-shadow:0 0 0 5px rgba(62,242,193,.12),0 0 20px var(--mint)}
.card{position:relative;border-radius:22px;background:var(--glass);border:1px solid var(--bd);backdrop-filter:blur(14px);padding:clamp(22px,2.4vw,34px);transition:transform .5s cubic-bezier(.22,1,.36,1);--mx:50%;--my:50%;transform-style:preserve-3d}
.card::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:radial-gradient(360px circle at var(--mx) var(--my),var(--mint),transparent 55%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .3s;pointer-events:none}.card:hover::before{opacity:1}
.job .hd{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 20px;align-items:baseline}.job h3{font:700 clamp(21px,2.3vw,30px)/1.1 'Bricolage Grotesque';letter-spacing:-.03em}.job h3 small{color:var(--mut);font-weight:400}.job .dt{font:500 13px 'DM Mono';color:var(--mut)}
.job .imp{display:inline-flex;gap:10px;align-items:baseline;margin:14px 0 6px;padding:8px 14px;border-radius:14px;background:rgba(62,242,193,.09);border:1px solid rgba(62,242,193,.25)}.job .imp b{font:800 24px 'Bricolage Grotesque';color:var(--mint);letter-spacing:-.03em}.job .imp span{font-size:13px;color:#b9c7cd}
.job li{padding:5px 0 5px 20px;position:relative;color:#c4d1d6;font-size:15px}.job li::before{content:"›";position:absolute;left:0;color:var(--mint)}
.tgs{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.tgs span{padding:5px 11px;border-radius:999px;border:1px solid var(--bd);font:500 12px 'DM Mono';color:#cfdade}
.pj{display:grid;grid-template-columns:1fr 1fr;gap:18px}.pj .card{display:flex;flex-direction:column;gap:10px;min-height:310px;text-decoration:none}
.pj .fg{font:800 clamp(46px,5.6vw,80px)/1 'Bricolage Grotesque';letter-spacing:-.05em;background:linear-gradient(120deg,var(--mint),var(--sky),var(--amb));-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200%;transition:background-position 1s}.pj .card:hover .fg{background-position:100% 0}.pj .cp{font:500 12px 'DM Mono';color:var(--mut);margin-top:-8px}
.pj h3{font:700 22px/1.15 'Bricolage Grotesque';letter-spacing:-.025em;margin-top:auto}.pj p{color:#aebcc2;font-size:15px}.pj .ty{font:500 12px 'DM Mono';color:var(--mint);text-transform:uppercase;letter-spacing:.1em}
.mq{overflow:hidden;margin:14px -24px 0;mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.mq div{display:flex;gap:12px;width:max-content;animation:mqa 50s linear infinite}.mq.rev div{animation-direction:reverse;animation-duration:64s}.mq span{padding:12px 22px;border-radius:16px;border:1px solid var(--bd);background:var(--glass);font:600 17px 'Bricolage Grotesque';white-space:nowrap}@keyframes mqa{to{transform:translateX(-50%)}}.mq+.mq{margin-top:12px}
.ab{display:grid;grid-template-columns:1.3fr 1fr;gap:20px}.ab p{font-size:clamp(17px,1.5vw,20px);color:#cbd7dc}.ab p+p{margin-top:14px;color:var(--mut)}.ab dl div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--bd);font-size:15px}.ab dt{color:var(--mut)}.ab dd{text-align:right;font-weight:600}
.end{text-align:center;padding:clamp(100px,14vw,200px) 0 60px}.end h2{margin:0 auto 30px;max-width:14ch;font-size:clamp(44px,8.4vw,128px)}.end .cta{justify-content:center}.end a.em{display:block;margin-top:34px;font:500 18px 'DM Mono';color:var(--mut);text-decoration:none}.end a.em:hover{color:var(--mint)}
footer{position:relative;z-index:2;border-top:1px solid var(--bd);padding:22px 0 90px;color:var(--mut);font:500 13px 'DM Mono'}
.js .rv{opacity:0;transform:translateY(34px) scale(.985);filter:blur(6px);transition:opacity .9s cubic-bezier(.22,1,.36,1) calc(var(--i)*90ms),transform .9s cubic-bezier(.22,1,.36,1) calc(var(--i)*90ms),filter .9s calc(var(--i)*90ms)}.js .rv.in{opacity:1;transform:none;filter:none}
@media(max-width:900px){.hero{grid-template-columns:1fr;padding-top:100px}.orb{max-width:340px;margin:10px auto 0}.stats{grid-template-columns:1fr 1fr}.stats div:nth-child(2){border-right:0}.stats div:nth-child(-n+2){border-bottom:1px solid var(--bd)}.pj,.ab{grid-template-columns:1fr}.nav a:not(.on):nth-child(n+4){display:none}.tl{padding-left:34px}.job::before{left:-30px}}
`

const js = String.raw`
U.reveal('.rv', 0.12)
U.$$('.card').forEach(function (c) {
  c.addEventListener('pointermove', function (e) {
    var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px')
    if (c.dataset.tilt && !U.reduced) { var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = 'perspective(900px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 6) + 'deg) translateY(-4px)' }
  })
  c.addEventListener('pointerleave', function () { c.style.transform = '' })
})
var tl = U.$('.tl')
U.progress(function () { var r = tl.getBoundingClientRect(), p = (innerHeight * .65 - r.top) / r.height; tl.style.setProperty('--p', Math.max(0, Math.min(1, p))) })
var links = U.$$('.nav a'), secs = links.map(function (a) { return U.$(a.getAttribute('href')) })
addEventListener('scroll', function () { var y = scrollY + innerHeight * .4, cur = 0; secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i }); links.forEach(function (a, i) { a.classList.toggle('on', i === cur) }) }, { passive: true })
`

export default {
  id: 'aurora-glass',
  name: 'Aurora Glass',
  vibe: 'Dark glassmorphism · animated aurora · spotlight borders',
  html() {
    const sk = Object.entries(D.skills).flatMap(([, v]) => v)
    const half = Math.ceil(sk.length / 2)
    const row = (arr) => `<div>${each([...arr, ...arr], (s) => `<span>${esc(s)}</span>`)}</div>`
    const body = `
<div class="aur" aria-hidden="true"><i></i><i></i><i></i></div><div class="grn" aria-hidden="true"></div>
<nav class="nav" aria-label="Primary"><a href="#top" class="on">Home</a><a href="#exp">Experience</a><a href="#work">Work</a><a href="#stack">Stack</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
<main>
<div class="w hero" id="top"><div><span class="kick"><i></i>${esc(D.location)} · open to conversations</span><h1><span>${esc(D.first)}</span><span>${esc(D.last)}</span></h1><p class="lead"><b>${esc(D.title)}.</b> ${esc(D.tagline)}</p><div class="cta"><a class="btn p" href="mailto:${esc(D.email)}">Say hello ↗</a><a class="btn g" href="${esc(D.resume)}">Résumé ↓</a><a class="btn g" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
<div class="orb"><div class="ring"><b><span>React</span></b><b><span>Claude Code</span></b><b><span>NestJS</span></b><b><span>Stripe</span></b></div><div class="ring r2"><b><span>MCP</span></b><b><span>AWS</span></b><b><span>TypeScript</span></b><b><span>PostgreSQL</span></b></div><div class="ph"><img src="${esc(D.portrait)}" alt="Portrait of ${esc(D.name)}" width="800" height="1021"></div></div></div>
<div class="w"><div class="stats rv">${each(D.metrics, (m) => `<div><b data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</b><span>${esc(m.label)}</span></div>`)}</div></div>

<section class="s" id="exp"><div class="w"><div class="eyebrow rv">/ experience</div><h2 class="rv">Four roles. One thread: ship what matters.</h2><div class="tl">${each(D.experience, (e) => `<article class="job rv"><div class="card" data-tilt="1"><div class="hd"><h3>${esc(e.role)} <small>@ ${esc(e.company)}</small></h3><span class="dt">${esc(e.dates)}</span></div>${e.sub ? `<p style="color:var(--mut);font-size:14px">${esc(e.sub)}</p>` : ''}<div class="imp"><b>${esc(e.impact[0])}</b><span>${esc(e.impact[1])}</span></div><ul>${each(e.bullets, (b) => `<li>${esc(b)}</li>`)}</ul><div class="tgs">${each(e.tech, (t) => `<span>${esc(t)}</span>`)}</div></div></article>`)}</div></div></section>

<section class="s" id="work"><div class="w"><div class="eyebrow rv">/ selected work</div><h2 class="rv">Products people use every day.</h2><div class="pj">${each(D.projects, (p) => `<a class="card rv" href="#work" data-tilt="1"><span class="ty">${esc(p.type)} · ${esc(p.role)}</span><div class="fg">${esc(p.fig)}</div><div class="cp">${esc(p.cap)}</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="tgs">${each(p.tech.slice(0, 5), (t) => `<span>${esc(t)}</span>`)}</div></a>`)}</div></div></section>

<section class="s" id="stack"><div class="w"><div class="eyebrow rv">/ stack</div><h2 class="rv">Tools of the trade.</h2><div class="mq" aria-label="Skills">${row(sk.slice(0, half))}</div><div class="mq rev" aria-hidden="true">${row(sk.slice(half))}</div></div></section>

<section class="s" id="about"><div class="w"><div class="eyebrow rv">/ about</div><h2 class="rv">A commerce brain in an engineer's workflow.</h2><div class="ab"><div class="card rv">${each(D.about, (p) => `<p>${esc(p)}</p>`)}</div><div class="card rv"><dl><div><dt>Role</dt><dd>${esc(D.title)}</dd></div><div><dt>Based</dt><dd>${esc(D.city)}, India</dd></div><div><dt>Education</dt><dd>B.Com, BKNMU</dd></div><div><dt>Languages</dt><dd>${esc(D.languages.join(', '))}</dd></div></dl></div></div></div></section>

<section class="w end" id="contact"><h2 class="rv">Let's build something extraordinary.</h2><div class="cta rv"><a class="btn p" href="mailto:${esc(D.email)}">Email me ↗</a><a class="btn g" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn g" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a></div><a class="em rv" href="mailto:${esc(D.email)}">${esc(D.email)}</a></section>
</main>
<footer><div class="w">© 2026 ${esc(D.name)} · ${esc(D.education)}</div></footer>`
    return page({
      title: `${D.name} — Aurora Glass`,
      fonts: fontsLink(['Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800', 'DM+Mono:wght@400;500']),
      css, body, js, themeColor: '#04060a',
    })
  },
}
