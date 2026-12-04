// Renderiza index.html quadro a quadro (30fps, 50s) em frames/ — requer: npm i playwright
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{
 const dir=path.join(__dirname,'frames');fs.mkdirSync(dir,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>document.fonts.ready);
 for(let i=0;i<1500;i++){await p.evaluate(t=>render(t),i/30);
  await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});}
 await b.close();})();
