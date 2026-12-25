import csv,sys,sqlite3,collections as C
from pathlib import Path
p=Path(sys.argv[1])
rows=list(csv.DictReader(open(p/'results/final/expanded_items.csv',encoding='utf-8-sig')))
for ds in ['open','choice']:
 d=C.defaultdict(dict)
 for r in rows:
  if r['dataset']==ds:d[r['model'],r['id'],r['category']][r['method']]=(int(r['hit']),int(r['completed']))
 assert all(len(t)==4 for t in d.values())
 for cat in ['all']+sorted(set(t[2] for t in d)):
  z={k:t for k,t in d.items() if cat in ['all',k[2]]}
  a=['raw','A','B','AB']
  print(ds,cat,len(z),[sum(t[j][0] for t in z.values()) for j in a])
  if cat!='all':continue
  for j in a:
   print(j,'missing',sum(1-t[j][1] for t in z.values()))
  for x,y in [('raw','AB'),('B','AB'),('raw','A'),('raw','B')]:
   diff=C.Counter(); by=C.Counter()
   for (_,i,c),t in z.items():
    v=t[y][0]-t[x][0];diff[v]+=1;by[i]+=v
   print(x,y,diff,sorted(C.Counter(by.values()).items()))
  cm=[t for t in z.values() if all(v[1] for v in t.values())]
  print('complete',len(cm),[sum(t[j][0] for t in cm) for j in a])
c=sqlite3.connect((p/'cache/public/cases.sqlite').resolve().as_uri()+'?mode=ro',uri=True)
for v in c.execute("select id,delta,question,reference,substr(raw_answer,1,80),substr(joint_answer,1,80) from comparisons where model='gpt-6.2-sol' and dataset='LongMemEval fresh' and delta<>0 order by delta limit 9"):print(v)
