"""Check meaningful course requirements and cross-format numeric consistency."""
import hashlib
import json
from pathlib import Path
import posixpath
import re
import sys
import zipfile
import fitz
from lxml import etree as E

ROOT=Path(__file__).resolve().parents[1]
NS={'p':'http://schemas.openxmlformats.org/presentationml/2006/main',
    'a':'http://schemas.openxmlformats.org/drawingml/2006/main',
    'r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
    'c':'http://schemas.openxmlformats.org/drawingml/2006/chart'}

def check_report(relative_path, expected_text):
    report=fitz.open(ROOT/relative_path)
    assert len(report)==2,'Report exceeds the two-page requirement.'
    report_text='\n'.join(p.get_text() for p in report)
    for value in [*expected_text,'Mind the Gap','22671064','100%','45.7%','1/60','34/60','2601.12349v3']:
        assert value in report_text, f'Report missing {value}'
    assert not re.search(r'First Author|author@example|ReLER|Group 6|TODO|TBD',report_text)
    for page in report:
        assert abs(page.rect.width-595.28)<1 and abs(page.rect.height-841.89)<1
    return {'report_pages_including_references':len(report)}

def related_part(package, owner, relation):
    directory, name = posixpath.split(owner)
    links = E.fromstring(package.read(posixpath.join(directory, '_rels', name + '.rels')))
    target = next(link.get('Target') for link in links if link.get('Id') == relation)
    return target.lstrip('/') if target.startswith('/') else posixpath.normpath(posixpath.join(directory, target))


def title_metrics(shape, presentation):
    transform = shape.find('p:spPr/a:xfrm', NS)
    origin = transform.find('a:off', NS)
    extent = transform.find('a:ext', NS)
    geometry = [int(origin.get(k)) for k in ('x', 'y')] + [int(extent.get(k)) for k in ('cx', 'cy')]
    body = shape.find('p:txBody', NS)
    props = body.find('a:bodyPr', NS)
    # The schema supplies these insets when Office omits their explicit values.
    defaults = {'lIns': 91440, 'rIns': 91440, 'tIns': 45720, 'bIns': 45720}
    insets = [int(props.get(k, default)) for k, default in defaults.items()]
    styles = set()
    for para in body.findall('a:p', NS):
        level = int(para.find('a:pPr', NS).get('lvl', 0)) if para.find('a:pPr', NS) is not None else 0
        level_style = f'a:lvl{level + 1}pPr/a:defRPr'
        inherited = {}
        for wrapper in [presentation.find('p:defaultTextStyle', NS), body.find('a:lstStyle', NS)]:
            if wrapper is not None:
                for selector in ['a:defPPr/a:defRPr', level_style]:
                    prop = wrapper.find(selector, NS)
                    if prop is not None:
                        inherited.update(prop.attrib)
        para_style = para.find('a:pPr/a:defRPr', NS)
        if para_style is not None:
            inherited.update(para_style.attrib)
        runs = para.findall('a:r', NS)
        run_styles = [run.find('a:rPr', NS) for run in runs] if runs else [para.find('a:endParaRPr', NS)]
        for run_style in run_styles:
            effective = inherited.copy()
            if run_style is not None:
                effective.update(run_style.attrib)
            styles.add((int(effective['sz']), effective.get('b', '0') in ('true', '1')))
    return geometry + insets, styles


def check_english_titles(slides, notes, presentation, closing_page):
    with zipfile.ZipFile(ROOT/'assets/zjui-template.pptx') as template:
        reference_pres = E.fromstring(template.read('ppt/presentation.xml'))
        expected = {}
        for number, name in [(1, '文本框 13'), (3, '文本框 1')]:
            source = E.fromstring(template.read(f'ppt/slides/slide{number}.xml'))
            shape, = source.xpath('.//p:sp[p:nvSpPr/p:cNvPr[@name=$name]]', name=name, namespaces=NS)
            expected[number] = title_metrics(shape, reference_pres)
    for number, (slide, item) in enumerate(zip(slides, notes, strict=True), 1):
        if number == closing_page:  # Unmodified closing artwork from source slide 10.
            assert item['title'] == 'THANK YOU'
            continue
        matches = [shape for shape in slide.findall('.//p:sp', NS)
                   if ''.join(shape.xpath('p:txBody//a:t/text()', namespaces=NS)) == item['title']]
        assert len(matches) == 1, f'Slide {number}: missing or duplicate title.'
        actual, fonts = title_metrics(matches[0], presentation)
        target, target_fonts = expected[1 if number == 1 else 3]
        # Allow a hundredth of a point for PowerPoint unit conversion.
        assert all(abs(a-b) <= 127 for a, b in zip(actual, target, strict=True)), f'Slide {number}: title frame or insets differ from template.'
        assert fonts == target_fonts, f'Slide {number}: title size or weight differs from template.'


