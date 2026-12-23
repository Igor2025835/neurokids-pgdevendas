const fs=require('node:fs');
const path=require('node:path');
const files=['quiz.html','quiz.css','quiz.js','index.html','version-2.html','admin.html','admin.css','admin.js','analytics.js','checkout-params.js','config.js','version-2.js','version-2.css','app-preview.html','app-preview.js','app-preview-base.css','app-preview-premium.css'];
const allowed=new Set(files);
for(const file of files){
  const contents=fs.readFileSync(path.join(__dirname,file),'utf8');
  for(const [asset] of contents.matchAll(/assets\/[\w.-]+/g)) allowed.add(asset);
}
module.exports=allowed;
