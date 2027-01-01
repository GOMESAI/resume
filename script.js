const translations = {
  pt: {
    eyebrow: "CURRÍCULO PROFISSIONAL · PORTFÓLIO",
    role: "Estudante de ADS · Engenharia de Dados · Avaliação de IA e tradução pt-BR",
    intro: "Trabalhei por mais de 8 anos como técnico de enfermagem, nas redes pública e privada de saúde, muitas vezes ao mesmo tempo. Hoje sou servidor público efetivo no Hospital Universitário Clemente de Faria (HUCF), em Montes Claros/MG. Estudo ADS e construo pipelines de dados — o Observatório Pediátrico de Internações SIH/SUS, meu principal trabalho ativo, feito com dados públicos de saúde, mostra esse trabalho na prática.",
    download: "Baixar currículo PDF", years: "anos em saúde", ai: "avaliação e agentes",
    data: "testes Pytest · 132/132 meses SIH/SUS", degree: "graduação em andamento",
    profile: "PERFIL", focus: "Áreas de atuação",
    f1: "Engenharia de dados: pipelines ETL (Python, Pandas, SQL)", f2: "SQLite Star Schema & Power BI (DAX / M)",
    f3: "Avaliação de modelos de IA por rubricas", f4: "Agentes em Python (Google ADK & Trello)",
    f5: "Qualidade de dados: 194 testes automatizados, CI/CD 7/7", f6: "Privacidade: supressão de células <5 anti-diferenciação (LGPD/ECA)",
    connect: "CONECTE-SE", showcase: "Vitrine HUCF", document: "DOCUMENTO OFICIAL",
    viewerTitle: "Visualização do currículo", open: "Abrir em nova aba ↗",
    note: "O documento permanece em PDF A4 atualizado. Use os controles do visualizador para ampliar, imprimir ou navegar.",
    footer: "Currículo bilíngue · Documento PDF A4 atualizado"
  },
  en: {
    eyebrow: "PROFESSIONAL RESUME · PORTFOLIO",
    role: "ADS Student · Data Engineering · AI Evaluation and pt-BR Translation",
    intro: "I worked for over 8 years as a nursing technician, in both public and private healthcare, often at the same time. Today I am a tenured public servant at Hospital Universitário Clemente de Faria (HUCF), in Montes Claros, MG, Brazil. I study systems analysis and build data pipelines — the SIH/SUS Pediatric Hospitalization Observatory, my main active work, built on public health data, shows that work in practice.",
    download: "Download resume PDF", years: "years in healthcare", ai: "AI evaluation & agents",
    data: "Pytest checks · 132/132 SIH/SUS months", degree: "degree in progress",
    profile: "PROFILE", focus: "Areas of focus",
    f1: "Data engineering: ETL pipelines (Python, Pandas, SQL)", f2: "SQLite Star Schema & Power BI (DAX / M)",
    f3: "Rubric-based AI model evaluation", f4: "Python AI agents (Google ADK & Trello)",
    f5: "Data quality: 194 automated tests, CI/CD 7/7", f6: "Privacy: <5 small-cell suppression, anti-differencing (LGPD/ECA)",
    connect: "CONNECT", showcase: "HUCF Showcase", document: "OFFICIAL DOCUMENT",
    viewerTitle: "Resume preview", open: "Open in new tab ↗",
    note: "The document remains an updated A4 PDF. Use the viewer controls to zoom, print, or navigate.",
    footer: "Bilingual resume · Updated A4 PDF preserved"
  }
};
const files = { pt: "assets/curriculo-pt-br.pdf?v=20270101", en: "assets/resume-en.pdf?v=20270101" };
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

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll(".theme-btn").forEach(btn => {
    const active = btn.dataset.theme === theme;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem("resume-theme", theme);
}
document.querySelectorAll(".theme-btn").forEach(btn => btn.addEventListener("click", () => setTheme(btn.dataset.theme)));
setTheme(localStorage.getItem("resume-theme") === "neon" ? "neon" : "azul");
