from pathlib import Path
from PIL import Image
import json,re,html

root=Path(__file__).resolve().parent.parent
source=Path('F:/Codex/entregavel-mentes-despertas')
catalog=json.loads((source/'private/catalogo.json').read_text(encoding='utf-8'))
public=source/'public'
for original,destination in [('style.css','app-preview-base.css'),('premium.css','app-preview-premium.css')]:
    (root/destination).write_text((public/original).read_text(encoding='utf-8'),encoding='utf-8')
image=Image.open(public/'hero.webp').convert('RGB');image.thumbnail((600,400));image.save(root/'assets/app-preview-hero.webp',quality=80)
items=[]
for collection in ['concentracao','emocoes','ofertas']:
    candidates=[i for i in catalog['items'] if i['collection']==collection]
    # Small thumbnails only: the paid PDFs and access details stay in the protected library.
    for item in candidates[::max(1,len(candidates)//6)][:6]:
        name=Path(item['preview']).name
        preview=Image.open(source/'private/previews'/name).convert('RGB')
        preview.thumbnail((220,310))
        filename='app-amostra-'+name
        preview.save(root/'assets'/filename,quality=68)
        items.append({key:item.get(key,'') for key in ['title','category','age','collection','instruction'] } | {'preview':'/assets/'+filename})
document=(public/'index.html').read_text(encoding='utf-8')
document=re.sub(r'<link rel="preload"[^>]+>|<link rel="icon"[^>]+>|<script[^>]*>.*?</script>','',document,flags=re.S)
document=document.replace('href="/style.css"','href="/app-preview-base.css"').replace('href="/premium.css?v=1.1.0"','href="/app-preview-premium.css"')
document=document.replace('<body class="premium">','<body class="premium demo-app"><div id="demo-scroll">')
document=document.replace('src="/hero.webp"','src="/assets/app-preview-hero.webp"')
document=re.sub(r'<form action="/sair".*?</form>','<span class="demo-label">Prévia</span>',document)
document=re.sub(r'<a id="guide-link".*?</a>','',document)
document=document.replace('<p id="result-count" class="result-count" aria-live="polite">A preparar as tuas fichas…</p>','<p id="result-count" class="result-count">Uma amostra da tua biblioteca</p>')
document=document.replace('role="status"','')
document=document.replace('</body>','</div><script id="preview-data" type="application/json">'+json.dumps(items,ensure_ascii=False).replace('<','\\u003c')+'</script><script src="/app-preview.js" defer></script></body>')
document=document.replace('</head>','<style>html,body{margin:0;height:100%;overflow:hidden}#demo-scroll{height:100%;overflow:hidden;scroll-behavior:auto}.demo-label{font-size:10px;color:#806b99;border:1px solid #e6dceb;padding:6px 10px;border-radius:20px}.top{min-height:74px}.welcome-strip{font-size:8px}.hero h1{font-size:30px}.demo-app .hero-art{height:190px}.demo-app .hero-illustration{height:190px}.collections{margin-bottom:28px}.demo-app .activity-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.activity a{pointer-events:none}.activity-desc{display:none}.demo-app .activity h3{font-size:12px}.demo-app .activity-bottom{display:none}.demo-app .preview{aspect-ratio:.95}.demo-app .activity-info{padding:10px}.demo-app .start{margin:35px 0}.demo-app .quick-stats{margin-bottom:32px}.demo-app .library{padding-top:4px}.demo-app .search-label,.demo-app .selects,.demo-app #more{display:none!important}.demo-app .tabs button{font-size:9px;padding:9px 6px}.demo-app .hero-actions{display:none}.demo-app .family-note{margin:25px 0}.demo-app #status{display:none}</style></head>')
(root/'app-preview.html').write_text(document,encoding='utf-8')
print('Prévia criada a partir da biblioteca real, sem PDFs nem acessos privados.')