def check_opening_slices(slide, item):
    names = ['Observation phone', 'Planned tap', 'Call and outcome']
    assert [fig['name'] for fig in item['images']] == names
    reveals = [[name for name in group if name in names] for group in item['click_groups']]
    assert reveals == [['Planned tap'], ['Call and outcome']], 'Slide 2 must reveal the plan before the call.'
    pictures = slide.findall('.//p:pic', NS)
    frames = []
    for pic in pictures:
        xf = pic.find('p:spPr/a:xfrm', NS)
        off, ext = xf.find('a:off', NS), xf.find('a:ext', NS)
        frames.append((int(off.get('x')), int(off.get('y')), int(ext.get('cx')), int(ext.get('cy'))))
    left, top, _, height = frames[0]
    width = frames[-1][0] + frames[-1][2] - left
    previous = 0
    for fig, pic, (x, y, w, h) in zip(item['images'], pictures, frames, strict=True):
        lo, hi = [round(edge * 100000) for edge in fig['crop']]
        assert previous == lo < hi <= 100000, fig['name']
        previous = hi
        rect = pic.find('p:blipFill/a:srcRect', NS)
        assert rect is not None, fig['name']
        for side, margin in [('l', lo), ('r', 100000 - hi), ('t', 0), ('b', 0)]:
            assert abs(int(rect.get(side, 0)) - margin) <= 1, fig['name']
        # Native Office can round coordinates by 0.01 pt (127 EMU).
        assert abs(y - top) <= 127 and abs(h - height) <= 127, fig['name']
        assert abs(x - left - width * lo / 100000) <= 127, fig['name']
        assert abs(x + w - left - width * hi / 100000) <= 127, fig['name']
    assert previous == 100000, 'Slide 2 should show the complete illustration after two clicks.'


