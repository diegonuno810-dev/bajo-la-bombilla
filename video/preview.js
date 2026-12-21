const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/scenes.html');await p.evaluate(()=>window.ready);await p.waitForTimeout(800);
const tl=JSON.parse(fs.readFileSync(__dirname+'/build/timeline.json'));fs.mkdirSync('build/prev',{recursive:true});
const frac=+(process.argv[2]||0.6);
for(const s of tl.shots){const t=s.start+(s.end-s.start)*frac;await p.evaluate(t=>window.render(t),t);
 await p.screenshot({path:`build/prev/${s.id}.jpg`,type:'jpeg',quality:80});}
console.log(errs.slice(0,5).join('\n')||'sin errores');await b.close();})();
