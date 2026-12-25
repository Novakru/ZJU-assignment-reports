"""Read archived results, validate the paired panels and write the plot inputs."""
from pathlib import Path
from collections import defaultdict
import sys, json, csv, sqlite3
from scipy.cluster.hierarchy import linkage, leaves_list

base, summary = map(Path,sys.argv[1:3])
out=Path(__file__).resolve().parent/'data'
out.mkdir(exist_ok=True)
def dump(filename, header, values):
    with (out/(filename+'.csv')).open('w',encoding='utf-8',newline='') as file:
        w=csv.writer(file,lineterminator='\n')
        w.writerow(header.split())
        w.writerows(values)
def read(src):
    with src.open(encoding='utf-8-sig') as f:
        return list(csv.DictReader(f))

conn=sqlite3.connect((base/'cache/public/cases.sqlite').resolve().as_uri()+'?mode=ro',uri=True)
methods=['raw','A','B','AB']
labels=['Dense','Linked dense','Hybrid','Linked hybrid']
E=defaultdict(dict)
for q,m,z in conn.execute('SELECT id,method,fragments FROM evidence'):
    E[q][m]=json.loads(z)
diagnostic=[q for (q,) in conn.execute("SELECT id FROM questions WHERE dataset='LongMemEval diagnostic' ORDER BY id")]
assert len(diagnostic)==100 and all(len(E[q][m])==10 for q in diagnostic for m in methods)
assert set(['945e3d21','0db4c65d'])<=set(diagnostic)
trace=read(summary/'trace.csv')
for row in trace:
    assert E['945e3d21'][row['method']][int(row['rank'])-1]['position']==int(row['position'])
dump('trace','method rank turn group exact',[(i+1,k+1,v['position'],{'08-11':1,'11-30':2}.get(v['reported'][5:10],0),int(v['position'] in (46,189))) for i,m in enumerate(methods) for k,v in enumerate(E['945e3d21'][m])])
rows=[]
for i,m in enumerate(methods):
    for k in range(1,11):
        Z=[E[q][m][:k] for q in diagnostic]
        book=len({z['position'] for z in E['0db4c65d'][m][:k]})
        duplicates=sum(k-len({z['position'] for z in r}) for r in Z)/100
        dates=sum(len({z['reported'][:10] for z in r}) for r in Z)/100
        gold=sum(sum(int(z['from_gold_session']) for z in r) for r in Z)/k
        rows.append([i+1,k,book,duplicates,dates,gold])
dump('coverage','method rank book_turns repeated dates reference_pct',rows)
dump('users','index change',sorted([(int(v['group'][1:]),round(100*float(v['difference']),4)) for v in read(summary/'users.csv')],key=lambda p:p[1]))
panels=defaultdict(lambda: defaultdict(dict))
categories=defaultdict(list)
for r in read(base/'results/final/expanded_items.csv'):
    key=(r['dataset'],r['model'])
    panels[key][r['id']][r['method']]=int(r['hit'])
    if r['method']=='raw' and key[0]=='choice':
        categories[r['category']].append((key,r['id']))
assert sum(len(p) for p in panels.values())==1551 and all(len(a)==4 for p in panels.values() for a in p.values())
models=sorted({m for d,m in panels},key=lambda m:(('choice',m) not in panels,m))
names=['DeepSeek V4 Flash','DeepSeek V4.1 Flash','Kimi K2.6','Llama 4 Maverick','GPT-4o mini','GPT-6 Luna','GPT-6.2 Sol','GLM 5.3 Flash','Gemini 4 Hydrogen']
assert [m.split('-')[0].lower() for m in models]==['deepseek','deepseek','kimi','llama','gpt','gpt','gpt','glm','gemini']
print(models)
dump('key','model name',zip(models,names))
scores=[];switch=[]
for name in models:
    accuracy=[];counts=[]
    for ds in ('open','choice'):
        z=list(panels.get((ds,name),{}).values())
        accuracy.extend([sum(v[m] for v in z)*100/len(z) if z else 'NaN' for m in methods])
        counts.extend([sum(v['AB']-v['B']==d for v in z) if z else 'NaN' for d in (1,-1)])
    scores.append(accuracy);switch.append(counts)
dump('accuracy','dense linked_dense hybrid linked_hybrid choice_dense choice_linked_dense choice_hybrid choice_linked_hybrid',scores)
dump('changes','open_fixed open_lost choice_fixed choice_lost',switch)
assert [sum(s[c] for s in switch if s[c]!='NaN') for c in range(4)]==[49,17,36,32]
Z=linkage([x[:2] for x in switch],method='average',metric='euclidean',optimal_ordering=True)
dump('tree','child1 child2 height weight',Z)
dump('order','index',[[i+1] for i in leaves_list(Z)])
choice=[panels['choice',m] for m in models[:7]]
g=defaultdict(list)
for q in sorted(choice[0]):
    h=sum(p[q]['B'] for p in choice)
    g[h].append(sum(p[q]['AB'] for p in choice)-h)
assert sum(map(sum,g.values()))==4
dump('profile','baseline n mean minimum maximum',[(h,len(z),sum(z)/len(z),min(z),max(z)) for h,z in sorted(g.items())])
cats=['track_full_preference_evolution','provide_preference_aligned_recommendations','recalling_the_reasons_behind_previous_updates','suggest_new_ideas','generalizing_to_new_scenarios','recalling_facts_mentioned_by_the_user','recall_user_shared_facts']
assert set(cats)==set(categories)
dump('categories','pairs net',[(len(categories[c]),sum(panels[p][q]['AB']-panels[p][q]['raw'] for p,q in categories[c])) for c in cats])
cases=[];totals=[]
for j,q in enumerate(['gpt4_59149c77','9ea5eabc']):
    hits=dict(conn.execute("SELECT method,sum(hit) FROM answers WHERE id=? GROUP BY method",(q,)))
    totals.append([hits[m] for m in methods])
    for i,m in enumerate(methods):
        cases.extend((j+1,i+1,k+1,v['position']) for k,v in enumerate(E[q][m]))
dump('cases','example method excerpt turn',cases)
dump('casecounts','dense linked_dense hybrid linked_hybrid',totals)
stats={z['method']:z for z in read(summary/'open_summary.csv') if z['sample']=='fresh' and z['category']=='all'}
dump('control','tokens hits',[(stats[m]['tokens'],stats[m]['hits']) for m in ('S','raw','SC','SD12','SD','D')])
print('verified 6204 responses and 400 diagnostic lists')