def check_presentation(language, deck_path, preview_path):
    notes_file = 'notes-en.json' if language == 'en' else 'notes.json'
    notes=json.loads((ROOT/'presentation'/notes_file).read_text(encoding='utf-8'))
    main_count = 8 if language == 'en' else 9
    hidden = [9, 10, 11] if language == 'en' else [10, 11]
    total = main_count + len(hidden)
    assert sum(s['seconds'] for s in notes['slides'][:main_count]) == 340
    assert all(s['seconds'] == 0 for s in notes['slides'][main_count:])
    deck = ROOT/deck_path
    z=zipfile.ZipFile(deck)
    pres=E.fromstring(z.read('ppt/presentation.xml'))
    ids=pres.find('p:sldIdLst',NS)
    assert len(ids) == len(notes['slides']) == total
    rels={r.get('Id'):r.get('Target') for r in E.fromstring(z.read('ppt/_rels/presentation.xml.rels'))}
    slide_parts=[posixpath.normpath(posixpath.join('ppt',rels[s.get('{'+NS['r']+'}id')])) for s in ids]
    xmls=[E.fromstring(z.read(n)) for n in slide_parts]
    assert [i for i,s in enumerate(xmls,1) if s.get('show')=='0'] == hidden
    images_verified = []
    manifest = json.loads((ROOT/'sources/source-manifest.json').read_text(encoding='utf-8'))
    paper_assets = {item['file']: item for item in manifest['presentation_paper_assets']}
    illustrations = {item['file']: item for item in manifest['presentation_illustrations']}
    illustration_images = {}
    figure1, figure2, table3, table4 = (9, 10, 5, 11) if language == 'en' else (2, 4, 6, 7)
    paper_images = {
        figure1: ['figure-1.png'],
        figure2: ['figure-2-task.png', 'figure-2-outcome.png'],
        table3: ['table-3.png'],
        table4: ['table-4.png'],
    }
    if language == 'en':
        illustration_images = {
            2: ['single-sequence.png'] * 3,
            3: ['gap.png'], 7: ['deletion-contexts.png'],
            4: ['multi-sequence.png', 'shopping-state.png', 'multi-sequence.png', 'multi-sequence.png'],
        }
        check_opening_slices(xmls[1], notes['slides'][1])
        assert not xmls[5].findall('.//p:pic', NS), 'Slide 6 should use editable task counts.'
    for page, (item, part, slide) in enumerate(zip(notes['slides'], slide_parts, xmls, strict=True), 1):
        expected = item.get('images', [])
        required = [('paper', name) for name in paper_images.get(page, [])]
        required += [('illustrations', name) for name in illustration_images.get(page, [])]
        actual = [(fig.get('folder', 'paper'), fig['file']) for fig in expected]
        assert actual == required, f'{language} slide {page}: expected images {required}.'
        if not expected:
            continue
        pictures = slide.findall('.//p:pic', NS)
        assert len(pictures) == len(expected), page
        for picture, figure in zip(pictures, expected, strict=True):
            prop = picture.find('./p:nvPicPr/p:cNvPr', NS)
            assert prop.get('name') == figure.get('name', figure['file']) and prop.get('descr') == figure['alt'], page
            relation = picture.find('.//a:blip', NS).get('{' + NS['r'] + '}embed')
            part_name = related_part(z, part, relation)
            folder = figure.get('folder', 'paper')
            asset = posixpath.join('assets', folder, figure['file'])
            entry = (paper_assets if folder == 'paper' else illustrations)[asset]
            assert entry.get('language', language) == language, asset
            assert entry.get('slide_' + language, entry['slide']) == page, asset
            digest = hashlib.sha256((ROOT/asset).read_bytes()).hexdigest()
            if folder == 'paper':
                assert digest == entry['sha256'], asset
            assert hashlib.sha256(z.read(part_name)).hexdigest() == digest, asset
        images_verified.append(page)
    for table_page in [table3, table4]:
        assert xmls[table_page - 1].find('.//c:chart', NS) is None, table_page
    text='\n'.join(''.join(s.itertext()) for s in xmls)
    for value in ['22671064','100%','45.7%','1/60','34/60']:
        assert value in text,f'PPT missing {value}'
    assert notes['slides'][0]['title'] in text
    if language == 'en':
        check_english_titles(xmls, notes['slides'], pres, main_count)
        for part in xmls[1:]:
            assert not re.search(r'[\u3400-\u9fff]', ' '.join(part.xpath('.//a:t/text()', namespaces=NS)))
    notes_parts=[n for n in z.namelist() if re.fullmatch(r'ppt/notesSlides/notesSlide\d+\.xml',n)]
    assert len(notes_parts) == total
    for page, (slide_part, item) in enumerate(zip(slide_parts, notes['slides'], strict=True), 1):
        directory, name = posixpath.split(slide_part)
        links = E.fromstring(z.read(posixpath.join(directory, '_rels', name + '.rels')))
        rel, = [entry for entry in links if entry.get('Type').endswith('/notesSlide')]
        note = E.fromstring(z.read(related_part(z, slide_part, rel.get('Id'))))
        body, = note.xpath('.//p:sp[p:nvSpPr/p:nvPr/p:ph[@type="body"]]/p:txBody', namespaces=NS)
        paragraphs = [''.join(p.xpath('.//a:t/text()', namespaces=NS)) for p in body.findall('a:p', NS)]
        embedded = '\n'.join(paragraphs)
        assert item['speech'] in embedded, f'Slide {page}: missing or misplaced speaker notes.'
        assert all(source in embedded for source in item['sources']), f'Slide {page}: missing source.'
        if language == 'en':
            lines = item['speech'].splitlines()
            assert lines and len(lines) % 2 == 0, f'Slide {page}: incomplete translation.'
            for en, zh in zip(lines[::2], lines[1::2], strict=True):
                assert en and not re.search(r'[\u3400-\u9fff]', en) and re.search(r'[\u3400-\u9fff]', zh), page
    preview=fitz.open(ROOT/preview_path)
    assert len(preview) == total
    native=json.loads((ROOT/'.build'/language/'native-check.json').read_text(encoding='utf-8'))
    assert native['opened'] and native['final_file_opened_read_only'] and not native['text_fit_findings']
    assert native['paper_image_slides'] == images_verified
    assert native['final_file_sha256'] == hashlib.sha256(deck.read_bytes()).hexdigest()
    return {
        'total_slides':len(ids),'main_slides':main_count,'hidden_backup_slides':hidden,
        'planned_main_seconds':340,'buffer_seconds':20,
        'paper_image_slides':sorted(paper_images),
        'illustration_slides':sorted(illustration_images),
        'embedded_paper_assets_match_crops':True,
        'all_speaker_notes_embedded':True,'native_powerpoint_opened':True,
        'preview_pages':len(preview),'status':'passed'
    }

def main():
    results = {
        'en': {**check_report('submission/report.pdf', ['Jiahao Jiang','References','Proposed defense']),
               **check_presentation('en','submission/presentation.pptx','review/presentation-preview-en.pdf')},
        'zh': {**check_report('review/report-zh.pdf', ['蒋佳豪','参考文献','防护与验证建议']),
               **check_presentation('zh','review/presentation-zh.pptx','review/presentation-preview.pdf')},
    }
    (ROOT/'.build/course-check.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
    print('Course checks passed for both languages. Two-page reports, 8+3 English slides, 9+2 Chinese slides, 340-second talks.')

if __name__=='__main__':
    if hasattr(sys.stdout,'reconfigure'):sys.stdout.reconfigure(encoding='utf-8')
    main()
