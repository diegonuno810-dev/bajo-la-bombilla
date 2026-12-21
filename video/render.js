const {chromium}=require('playwright');const fs=require('fs');
const [,,w,nw]=process.argv.map(Number);const FPS=30;
(async()=>{const tl=JSON.parse(fs.readFileSync(__dirname+'/build/timeline.json'));const N=Math.ceil(tl.duration*FPS);
fs.mkdirSync(__dirname+'/build/frames',{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/scenes.html');await p.evaluate(()=>window.ready);await p.waitForTimeout(800);
const t0=Date.now();
for(let f=w;f<N;f+=nw){const out=`${__dirname}/build/frames/f${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(out))continue;
 await p.evaluate(t=>window.render(t),f/FPS);await p.screenshot({path:out,type:'jpeg',quality:93});}
console.log('worker',w,'listo',N,'frames',((Date.now()-t0)/1000).toFixed(0)+'s');await b.close();})();
