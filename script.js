const kits = [
  {
    id: "fratura",
    title: "Kit 1 — Básico de Fratura",
    description: "Caixa de apoio geral para osteossínteses de rotina; acompanha os sets de implante.",
    totalPieces: 21,
    items: [
      ["423-03-500", "Martelo ortopédico", "23 cm / 500 g", 1],
      ["440-05-10", "Osteótomo Stille reto", "20 cm — lâmina 10 mm", 1],
      ["440-06-15", "Osteótomo Stille reto", "20 cm — lâmina 15 mm", 1],
      ["440-07-20", "Osteótomo Stille reto", "20 cm — lâmina 20 mm", 1],
      ["440-13-10", "Goiva Stille", "20 cm — 10 mm", 1],
      ["449-09-10", "Rugina Lambotte", "21 cm — 10 mm", 1],
      ["449-10-15", "Rugina Lambotte", "21 cm — 15 mm", 1],
      ["449-13-13", "Rugina Farabeuf", "15 cm", 1],
      ["467-02-18", "Afastador Hohmann", "22 cm", 2],
      ["467-04-70", "Afastador Hohmann", "24 cm", 2],
      ["480-13-21", "Cureta Bruns-Volkmann", "21 cm — nº 0", 1],
      ["480-15-21", "Cureta Bruns-Volkmann", "21 cm — nº 2", 1],
      ["512-07-17", "Pinça de redução Verbrugge", "17 cm", 1],
      ["511-01-22", "Pinça de redução Lambotte", "22 cm", 1],
      ["510-01-23", "Pinça de redução Farabeuf", "23 cm", 1],
      ["516-01-18", "Pinça Lowmann (clamp ósseo)", "18 cm", 1],
      ["501-01-22", "Pinça goiva Stille-Luer", "22 cm", 1],
      ["549-10-20", "Alicate universal", "20 cm", 1],
      ["552-10-18", "Alicate corta-fio com widea (TC)", "18 cm", 1]
    ]
  },
  {
    id: "pequenos-fragmentos",
    title: "Kit 2 — Pequenos Fragmentos (apoio)",
    description: "Instrumental de apoio a placas e parafusos 3.5/4.0 mm (antebraço, clavícula, maléolo, fíbula).",
    totalPieces: 21,
    optional: "Opcional: set de instrumental para pequenos fragmentos (inox) — ref. 1000-77-00.",
    items: [
      ["421-01-215", "Martelo ortopédico", "19 cm / 215 g", 1],
      ["442-33-06", "Mini osteótomo Lambotte", "12,5 cm — 6 mm", 1],
      ["442-34-08", "Mini osteótomo Lambotte", "12,5 cm — 8 mm", 1],
      ["442-35-10", "Mini osteótomo Lambotte", "12,5 cm — 10 mm", 1],
      ["442-36-12", "Mini osteótomo Lambotte", "12,5 cm — 12 mm", 1],
      ["449-09-10", "Rugina Lambotte", "21 cm — 10 mm", 1],
      ["465-02-16", "Afastador mini Hohmann", "16 cm", 2],
      ["467-01-21", "Afastador Hohmann", "21 cm", 2],
      ["480-12-21", "Cureta Bruns-Volkmann", "21 cm — nº 00", 1],
      ["480-13-21", "Cureta Bruns-Volkmann", "21 cm — nº 0", 1],
      ["512-07-17", "Pinça de redução Verbrugge", "17 cm", 1],
      ["513-01-16", "Pinça de redução óssea", "16 cm", 2],
      ["516-08-15", "Pinça Lowmann (clamp ósseo)", "15 cm", 1],
      ["492-02-15", "Pinça goiva Luer", "15 cm", 1],
      ["544-04-18", "Dobrador de placa Lane", "18 cm", 2],
      ["549-04-16", "Alicate de torção/aperto de fio", "16 cm", 1],
      ["552-04-16", "Alicate corta-fio", "16 cm", 1]
    ]
  },
  {
    id: "grandes-fragmentos",
    title: "Kit 3 — Grandes Fragmentos (apoio)",
    description: "Instrumental de apoio a placas 4.5/6.5 mm em ossos longos (fêmur, tíbia, úmero).",
    totalPieces: 20,
    optional: "Opcional: set de instrumental para grandes fragmentos (inox) — ref. 1000-78-00.",
    items: [
      ["425-01-480", "Martelo ortopédico", "24 cm / 480 g", 1],
      ["443-01-15", "Osteótomo Lambotte", "24,5 cm — 15 mm", 1],
      ["443-02-20", "Osteótomo Lambotte", "24,5 cm — 20 mm", 1],
      ["443-03-25", "Osteótomo Lambotte", "24,5 cm — 25 mm", 1],
      ["440-14-15", "Goiva Stille", "20 cm — 15 mm", 1],
      ["440-15-20", "Goiva Stille", "20 cm — 20 mm", 1],
      ["460-03-13", "Rugina Cobb", "25 cm — 13 mm", 1],
      ["460-04-19", "Rugina Cobb", "25 cm — 19 mm", 1],
      ["467-04-70", "Afastador Hohmann", "24 cm", 2],
      ["468-02-33", "Afastador Hohmann", "28 cm", 2],
      ["480-44-27", "Cureta Volkmann", "27 cm — nº 1", 1],
      ["480-46-27", "Cureta Volkmann", "27 cm — nº 3", 1],
      ["515-01-25", "Pinça de redução Verbrugge", "25 cm", 1],
      ["511-02-27", "Pinça de redução Lambotte", "27 cm", 1],
      ["516-03-22", "Pinça Lowmann (clamp ósseo)", "22 cm", 1],
      ["544-02-20", "Dobrador de placa Jewett", "20 cm", 2],
      ["553-04-23", "Alicate corta-fio", "23 cm", 1]
    ]
  },
  {
    id: "fios-cerclagem",
    title: "Kit 4 — Fios e Cerclagem",
    description: "Banda de tensão e cerclagem (patela, olécrano, maléolo) e manejo de fios de Kirschner.",
    totalPieces: 10,
    items: [
      ["421-01-215", "Martelo ortopédico", "19 cm / 215 g", 1],
      ["548-01-24", "Passador de fio de cerclagem", "24 cm", 1],
      ["547-01-27", "Passador de fio Demel", "27,5 cm", 1],
      ["548-10-27", "Tensionador de fio Demel", "27 cm", 1],
      ["549-04-16", "Alicate de torção/aperto de fio", "16 cm", 1],
      ["550-05-18", "Alicate porta-fio bico chato", "18 cm", 1],
      ["552-04-16", "Alicate corta-fio", "16 cm", 1],
      ["552-10-18", "Alicate corta-fio com widea (TC)", "18 cm", 1],
      ["538-25-14", "Perfurador manual (mandril até 4,5 mm)", "14 cm", 1],
      ["513-01-16", "Pinça de redução óssea", "16 cm", 1]
    ]
  },
  {
    id: "mao-punho",
    title: "Kit 5 — Mão e Punho",
    description: "Fraturas de metacarpos, falanges e punho com mini implantes e fios.",
    totalPieces: 20,
    items: [
      ["420-01-140", "Martelo pequeno", "16,5 cm / 140 g", 1],
      ["442-31-03", "Mini osteótomo Lambotte", "12,5 cm — 3 mm", 1],
      ["442-32-04", "Mini osteótomo Lambotte", "12,5 cm — 4 mm", 1],
      ["442-33-06", "Mini osteótomo Lambotte", "12,5 cm — 6 mm", 1],
      ["442-34-08", "Mini osteótomo Lambotte", "12,5 cm — 8 mm", 1],
      ["465-02-16", "Afastador mini Hohmann", "16 cm", 2],
      ["464-09-07", "Alavanca óssea Buck-Gramcko", "15 cm", 1],
      ["452-05-04", "Descolador Freer", "19 cm", 1],
      ["480-31-17", "Cureta Volkmann", "17 cm — nº 000", 1],
      ["480-32-17", "Cureta Volkmann", "17 cm — nº 00", 1],
      ["508-05-14", "Pinça de redução Kern mini", "14 cm", 1],
      ["503-03-13", "Pinça de redução óssea pequena", "13,5 cm", 2],
      ["516-07-12", "Pinça Lowmann (clamp ósseo)", "12 cm", 1],
      ["491-05-12", "Pinça goiva mini Friedman", "12 cm", 1],
      ["486-07-14", "Cisalha óssea Liston", "14 cm", 1],
      ["473-10-08", "Lima óssea Miller", "18 cm", 1],
      ["550-04-13", "Alicate porta-fio bico chato", "13 cm", 1],
      ["552-02-14", "Alicate corta-fio", "14 cm", 1]
    ]
  },
  {
    id: "pe-tornozelo",
    title: "Kit 6 — Pé e Tornozelo",
    description: "Fraturas de antepé, mediopé e tornozelo com mini fragmentos e fios.",
    totalPieces: 19,
    items: [
      ["421-01-215", "Martelo ortopédico", "19 cm / 215 g", 1],
      ["436-21-06", "Osteótomo Hoke reto", "17 cm — 6 mm", 1],
      ["436-22-08", "Osteótomo Hoke reto", "17 cm — 8 mm", 1],
      ["436-23-10", "Osteótomo Hoke reto", "17 cm — 10 mm", 1],
      ["436-24-12", "Osteótomo Hoke reto", "17 cm — 12 mm", 1],
      ["467-01-21", "Afastador Hohmann", "21 cm", 2],
      ["465-04-13", "Afastador mini Hohmann", "16 cm", 2],
      ["449-09-10", "Rugina Lambotte", "21 cm — 10 mm", 1],
      ["452-05-04", "Descolador Freer", "19 cm", 1],
      ["480-33-17", "Cureta Volkmann", "17 cm — nº 0", 1],
      ["480-35-17", "Cureta Volkmann", "17 cm — nº 2", 1],
      ["512-07-17", "Pinça de redução Verbrugge", "17 cm", 1],
      ["513-02-18", "Pinça de redução óssea", "18 cm", 1],
      ["492-02-15", "Pinça goiva Luer", "15 cm", 1],
      ["508-08-17", "Pinça de redução Kern mini", "17 cm", 1],
      ["486-11-06", "Cisalha óssea Liston", "18 cm", 1],
      ["552-04-16", "Alicate corta-fio", "16 cm", 1]
    ]
  },
  {
    id: "quadril-femur-proximal",
    title: "Kit 7 — Quadril / Fêmur Proximal",
    description: "Fraturas de colo e transtrocanterianas, hemiartroplastia e acesso ao fêmur proximal.",
    totalPieces: 18,
    items: [
      ["425-04-900", "Martelo ortopédico pesado", "26,5 cm / 900 g", 1],
      ["468-03-24", "Afastador Hohmann", "27 cm", 2],
      ["468-02-33", "Afastador Hohmann", "28 cm", 2],
      ["469-01-30", "Afastador Lange-Hohmann", "27 cm", 2],
      ["472-01-29", "Afastador Aufranc", "29 cm", 1],
      ["460-04-19", "Rugina Cobb", "25 cm — 19 mm", 1],
      ["460-05-25", "Rugina Cobb", "25 cm — 25 mm", 1],
      ["443-02-20", "Osteótomo Lambotte", "24,5 cm — 20 mm", 1],
      ["443-04-30", "Osteótomo Lambotte", "24,5 cm — 30 mm", 1],
      ["440-15-20", "Goiva Stille", "20 cm — 20 mm", 1],
      ["480-47-27", "Cureta Volkmann", "27 cm — nº 4", 1],
      ["480-49-27", "Cureta Volkmann", "27 cm — nº 6", 1],
      ["501-04-23", "Pinça goiva Stille-Luer", "23 cm", 1],
      ["509-01-33", "Pinça óssea Lane (sem cremalheira)", "33 cm", 1],
      ["553-05-25", "Alicate corta-fio (fio-guia)", "25 cm", 1]
    ]
  },
  {
    id: "tracao-esqueletica",
    title: "Kit 8 — Tração Esquelética",
    description: "Tração provisória em pronto-socorro/enfermaria (fêmur, tíbia, calcâneo, membro superior).",
    totalPieces: 8,
    items: [
      ["545-17-16", "Estribo de Böhler — membro superior", "16 × 9 cm", 1],
      ["545-18-21", "Estribo de Böhler — perna/joelho", "21 × 11 cm", 1],
      ["545-19-21", "Estribo de Böhler — fêmur/joelho", "21 × 15 cm", 1],
      ["545-21-03", "Estribo de Kirschner ajustável", "4–14 × 11,5 cm", 1],
      ["545-23-03", "Estribo de Kirschner ajustável", "6–22 × 18 cm", 1],
      ["546-08-00", "Estribo de Steinmann", "Padrão", 1],
      ["538-25-14", "Perfurador manual (mandril até 4,5 mm)", "14 cm", 1],
      ["552-10-18", "Alicate corta-fio com widea (TC)", "18 cm", 1]
    ]
  },
  {
    id: "pelve-acetabulo",
    title: "Kit 9 — Pelve e Acetábulo (básico)",
    description: "Redução de fraturas do anel pélvico e acetábulo; versão enxuta para centros de trauma.",
    totalPieces: 12,
    items: [
      ["514-13-40", "Pinça de redução pélvica", "40 cm", 1],
      ["514-15-40", "Pinça de redução pélvica", "40 cm", 1],
      ["514-12-38", "Pinça de redução pélvica", "38 cm", 1],
      ["510-02-26", "Pinça de redução Farabeuf", "26 cm", 1],
      ["468-02-33", "Afastador Hohmann", "28 cm", 2],
      ["469-02-33", "Afastador Lange-Hohmann modificado", "28 cm", 2],
      ["460-04-19", "Rugina Cobb", "25 cm — 19 mm", 1],
      ["460-10-20", "Rugina longa", "27,5 cm — 20 mm", 1],
      ["425-01-480", "Martelo ortopédico", "24 cm / 480 g", 1],
      ["480-45-27", "Cureta Volkmann", "27 cm — nº 2", 1]
    ]
  },
  {
    id: "amputacao-desbridamento",
    title: "Kit 10 — Amputação / Desbridamento",
    description: "Amputações traumáticas, regularização de coto e desbridamento ósseo em fraturas expostas.",
    totalPieces: 13,
    items: [
      ["425-01-480", "Martelo ortopédico", "24 cm / 480 g", 1],
      ["443-02-20", "Osteótomo Lambotte", "24,5 cm — 20 mm", 1],
      ["443-04-30", "Osteótomo Lambotte", "24,5 cm — 30 mm", 1],
      ["486-10-22", "Cisalha óssea Liston", "22 cm", 1],
      ["500-01-23", "Pinça goiva Leksell", "23 cm", 1],
      ["449-13-13", "Rugina Farabeuf", "15 cm", 1],
      ["449-11-20", "Rugina Lambotte", "21 cm — 20 mm", 1],
      ["473-01-12", "Lima óssea (dentes 12/14)", "20 cm", 1],
      ["480-46-27", "Cureta Volkmann", "27 cm — nº 3", 1],
      ["480-48-27", "Cureta Volkmann", "27 cm — nº 5", 1],
      ["467-04-70", "Afastador Hohmann", "24 cm", 2],
      ["504-04-20", "Pinça de apreensão óssea", "20 cm", 1]
    ]
  }
];

