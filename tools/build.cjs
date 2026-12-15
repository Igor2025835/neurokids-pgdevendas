const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'public');fs.mkdirSync(out,{recursive:true});
const files=['index.html','version-2.html','admin.html','admin.css','admin.js','analytics.js','checkout-params.js','config.js','local.js','local.css','refinements.js','page-enhancements.js','sections-refinement.js','main-updates.js','main-updates.css','gallery-updates.js','version-2.js','version-2.css','app-preview.html','app-preview.js','app-preview-base.css','app-preview-premium.css'];
for(const file of files)fs.copyFileSync(path.join(root,file),path.join(out,file));
fs.cpSync(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
console.log('Página e painel preparados em public/. Dados locais e ficheiros de configuração privados não são copiados.');
