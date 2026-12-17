const fs=require('node:fs');
const path=require('node:path');
const files=require('../site-files.cjs');
const root=path.resolve(__dirname,'..');
const out=path.join(root,'public');
fs.mkdirSync(path.join(out,'assets'),{recursive:true});
for(const file of files) fs.copyFileSync(path.join(root,file),path.join(out,file));
for(const file of fs.readdirSync(out,{recursive:true})){
  const target=path.join(out,file);
  if(fs.lstatSync(target).isFile()&&!files.has(file.split(path.sep).join('/'))) fs.unlinkSync(target);
}
console.log(files.size,'ficheiros publicados');
