import { D, each, esc, pad, fontsLink, page } from './data.mjs'

const HASH = ['a3f91c2', '7be40d9', 'c21d8e6', '5f0a3b7']
const css = String.raw`
:root{--bg:#0b0d11;--panel:#10131a;--line:#1f2530;--tx:#d5dae4;--dim:#788196;--amber:#ffb454;--mint:#7ee787;--blue:#79c0ff;--pink:#ff7b9c}
body{background:var(--bg);color:var(--tx);font:400 14.5px/1.75 'JetBrains Mono',ui-monospace,Menlo,monospace;padding:76px 0 110px;min-height:100vh}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:1;background:radial-gradient(120% 80% at 50% -10%,rgba(255,180,84,.07),transparent 60%),repeating-linear-gradient(to bottom,rgba(255,255,255,.018) 0 1px,transparent 1px 3px)}
.top{position:fixed;top:0;left:0;right:0;height:48px;display:flex;align-items:center;gap:16px;padding:0 18px;background:rgba(11,13,17,.82);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);z-index:20;font-size:12.5px;color:var(--dim)}
.dots i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:7px}.dots i:nth-child(1){background:#ff5f57}.dots i:nth-child(2){background:#febc2e}.dots i:nth-child(3){background:#28c840}
.top b{color:var(--tx);font-weight:500}.top .sp{flex:1}.top .ok{color:var(--mint)}
main{position:relative;z-index:2;max-width:940px;margin:0 auto;padding:0 22px}
.blk{margin:0 0 54px}
.cmd{font-weight:500;word-break:break-word}.ps{color:var(--mint)}.pth{color:var(--blue)}
.caret{display:inline-block;width:.6em;height:1.1em;background:var(--amber);vertical-align:-.2em;margin-left:2px;opacity:0}
.blk.typing .caret,.blk:last-child.done .caret{opacity:1;animation:bl 1s steps(1) infinite}@keyframes bl{50%{opacity:0}}
.out{margin-top:12px;padding-left:20px;border-left:1px solid var(--line)}
.js .out>*{opacity:0;transform:translateY(8px)}
.blk.done .out>*{animation:up .55s cubic-bezier(.22,1,.36,1) forwards;animation-delay:calc(var(--k,0)*80ms)}
@keyframes up{to{opacity:1;transform:none}}
.js .blk:not(.done):not(.typing) .cmd{opacity:.0}
.banner{display:inline-block;border:1px solid var(--amber);border-radius:10px;padding:10px 18px;color:var(--amber);margin-bottom:22px;background:rgba(255,180,84,.05)}
h1{font:800 clamp(40px,9vw,92px)/.98 'JetBrains Mono',monospace;letter-spacing:-.04em;color:#fff}
h1 em{font-style:normal;color:var(--amber)}.us{display:inline-block;width:.5em;height:.12em;background:var(--amber);animation:bl 1.1s steps(1) infinite;margin-left:.08em}
.role{color:var(--mint);margin-top:12px}.tag{max-width:60ch;margin-top:12px;color:var(--tx)}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.b{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid var(--line);border-radius:6px;background:var(--panel);text-decoration:none;color:var(--tx);transition:.25s}.b:hover{border-color:var(--amber);color:var(--amber);transform:translateY(-2px)}.b.p{background:var(--amber);color:#1a1100;border-color:var(--amber);font-weight:600}.b.p:hover{color:#1a1100;filter:brightness(1.1)}
.json{color:var(--dim)}.json .k{color:var(--blue)}.json .v{color:var(--amber);font-weight:600}.json div{padding-left:1.4em}
details{border-bottom:1px dashed var(--line)}summary{list-style:none;cursor:pointer;padding:10px 0;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline}summary::-webkit-details-marker{display:none}
summary:hover .rl{color:var(--amber)}
.hs{color:var(--amber)}.rf{color:var(--mint)}.rl{color:#fff;font-weight:600;transition:.2s}.dim{color:var(--dim)}.imp{margin-left:auto;color:var(--pink)}
.diff{padding:2px 0 16px 22px}.diff div{color:var(--mint)}.diff div::before{content:"+ ";color:var(--mint)}.diff .tg{color:var(--dim);margin-top:8px}.diff .tg::before{content:"# "}
.ls div{display:grid;grid-template-columns:110px 110px 1fr;gap:12px;padding:3px 0}.ls .perm{color:var(--dim)}.ls .ty{color:var(--blue)}
.tree .g{color:var(--blue)}.tree .it{color:var(--tx)}.tree .br{color:var(--dim)}
.step{display:flex;gap:12px}.step .ck{color:var(--mint)}.step b{color:#fff}.spin{display:inline-block;animation:sp 1s steps(8) infinite;color:var(--amber)}@keyframes sp{to{transform:rotate(360deg)}}
.dock{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:12px 18px;background:linear-gradient(to top,var(--bg) 60%,transparent);display:flex;gap:8px;flex-wrap:wrap;justify-content:center;font-size:12.5px}
.dock a{padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--panel);text-decoration:none;color:var(--dim);transition:.25s}.dock a:hover{color:var(--bg);background:var(--amber);border-color:var(--amber)}
.dock span{color:var(--dim);align-self:center;margin-right:4px}
@media(max-width:640px){body{font-size:13px}.ls div{grid-template-columns:1fr}.imp{margin-left:0}.top .sp,.top .hide{display:none}}
`

