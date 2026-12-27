const translations = {
  pt: {
    eyebrow: "CURRÍCULO PROFISSIONAL · PORTFÓLIO",
    role: "Estudante de ADS · Engenharia de Dados em Saúde · Avaliador de IA · Técnico em Enfermagem",
    intro: "Técnico de enfermagem do SUS há mais de 8 anos, estudante de ADS e autor de um observatório público de dados hospitalares pediátricos (DATASUS/SIH-SUS).",
    download: "Baixar currículo PDF", years: "anos em saúde", ai: "avaliação e agentes",
    data: "testes Pytest · 132/132 meses SIH/SUS", degree: "graduação em andamento",
    profile: "PERFIL", focus: "Áreas de atuação",
    f1: "Engenharia de dados (Python, Pandas, SQL)", f2: "SQLite Star Schema & Power BI (DAX / M)",
    f3: "Avaliação de modelos de IA por rubricas", f4: "Agentes em Python (Google ADK & Trello)",
    f5: "Testes Pytest (194) e gates de CI (7/7)", f6: "Privacidade: supressão de células <5 anti-diferenciação (LGPD/ECA)",
    connect: "CONECTE-SE", document: "DOCUMENTO OFICIAL",
    viewerTitle: "Visualização do currículo", open: "Abrir em nova aba ↗",
    note: "O documento permanece em PDF A4 atualizado. Use os controles do visualizador para ampliar, imprimir ou navegar.",
    footer: "Currículo bilíngue · Documento PDF A4 atualizado"
  },
  en: {
    eyebrow: "PROFESSIONAL RESUME · PORTFOLIO",
    role: "Systems Analysis Student · Healthcare Data Engineering · AI Evaluator · Nursing Technician",
    intro: "SUS nursing technician for 8+ years, Systems Analysis student, and author of a public pediatric hospital data observatory (DATASUS/SIH-SUS).",
    download: "Download resume PDF", years: "years in healthcare", ai: "AI evaluation & agents",
    data: "Pytest checks · 132/132 SIH/SUS months", degree: "degree in progress",
    profile: "PROFILE", focus: "Areas of focus",
    f1: "Data engineering (Python, Pandas, SQL)", f2: "SQLite Star Schema & Power BI (DAX / M)",
    f3: "Rubric-based AI model evaluation", f4: "Python AI agents (Google ADK & Trello)",
    f5: "Pytest checks (194) and CI gates (7/7)", f6: "Privacy: <5 small-cell suppression, anti-differencing (LGPD/ECA)",
    connect: "CONNECT", document: "OFFICIAL DOCUMENT",
    viewerTitle: "Resume preview", open: "Open in new tab ↗",
    note: "The document remains an updated A4 PDF. Use the viewer controls to zoom, print, or navigate.",
    footer: "Bilingual resume · Updated A4 PDF preserved"
  }
};
const files = { pt: "assets/curriculo-pt-br.pdf", en: "assets/resume-en.pdf" };
const names = { pt: "curriculo-pt-br.pdf", en: "resume-en.pdf" };
function setLanguage(lang) {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll(".lang").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const file = files[lang];
  document.getElementById("pdfViewer").src = file + "#toolbar=1&navpanes=0&view=FitH";
  document.getElementById("download").href = file;
  document.getElementById("openPdf").href = file;
  document.getElementById("fileName").textContent = names[lang];
  document.getElementById("download").setAttribute("download", names[lang]);
  localStorage.setItem("resume-language", lang);
}
document.querySelectorAll(".lang").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
document.getElementById("year").textContent = new Date().getFullYear();
const saved = localStorage.getItem("resume-language");
setLanguage(saved === "en" ? "en" : "pt");
