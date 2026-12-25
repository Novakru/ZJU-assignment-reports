"""Bind MATLAB label positions to embedded fonts and export vector pages."""
import sys,json,os,re
from pathlib import Path
import fitz
from fontTools.ttLib import TTFont
from functools import lru_cache
folder=Path(sys.argv[1])
final=folder/'final'
final.mkdir(exist_ok=True)
@lru_cache(None)
def load(face,bold):
    if face=='Source':
        stem='SourceSansPro-'+('Semibold' if bold else 'Regular')+'.ttf'
    else:
        stem='DejaVuSans'+('-Bold' if bold else '')+'.ttf'
    options=[Path('fonts')/stem,Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'/stem,Path('/usr/share/fonts/truetype/dejavu')/stem]
    if not any(p.exists() for p in options):
        import matplotlib
        options.append(Path(matplotlib.get_data_path())/'fonts'/'ttf'/stem)
    path=next(p for p in options if p.exists())
    f=fitz.Font(fontfile=str(path));ft=TTFont(path)
    os2=ft['OS/2'];h=ft['head'].unitsPerEm
    cap=(os2.sCapHeight if hasattr(os2,'sCapHeight') else ft['glyf']['H'].yMax)/h
    return f,cap,str(path)
names=['trace','architecture','people','readers','categories','switches','cases','control']
allfig=fitz.open()
for stem in names:
    if not (folder/(stem+'.json')).exists():continue
    desc=json.loads((folder/(stem+'.json')).read_text(encoding='utf-8-sig'))
    doc=fitz.open(folder/(stem+'.pdf'))
    page=doc[0];W,H=desc['width'],desc['height']
    assert abs(page.rect.width-W)<=1.1 and abs(page.rect.height-H)<=1.1,(page.rect,W,H)
    boxes=[]
    for x,y,txt,size,align,col,bold,ang in desc['labels']:
        f,cap,path=load(desc['font'],bool(bold))
        key='FType'+str(int(bold))
        assert all(f.has_glyph(ord(c)) for c in txt),txt
        if not isinstance(col,str):rgb=col
        else:rgb=tuple(int(col[i:i+2],16)/255 for i in (1,3,5))
        width=f.text_length(txt,fontsize=size)
        d={'c':.5,'r':1,'l':0}[align]*width
        a=cap*size/2
        if ang==0:
            pos=(x-d,y+a)
            b=fitz.Rect(x-d,y-a,x-d+width,y+a)
        else:
            pos=(x+a,y+d)
            b=fitz.Rect(x-a,y+d-width,x+a,y+d)
        if not page.rect.contains(b):print(stem,'margin',txt,tuple(round(c,1) for c in b))
        for prev,r in boxes:
            inter=r&b
            if inter.get_area()>1.5:print(stem,'overlap',txt,prev,round(inter.get_area(),1))
        boxes.append((txt,b))
        page.insert_text(pos,txt,fontname=key,fontfile=path,fontsize=size,color=rgb,rotate=ang)
    doc.set_metadata({'title':stem.title(),'creator':'MATLAB'})
    doc.subset_fonts()
    doc.save(final/(stem+'.pdf'),garbage=4,deflate=True)
    doc.close()
    doc=fitz.open(final/(stem+'.pdf'));page=doc[0]
    page.get_pixmap(matrix=fitz.Matrix(3,3)).save(final/(stem+'.png'))
    page.get_pixmap(matrix=fitz.Matrix(1.8,1.8)).save(folder/(stem+'.png'))
    (final/(stem+'.svg')).write_text(page.get_svg_image(text_as_path=True),encoding='utf-8')
    allfig.insert_pdf(doc)
    print(stem, '%.1f pt minimum'%min(float(v[3]) for v in desc['labels']),len(page.get_images()),'images')
allfig.save(final/'Figures.pdf',garbage=4,deflate=True)
