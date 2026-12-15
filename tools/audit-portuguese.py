from html.parser import HTMLParser
from pathlib import Path
import re
class Visible(HTMLParser):
    def __init__(self): super().__init__(); self.skip=0; self.parts=[]
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style'): self.skip+=1
    def handle_endtag(self,tag):
        if tag in ('script','style'): self.skip=max(0,self.skip-1)
    def handle_data(self,text):
        if not self.skip and text.strip(): self.parts.append(text.strip())
for name in ['index.html','version-2.html','app-preview.html']:
    parser=Visible();parser.feed(Path(name).read_text(encoding='utf-8'));text=' '.join(parser.parts)
    terms=r'\b(?:celular|tela|telas|baixar|baixe|acesse|acessar|cadastro|usuário|senha|você|vocês|fazendo|aprendendo|brincando|melhorando|estimulando|desenvolvendo|recepção|bebê|contato|econômico)\b|R\$|\bPix\b|\bboleto\b'
    print(name,':',re.findall(terms,text,re.I))


