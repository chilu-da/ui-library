import json,re
from pathlib import Path
from draw import D
root=Path(__file__).resolve().parent
cats=[];items=[];figs=[];books=[]
def slug(s):return re.sub('[^a-z0-9]+','-',s.lower()).strip('-')
for l in (root/'catalog.txt').read_text().splitlines():
 if not l.strip():continue
 if l.startswith('# '):
  cats.append(l[2:].split('|'));continue
 name,desc,k=l.split('|')
 kind,_,p=k.partition(':')
 d=D();d.draw(kind,p,name)
 if d.svg not in figs:figs.append(d.svg)
 items.append([name,desc,len(cats)-1,figs.index(d.svg),kind,p])
for l in (root/'collections.txt').read_text().splitlines():
 if l.startswith('# '):books.append([*l[2:].split('|'),[]])
 elif l.strip():
  group,names=l.split('|')
  books[-1][-1].append([group,names.split(', ')])
assert len(set(slug(i[0]) for i in items))==len(items)==905 and len(cats)==37
with (root.parent/'public/data.js').open('w') as file:
 for key,val in [('categories',cats),('entries',items),('books',books),('figures',figs)]:
  file.write('export const '+key+'='+json.dumps(val,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(items),len(figs))
