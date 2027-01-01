import pathlib, re, shutil, textwrap
base = pathlib.Path(__file__).resolve().parent

def esc(t):
    raw = t.encode("cp1252", "replace")
    out = []
    for byte in raw:
        ch = chr(byte)
        if ch in "()\\":
            out.append("\\" + ch)
        elif 32 <= byte < 127:
            out.append(ch)
        else:
            out.append("\\%03o" % byte)
    return "".join(out)

def clean(t):
    return t.replace("**", "").strip()

def lines(md):
    items = []
    for raw in md.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("# "):
            items.append(("F2", 19, 24, clean(line[2:])))
        elif line.startswith("## "):
            items.append(("F2", 11.5, 18, clean(line[3:]))); items.append(("HR", 0, 7, ""))
        elif line.startswith("### "):
            items.append(("F2", 9.8, 15, clean(line[4:])))
        elif line.startswith("- "):
            for i, part in enumerate(textwrap.wrap(clean(line[2:]), 104)):
                items.append(("F1", 9.2, 12.6, ("\u2022 " if i == 0 else "  ") + part))
        elif line.startswith("**") and line.endswith("**"):
            items.append(("F2", 9.5, 13, clean(line)))
        elif line.startswith("*") and line.endswith("*"):
            items.append(("F3", 8.5, 12, clean(line.strip("*"))))
        else:
            for part in textwrap.wrap(clean(line), 108):
                items.append(("F1", 9.2, 12.6, part))
    return items

def build(md, out):
    pages, page, y = [], [], 800
    items = lines(md)
    for idx, (font, size, leading, text) in enumerate(items):
        need = leading
        if font == "F2" and size >= 11:
            need += sum(it[2] for it in items[idx + 1:idx + 4])
        if y - need < 48:
            pages.append(page); page, y = [], 800
        y -= leading
        if font == "HR":
            page.append("0.07 0.23 0.36 RG 0.7 w 48 %.1f m 547 %.1f l S" % (y + 4, y + 4))
        else:
            page.append("BT /%s %.1f Tf 0.07 0.23 0.36 rg 48 %.1f Td (%s) Tj ET" % (font, size, y, esc(text)))
    pages.append(page)
    objects = []
    def add(body):
        objects.append(body.encode("ascii")); return len(objects)
    font1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    font2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
    font3 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>")
    page_ids = []
    for page in pages:
        stream = "\n".join(page)
        content = add("<< /Length %d >>\nstream\n%s\nendstream" % (len(stream.encode("ascii")), stream))
        page_ids.append(add("<< /Type /Page /Parent PAGES /MediaBox [0 0 595 842] /Resources << /Font << /F1 %d 0 R /F2 %d 0 R /F3 %d 0 R >> >> /Contents %d 0 R >>" % (font1, font2, font3, content)))
    pages_id = add("<< /Type /Pages /Kids [%s] /Count %d >>" % (" ".join("%d 0 R" % i for i in page_ids), len(page_ids)))
    info = add("<< /Title (Gabriel Gomes da Silva) >>")
    catalog = add("<< /Type /Catalog /Pages %d 0 R >>" % pages_id)
    objects = [o.replace(b"PAGES", ("%d 0 R" % pages_id).encode()) for o in objects]
    pdf = bytearray(b"%PDF-1.4\n")
    offsets = []
    for i, body in enumerate(objects, 1):
        offsets.append(len(pdf))
        pdf += ("%d 0 obj\n" % i).encode() + body + b"\nendobj\n"
    xref = len(pdf)
    pdf += ("xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1)).encode()
    for off in offsets:
        pdf += ("%010d 00000 n \n" % off).encode()
    pdf += ("trailer\n<< /Size %d /Root %d 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objects) + 1, catalog, info, xref)).encode()
    assert all(byte < 128 for byte in pdf)
    out.write_bytes(bytes(pdf))

build(base / "curriculo-pt-br.md", base / "assets/curriculo-pt-br.pdf")
build(base / "resume-en.md", base / "assets/resume-en.pdf")
shutil.copy(base / "assets/curriculo-pt-br.pdf", base / "curriculo-pt-br.pdf")
shutil.copy(base / "assets/resume-en.pdf", base / "resume-en.pdf")
print("done")
