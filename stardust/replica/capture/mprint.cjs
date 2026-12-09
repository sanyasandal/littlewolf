// compact printer for measure.mjs --out JSON: node mprint.cjs file.json [width]
const j=require(require('path').resolve(process.argv[2]));const W=process.argv[3];
const skip=new Set(['border','objectFit','textAlign','maxWidth','boxSizing','gap','backgroundImage','boxShadow','objectFit','textTransform','letterSpacing','opacity','borderRadius']);
for(const [u,ws] of Object.entries(j.pages)){for(const [w,sels] of Object.entries(ws)){if(W&&w!==W)continue;console.log('== '+w+' root',JSON.stringify(j.root[u][w]));
for(const [s,v] of Object.entries(sels)){const arr=Array.isArray(v)?v:(v.matches||[v]);for(const m of arr){if(!m||!m.rect){console.log(s,'no match');continue}const r=m.rect;const st=m.styles||m.props||{};
console.log(`${s} [${r.x},${r.y},${r.w}x${r.h}] ${m.visible===false?'HID ':''}"${(m.text||'').slice(0,30)}" `+Object.entries(st).filter(([k,x])=>!skip.has(k)||(x&&x!=='none'&&x!=='normal'&&x!=='0px'&&x!=='1')).map(([k,x])=>k+'='+x).join('; '))}}}}
