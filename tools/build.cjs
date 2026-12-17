const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'public');fs.mkdirSync(out,{recursive:true});
const files=['index.html','version-2.html','admin.html','admin.css','admin.js','analytics.js','checkout-params.js','config.js','version-2.js','version-2.css','app-preview.html','app-preview.js','app-preview-base.css','app-preview-premium.css'];
for(const file of files)fs.copyFileSync(path.join(root,file),path.join(out,file));
for(const asset of fs.readdirSync(path.join(root,'assets'))) {
  if(asset.endsWith('.png') && asset !== 'logo-mentes-despertas.png') continue;
  fs.mkdirSync(path.join(out,'assets'),{recursive:true});
  fs.copyFileSync(path.join(root,'assets',asset),path.join(out,'assets',asset));
}
console.log('Página e painel preparados em public/. Dados locais e ficheiros de configuração privados não são copiados.');
