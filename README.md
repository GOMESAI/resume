# Gabriel Gomes da Silva — Bilingual Interactive Resume

Static GitHub Pages resume site (PT-BR / EN) with A4 PDF resumes. Focus: data engineering (health data is the proof domain, not the destination).

Current content reflects the SIH/SUS Pediatric Observatory v5.7.0: 132/132 monthly DATASUS/SIH-SUS files (2015–2025), ages 0–17, three niches (A: child and adolescent mental health, Montes Claros/MG; B: pediatric scorpionism, Minas Gerais; C: pediatric COVID-19, Minas Gerais), 194 Pytest checks, 7/7 CI gates, 218 SHA-256 artifacts, and <5 small-cell suppression with anti-differencing protection (LGPD/ECA). External validation is in progress. It also includes the DIO Python/Trello agent project delivered on 2026-12-26 (certificate AKGEEWHH).

## Files
- `index.html` — bilingual interactive resume interface (PT-BR / EN)
- `styles.css` — responsive visual design
- `script.js` — language switcher and PDF viewer controller
- `assets/curriculo-pt-br.pdf` — Portuguese A4 resume
- `assets/resume-en.pdf` — English A4 resume
- `curriculo-pt-br.md` / `resume-en.md` — resume sources (certificates/courses mirror LinkedIn)
- `genpdf.py` — regenerates both PDFs from the Markdown sources; GitHub Actions runs it on source changes and commits the rebuilt PDFs
- `curriculo-pt-br.pdf` / `resume-en.pdf` — root copies of the A4 resumes for direct attachment

It also links only the public showcase of the HUCF/Unimontes Study Agent educational PWA (pre-edital pilot, independent project): https://github.com/GOMESAI/hucf-unimontes-study-agent-showcase

Updated 2027-01-01.