const js = String.raw`
var blks = U.$$('.blk')
blks.forEach(function (b) {
  U.$$('.out>*', b).forEach(function (e, i) { e.style.setProperty('--k', i) })
  var t = U.$('.t', b); t.dataset.full = t.textContent
  if (!U.reduced) t.textContent = ''
})
function type(b) {
  var t = U.$('.t', b), s = t.dataset.full, i = 0
  if (U.reduced) { t.textContent = s; b.classList.add('done'); U.$$('[data-n]', b).forEach(U.count); return }
  b.classList.add('typing')
  ;(function k() {
    if (i <= s.length) { t.textContent = s.slice(0, i++); setTimeout(k, 16 + Math.random() * 20) }
    else { b.classList.remove('typing'); b.classList.add('done'); U.$$('[data-n]', b).forEach(U.count) }
  })()
}
setTimeout(function () { type(blks[0]) }, 350)
U.io(blks.slice(1), type, { threshold: 0.25 })
`

export default {
  id: 'agent-console',
  name: 'Agent Console',
  vibe: 'Terminal session · agentic · mono · typed output',
  html() {
    const body = `
<div class="top"><span class="dots"><i></i><i></i><i></i></span><b>umesh@portfolio</b><span class="hide">~/${esc(D.city.toLowerCase())} — claude-code</span><span class="sp"></span><span class="ok">● main</span><span>✓ 0 errors</span></div>
<main>
<section class="blk" id="about"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">claude "introduce yourself"</span><span class="caret"></span></div>
<div class="out"><div class="banner">✻ Welcome to the portfolio of ${esc(D.name)}</div>
<h1>${esc(D.first)}<br><em>${esc(D.last)}</em><span class="us"></span></h1>
<p class="role">▸ ${esc(D.title)} · ${esc(D.location)}</p><p class="tag">${esc(D.tagline)}</p>
<div class="btns"><a class="b p" href="${esc(D.resume)}">↓ resume.pdf</a><a class="b" href="${esc(D.linkedin)}" target="_blank" rel="noopener">linkedin ↗</a><a class="b" href="${esc(D.github)}" target="_blank" rel="noopener">github ↗</a><a class="b" href="mailto:${esc(D.email)}">email ↗</a></div></div></section>

<section class="blk" id="metrics"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">cat metrics.json</span><span class="caret"></span></div>
<div class="out json"><div style="padding:0">{</div>${each(D.metrics, (m, i) => `<div><span class="k">"${m.label.toLowerCase().replace(/ /g, '_')}"</span>: <span class="v" data-n="${m.n}" data-pre="${m.pre}" data-suf="${m.suf}">${m.pre}${m.n}${m.suf}</span>${i < 3 ? ',' : ''}</div>`)}<div style="padding:0">}</div></div></section>

<section class="blk" id="experience"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">git log --oneline --stat experience/</span><span class="caret"></span></div>
<div class="out">${each(D.experience, (e, i) => `<details${i === 0 ? ' open' : ''}><summary><span class="hs">${HASH[i]}</span>${i === 0 ? '<span class="rf">(HEAD → main)</span>' : ''}<span class="rl">${esc(e.role)} @ ${esc(e.company)}</span><span class="dim">${esc(e.dates)}</span><span class="imp">${esc(e.impact[0])} ${esc(e.impact[1])}</span></summary><div class="diff">${each(e.bullets, (b) => `<div>${esc(b)}</div>`)}<div class="tg">${esc(e.tech.join(' · '))}</div></div></details>`)}</div></section>

<section class="blk" id="projects"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">ls -la projects/</span><span class="caret"></span></div>
<div class="out ls">${each(D.projects, (p) => `<div><span class="perm">drwxr-xr-x</span><span class="ty">${esc(p.type)}</span><span><b style="color:#fff">${esc(p.name)}/</b> <span class="dim">— ${esc(p.fig)} ${esc(p.cap)}</span><br><span class="dim">${esc(p.desc)}</span></span></div>`)}</div></section>

<section class="blk" id="stack"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">npm ls --depth=0</span><span class="caret"></span></div>
<div class="out tree"><div class="it">portfolio@2026 ${'~/' + esc(D.city.toLowerCase())}</div>${(() => { const g = Object.entries(D.skills); return each(g, ([k, v], i) => `<div><span class="br">${i === g.length - 1 ? '└──' : '├──'}</span> <span class="g">${esc(k.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'))}</span><span class="br">:</span> <span class="it">${esc(v.join(', '))}</span></div>`) })()}</div></section>

<section class="blk" id="method"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">./method.sh --run</span><span class="caret"></span></div>
<div class="out">${each(D.method, (m, i) => `<div class="step"><span class="ck">${i < 3 ? '✓' : '<span class="spin">◐</span>'}</span><span><b>${pad(i + 1)} ${esc(m[0].toLowerCase())}</b> <span class="dim">— ${esc(m[1])}</span></span></div>`)}</div></section>

<section class="blk" id="contact"><div class="cmd"><span class="ps">❯</span> <span class="pth">~/umesh</span> <span class="t">mail -s "hello" ${esc(D.email)}</span><span class="caret"></span></div>
<div class="out"><p>Let's build something extraordinary.</p><div class="btns"><a class="b p" href="mailto:${esc(D.email)}">say hello ↗</a><a class="b" href="${esc(D.linkedin)}" target="_blank" rel="noopener">linkedin ↗</a><a class="b" href="${esc(D.github)}" target="_blank" rel="noopener">github ↗</a></div><p class="dim" style="margin-top:18px">${esc(D.education)} · ${esc(D.languages.join(' / '))}</p></div></section>
</main>
<nav class="dock" aria-label="Sections"><span>jump:</span><a href="#about">about</a><a href="#metrics">metrics</a><a href="#experience">experience</a><a href="#projects">projects</a><a href="#stack">stack</a><a href="#method">method</a><a href="#contact">contact</a></nav>`
    return page({
      title: `${D.name} — Agent Console`,
      fonts: fontsLink(['JetBrains+Mono:wght@400;500;600;800']),
      css, body, js, themeColor: '#0b0d11',
    })
  },
}