const kitGrid = document.querySelector("#kit-grid");
const dialog = document.querySelector(".kit-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector(".dialog-description");
const kitDescription = document.querySelector(".kit-description");
const kitItems = document.querySelector("#kit-items");
const kitTotal = document.querySelector("#kit-total");
const kitOptional = document.querySelector(".kit-optional");
const dialogCta = document.querySelector(".dialog-cta");

function openKit(kit) {
  dialogTitle.textContent = kit.title;
  dialogDescription.textContent = `${kit.items.length} referências sugeridas · ${kit.totalPieces} peças`;
  kitDescription.textContent = kit.description;
  kitItems.replaceChildren(...kit.items.map(([reference, name, measure, quantity]) => {
    const row = document.createElement("tr");
    [reference, name, measure, quantity].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    return row;
  }));
  kitTotal.textContent = kit.totalPieces;
  kitOptional.textContent = kit.optional || "";
  kitOptional.hidden = !kit.optional;
  dialogCta.href = `https://wa.me/5511931333961?text=${encodeURIComponent(`Olá, tenho interesse no ${kit.title}.`)}`;
  dialog.showModal();
  document.body.classList.add("no-scroll");
}

kits.forEach((kit, index) => {
  const card = document.createElement("button");
  card.className = "kit-card";
  card.type = "button";
  card.setAttribute("aria-label", `Ver composição de ${kit.title}`);
  const number = document.createElement("span");
  number.className = "kit-card-number";
  number.textContent = `KIT ${String(index + 1).padStart(2, "0")}`;
  const title = document.createElement("span");
  title.className = "kit-card-title";
  title.textContent = kit.title.replace(/^Kit \d+ — /, "");
  const action = document.createElement("span");
  action.className = "kit-card-action";
  action.innerHTML = 'Ver composição <span aria-hidden="true">↗</span>';
  card.append(number, title, action);
  card.addEventListener("click", () => openKit(kit));
  kitGrid.append(card);
});

function closeDialog() {
  dialog.close();
  document.body.classList.remove("no-scroll");
}
document.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => document.body.classList.remove("no-scroll"));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  nav.classList.toggle("is-open", open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  nav.classList.remove("is-open");
}));
