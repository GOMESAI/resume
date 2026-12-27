import pathlib, re, html, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, HRFlowable, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
base = pathlib.Path(__file__).resolve().parent
NAVY = HexColor('#123a5c')
def styles():
    return {
 'h1': ParagraphStyle('h1', fontName='Helvetica-Bold', fontSize=19, leading=22, textColor=NAVY, spaceAfter=4),
 'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=9, leading=12, spaceAfter=2),
 'h2': ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=11, leading=14, textColor=NAVY, spaceBefore=12, spaceAfter=3),
 'h3': ParagraphStyle('h3', fontName='Helvetica-Bold', fontSize=9.5, leading=12, spaceBefore=7, spaceAfter=2),
 'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.2, leading=12.6, alignment=TA_LEFT, spaceAfter=4),
 'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=9.2, leading=12.6, leftIndent=12, bulletIndent=3, spaceAfter=3),
 'foot': ParagraphStyle('foot', fontName='Helvetica-Oblique', fontSize=8.5, leading=11, spaceBefore=6),
 }
def fmt(t):
    t = html.escape(t); return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
def build(md, out):
    st = styles(); blocks = []; cur = []
    def flush():
        if cur: blocks.append(list(cur)); cur.clear()
    for raw in md.read_text().splitlines():
        line = raw.strip()
        if not line: continue
        if line.startswith('# '): cur.append(Paragraph(fmt(line[2:]), st['h1']))
        elif line.startswith('## '):
            flush()
            cur.append(Paragraph(fmt(line[3:]), st['h2'])); cur.append(HRFlowable(width='100%', thickness=0.7, color=NAVY, spaceAfter=5))
        elif line.startswith('### '): cur.append(Paragraph(fmt(line[4:]), st['h3']))
        elif line.startswith('- '): cur.append(Paragraph(fmt(line[2:]), st['bullet'], bulletText='•'))
        elif line.startswith('*') and line.endswith('*'): cur.append(Paragraph(fmt(line.strip('*')), st['foot']))
        elif line.startswith('**') or '@' in line: cur.append(Paragraph(fmt(line), st['meta']))
        else: cur.append(Paragraph(fmt(line), st['body']))
    flush(); story = []
    for b in blocks:
        if len(b) <= 6: story.append(KeepTogether(b))
        else: story.append(KeepTogether(b[:3])); story.extend(b[3:])
    SimpleDocTemplate(str(out), pagesize=A4, leftMargin=17*mm, rightMargin=17*mm, topMargin=15*mm, bottomMargin=15*mm, title='Gabriel Gomes da Silva').build(story)
build(base/'curriculo-pt-br.md', base/'assets/curriculo-pt-br.pdf')
build(base/'resume-en.md', base/'assets/resume-en.pdf')
print('done')
