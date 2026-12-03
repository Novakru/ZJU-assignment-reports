"""Add presenter notes and verify/export the deck with installed PowerPoint."""
import argparse
import hashlib
import json
from pathlib import Path
import sys
import win32com.client

ROOT = Path(__file__).resolve().parents[1]
MESSAGE_ICON = '图片 17'
MESSAGE_FRAME = (439.4, 139.05, 38.95, 38.95)  # User's WPS placement in points.


def click_effects(item):
    # Each group starts on a page click (1); its other shapes appear together (2).
    for group in item.get('click_groups', []):
        for index, name in enumerate(group):
            yield name, 1 if index == 0 else 2


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', default='.build/finalized/presentation-checked.pptx')
    parser.add_argument('--output', default='.build/presentation-native.pptx')
    parser.add_argument('--render-dir', default='review/previews')
    parser.add_argument('--pdf', default='review/presentation-preview.pdf')
    parser.add_argument('--render-only',action='store_true')
    parser.add_argument('--language', choices=['zh', 'en'], default='zh')
    args = parser.parse_args()
    english = args.language == 'en'
    notes_file = 'notes-en.json' if english else 'notes.json'
    notes = json.loads((ROOT/'presentation'/notes_file).read_text(encoding='utf-8'))
    if english:
        groups = notes['slides'][1]['click_groups']
        assert len(groups) == 2 and all(groups) and MESSAGE_ICON in groups[0]
    report_path = ROOT/'.build'/args.language/'native-check.json'
    report_path.parent.mkdir(parents=True, exist_ok=True)
    source = (ROOT/args.input).resolve()
    dest = (ROOT/args.output).resolve()
    images = (ROOT/args.render_dir).resolve()
    pdf = (ROOT/args.pdf).resolve()
    for directory in [dest.parent, images, pdf.parent]:
        directory.mkdir(parents=True,exist_ok=True)
    app = win32com.client.DispatchEx('PowerPoint.Application')
    pres = None
    findings = []
    try:
        # WithWindow=False avoids displaying an application window.
        pres = app.Presentations.Open(str(source),bool(args.render_only),False,False)
        if pres.Slides.Count != len(notes['slides']):
            raise RuntimeError('Unexpected slide count in native PowerPoint.')
        if args.render_only:
            pres.Export(str(images),'PNG',1600,900)
            print_range=pres.PrintOptions.Ranges.Add(1,pres.Slides.Count)
            pres.ExportAsFixedFormat(str(pdf),2,1,False,1,1,True,print_range,1)
            checked_images = []
            for n, item in enumerate(notes['slides'], 1):
                slide = pres.Slides(n)
                has_icon = english and n == 2
                if has_icon:
                    icon = slide.Shapes.Item(MESSAGE_ICON)
                    frame = (icon.Left, icon.Top, icon.Width, icon.Height)
                    assert all(abs(a-b) < 0.01 for a, b in zip(frame, MESSAGE_FRAME, strict=True)), frame
                expected = item.get('images')
                if expected:
                    pictures = [(s.Name, s.AlternativeText) for s in slide.Shapes
                                if s.Type == 13 and not (has_icon and s.Name == MESSAGE_ICON)]
                    assert pictures == [(fig['file'], fig['alt']) for fig in expected], (n, pictures)
                    checked_images.append(n)
                if effects := list(click_effects(item)):
                    sequence = slide.TimeLine.MainSequence
                    assert sequence.Count == len(effects), f'Slide {n}: wrong animation count.'
                    for index, (name, trigger) in enumerate(effects, 1):
                        effect = sequence.Item(index)
                        assert effect.Shape.Name == name and effect.EffectType == 1
                        assert effect.Timing.TriggerType == trigger
            report=json.loads(report_path.read_text(encoding='utf-8'))
            report.update({'final_file_opened_read_only':True,
                           'final_file_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),
                           'paper_image_slides':checked_images})
            report_path.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
            print('Final PPTX opened read-only; source images verified and all slides exported.')
            return
        for i, item in enumerate(notes['slides'],1):
            slide = pres.Slides(i)
            if figures := item.get('images'):
                pictures = [shape for shape in slide.Shapes if shape.Type == 13]
                assert len(pictures) == len(figures), f'Unexpected picture count on slide {i}.'
                for picture, figure in zip(pictures, figures, strict=True):
                    picture.Name = figure['file']
                    picture.AlternativeText = figure['alt']
            if english and i == 2:
                icon = slide.Shapes.AddPicture(str(ROOT/'assets/message.svg'), False, True, *MESSAGE_FRAME)
                icon.Name = MESSAGE_ICON
                icon.AlternativeText = '信息'
            for name, trigger in click_effects(item):
                slide.TimeLine.MainSequence.AddEffect(slide.Shapes.Item(name), 1, 0, trigger)
            slide.SlideShowTransition.Hidden = bool(item.get('hidden',False))
            slide.SlideShowTransition.AdvanceOnClick = True
            slide.SlideShowTransition.AdvanceOnTime = False
            slide.SlideShowTransition.AdvanceTime = item['seconds']
            timing = (f"Suggested time: {item['seconds']} seconds" if english
                      else f"建议时长：{item['seconds']}秒")
            source_label = 'Sources' if english else '来源（不朗读）'
            speech = item['speech'].replace('\r\n', '\n').replace('\n', '\r')
            note = '\r\r'.join([timing, speech, source_label + '\r' + '\r'.join(item['sources'])])
            body = None
            for shape in slide.NotesPage.Shapes:
                try:
                    if shape.Type == 14 and shape.PlaceholderFormat.Type == 2:
                        body = shape
                        break
                except Exception:
                    pass
            if body is None:
                raise RuntimeError(f'Missing notes body on slide {i}.')
            body.TextFrame.TextRange.Text = note
            # Native text bounds provide a useful fit check, separate from the
            # structural OOXML validator. The supplied cover/closing are retained.
            if i not in {1,9}:
                for shape in slide.Shapes:
                    if shape.HasTextFrame and shape.TextFrame.HasText:
                        measured = shape.TextFrame2.TextRange
                        if measured.BoundHeight > shape.Height + 3:
                            findings.append({'slide':i,'shape':shape.Name,
                                             'height':round(shape.Height,2),
                                             'text_height':round(measured.BoundHeight,2)})
        pres.BuiltInDocumentProperties('Title').Value = notes['slides'][0]['title']
        pres.BuiltInDocumentProperties('Author').Value = 'Jiahao Jiang' if english else 'Jiahao Jiang / 蒋佳豪'
        pres.BuiltInDocumentProperties('Subject').Value = 'Trustworthy Artificial Intelligence, ZJUI, 22671064'
        pres.SaveAs(str(dest),24)  # ppSaveAsOpenXMLPresentation
        report = {'application':'Microsoft PowerPoint','version':str(app.Version),
                  'opened':True,'slide_count':pres.Slides.Count,
                  'hidden_slides':[i for i,s in enumerate(notes['slides'],1) if s.get('hidden')],
                  'main_speech_seconds':sum(s['seconds'] for s in notes['slides']),
                  'text_fit_findings':findings,'preview_includes_hidden_slides':True}
        report_path.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
        if findings:
            raise RuntimeError(f'Native text-fit findings: {findings}')
        print(f'PowerPoint {app.Version}: saved notes for all {pres.Slides.Count} slides.')
    finally:
        if pres is not None:
            pres.Close()
        app.Quit()

if __name__ == '__main__':
    if hasattr(sys.stdout,'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    main()
