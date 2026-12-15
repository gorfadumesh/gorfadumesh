// Builds the 10 standalone variant pages + the selector index.
//   node docs/design-variants/_src/build.mjs
import { writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { esc } from './data.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '..')

const files = readdirSync(here).filter((f) => /^v\d\d\.mjs$/.test(f)).sort()
const list = []
for (const f of readdirSync(out)) if (/^\d\d-.*\.html$/.test(f)) unlinkSync(join(out, f))

for (const [i, f] of files.entries()) {
  const v = (await import('./' + f)).default
  const num = String(i + 1).padStart(2, '0')
  const file = `${num}-${v.id}.html`
  writeFileSync(join(out, file), v.html())
  list.push({ num, file, name: v.name, vibe: v.vibe })
  console.log('✓', file)
}

const index = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Umesh Gorfad — 10 design directions</title><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#f5f4f1;--ink:#14151a;--mut:#6b6f7a;--line:rgba(20,21,26,.12);--ac:#2f5bff}
body{background:var(--bg);color:var(--ink);font:400 16px/1.5 'Geist',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}.card{cursor:pointer}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.mono{font:500 11.5px 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase}
header{max-width:1320px;margin:0 auto;padding:44px 28px 26px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
h1{font:700 clamp(32px,4.6vw,60px)/1 'Geist';letter-spacing:-.04em}h1 span{color:var(--mut);font-weight:500}
header p{max-width:52ch;color:var(--mut);margin-top:12px}
.sl{display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:#fff}.sl b{color:var(--ac)}
.grid{max-width:1320px;margin:0 auto;padding:10px 28px 80px;display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:22px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;text-align:left}
.card:hover{transform:translateY(-5px);box-shadow:0 24px 50px -28px rgba(20,21,26,.45)}
.th{position:relative;aspect-ratio:16/10;overflow:hidden;background:#ddd;border-bottom:1px solid var(--line)}
.th iframe{position:absolute;left:0;top:0;width:1440px;height:900px;border:0;transform-origin:0 0;pointer-events:none;background:#fff}
.th .n{position:absolute;left:12px;top:12px;z-index:2;padding:4px 10px;border-radius:999px;background:rgba(20,21,26,.88);color:#fff}
.th .st{position:absolute;right:12px;top:12px;z-index:2;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.92);display:grid;place-items:center;font-size:17px;opacity:0;transition:.25s;box-shadow:0 4px 14px rgba(0,0,0,.2)}.card:hover .st,.card.on .st{opacity:1}.card.on .st{color:#e11d48}
.bd{padding:16px 18px 18px;display:flex;justify-content:space-between;gap:14px;align-items:flex-start}.bd h2{font:650 19px/1.2 'Geist';letter-spacing:-.02em}.bd p{color:var(--mut);font-size:14px;margin-top:4px}.bd .go{flex:0 0 auto;padding:8px 14px;border-radius:999px;background:var(--ink);color:#fff;font:600 13px 'Geist';transition:.25s}.card:hover .go{background:var(--ac)}
.ov{position:fixed;inset:0;z-index:100;background:#0f1014;display:none;flex-direction:column}.ov.open{display:flex}
.bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#17181d;color:#e8e9ee;border-bottom:1px solid rgba(255,255,255,.08);flex-wrap:wrap}.bar .t{display:flex;flex-direction:column;line-height:1.2;margin-right:auto;min-width:0}.bar .t b{font:600 15px 'Geist'}.bar .t span{font:400 12.5px 'Geist';color:#9aa0ae}
.bar button,.bar a{padding:8px 13px;border-radius:9px;background:rgba(255,255,255,.08);color:#fff;text-decoration:none;font:500 13.5px 'Geist';transition:.2s;white-space:nowrap}.bar button:hover,.bar a:hover{background:rgba(255,255,255,.18)}.bar .pk{background:var(--ac)}.bar .pk.on{background:#e11d48}
.dv{display:flex;background:rgba(255,255,255,.08);border-radius:10px;padding:3px}.dv button{background:none;padding:6px 12px}.dv button.on{background:#fff;color:#111}
.stage{flex:1;display:flex;justify-content:center;align-items:stretch;overflow:auto;background:#0f1014;padding:0}.stage iframe{border:0;background:#fff;width:100%;transition:width .45s cubic-bezier(.22,1,.36,1);max-width:100%}.stage.tab iframe{width:820px;margin:14px 0;border-radius:10px}.stage.mob iframe{width:390px;margin:14px 0;border-radius:22px}
.hint{color:#9aa0ae;font:500 12px 'Geist Mono';margin-left:6px}
@media(max-width:700px){.grid{grid-template-columns:1fr}.hint{display:none}.dv{display:none}}
</style></head><body>
<header><div><div class="mono" style="color:var(--ac);margin-bottom:12px">Umesh Gorfad · portfolio · design round 2</div><h1>10 directions. <span>Pick one<br>(or shortlist a few).</span></h1><p>Each is a complete, animated, responsive homepage built from the same real content, so you're comparing design only. Click a card to open it full-screen. Use ♥ to shortlist, then tell me the numbers.</p></div><div class="sl mono">Shortlist: <b id="slv">none</b></div></header>
<main class="grid" id="grid">${list.map((v) => `<div class="card" role="link" tabindex="0" aria-label="Open ${esc(v.name)}" data-i="${v.num}" data-f="${v.file}"><div class="th"><span class="n mono">${v.num}</span><span class="st" role="button" aria-label="Shortlist ${esc(v.name)}">♥</span><iframe src="${v.file}" title="${esc(v.name)} preview" tabindex="-1" loading="lazy"></iframe></div><div class="bd"><div><h2>${esc(v.name)}</h2><p>${esc(v.vibe)}</p></div><span class="go">Open →</span></div></div>`).join('')}</main>
<div class="ov" id="ov" role="dialog" aria-modal="true" aria-label="Design preview"><div class="bar"><button id="back">← All</button><div class="t"><b id="ot">—</b><span id="os">—</span></div><span class="hint">← → to switch · Esc to close</span><div class="dv" role="group" aria-label="Device"><button data-d="" class="on">Desktop</button><button data-d="tab">Tablet</button><button data-d="mob">Phone</button></div><button id="pv">‹</button><button id="nx">›</button><button class="pk" id="pk">♥ Shortlist</button><a id="nt" target="_blank" rel="noopener">Open in tab ↗</a></div><div class="stage" id="stage"><iframe id="fr" title="Preview"></iframe></div></div>
<script>
var V=${JSON.stringify(list)};
var grid=document.getElementById('grid'),ov=document.getElementById('ov'),fr=document.getElementById('fr'),stage=document.getElementById('stage'),cur=0;
var sl=JSON.parse(localStorage.getItem('ug-shortlist')||'[]');
function save(){localStorage.setItem('ug-shortlist',JSON.stringify(sl));document.getElementById('slv').textContent=sl.length?sl.sort().join(' · '):'none';Array.prototype.forEach.call(document.querySelectorAll('.card'),function(c){c.classList.toggle('on',sl.indexOf(c.dataset.i)>-1)});document.getElementById('pk').classList.toggle('on',sl.indexOf(V[cur].num)>-1);document.getElementById('pk').textContent=sl.indexOf(V[cur].num)>-1?'♥ Shortlisted':'♡ Shortlist'}
function tog(n){var i=sl.indexOf(n);i>-1?sl.splice(i,1):sl.push(n);save()}
function scale(){Array.prototype.forEach.call(document.querySelectorAll('.th'),function(t){var f=t.firstElementChild&&t.querySelector('iframe');f.style.transform='scale('+(t.clientWidth/1440)+')'})}
function open(i){cur=(i+V.length)%V.length;var v=V[cur];fr.src=v.file;document.getElementById('ot').textContent=v.num+' — '+v.name;document.getElementById('os').textContent=v.vibe;document.getElementById('nt').href=v.file;ov.classList.add('open');document.body.style.overflow='hidden';save();location.hash=v.num}
function close(){ov.classList.remove('open');fr.src='about:blank';document.body.style.overflow='';history.replaceState(null,'',location.pathname)}
grid.addEventListener('click',function(e){var c=e.target.closest('.card');if(!c)return;if(e.target.closest('.st')){tog(c.dataset.i);return}open(+c.dataset.i-1)});
grid.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('card')){e.preventDefault();open(+e.target.dataset.i-1)}});
document.getElementById('back').onclick=close;document.getElementById('pv').onclick=function(){open(cur-1)};document.getElementById('nx').onclick=function(){open(cur+1)};document.getElementById('pk').onclick=function(){tog(V[cur].num)};
document.querySelectorAll('.dv button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.dv button').forEach(function(x){x.classList.toggle('on',x===b)});stage.className='stage '+b.dataset.d}});
addEventListener('keydown',function(e){if(!ov.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(cur+1);if(e.key==='ArrowLeft')open(cur-1)});
addEventListener('resize',scale);addEventListener('load',scale);scale();save();
var h=location.hash.slice(1);if(/^\\d\\d$/.test(h)&&V[+h-1])open(+h-1);
</script></body></html>
`
writeFileSync(join(out, 'index.html'), index)
console.log('✓ index.html')
