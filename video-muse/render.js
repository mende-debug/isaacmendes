const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const SCENES=require('./scenes.js');const FPS=24;
(async()=>{
 // SRT
 const pad=(n,l=2)=>String(n).padStart(l,'0');const ts=s=>{const ms=Math.round(s*1000);return `${pad(Math.floor(ms/3600000))}:${pad(Math.floor(ms/60000)%60)}:${pad(Math.floor(ms/1000)%60)},${pad(ms%1000,3)}`};
 let srt='',n=1,T=0;
 for(const s of SCENES){const tot=s.speech.reduce((a,x)=>a+x.length,0);let c=.3;for(const x of s.speech){const d=(s.dur-.7)*x.length/tot;srt+=`${n++}\n${ts(T+c)} --> ${ts(T+c+d)}\n${x}\n\n`;c+=d}T+=s.dur}
 fs.writeFileSync('legendas.srt',srt);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+__dirname+'/index.html?static');
 const total=await p.evaluate(()=>TOTAL);const N=Math.round(total*FPS);
 fs.rmSync('/tmp/mf',{recursive:true,force:true});fs.mkdirSync('/tmp/mf');
 for(let f=0;f<N;f++){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`/tmp/mf/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:88});if(f%240==0)console.log(f,'/',N)}
 await b.close();
 execSync(`ffmpeg -y -framerate ${FPS} -i /tmp/mf/%05d.jpg -f lavfi -i anullsrc=r=44100:cl=stereo -shortest -c:v libx264 -pix_fmt yuv420p -crf 22 -c:a aac -movflags +faststart muse-video.mp4`,{stdio:'inherit'});
 console.log('ok',total,'s');
})();
