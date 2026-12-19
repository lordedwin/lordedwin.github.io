const ROLES = [
  {
    id: "kinpos",
    year: "2026",
    shortCo: "KinPOS",
    icon: "🏦",
    role: "Customer Support Engineer",
    company: "KinPOS Corporation · Bogotá D.C.",
    period: "Jun. 2026 – Actualidad",
    current: true,
    impacts: [
      { emoji: "🎫", title: "Gestión en Jira", desc: "Atención directa de incidentes de clientes en aplicaciones financieras." },
      { emoji: "🔍", title: "Logs & Validación BD", desc: "Diagnóstico en producción revisando registros y datos transaccionales." },
      { emoji: "📋", title: "Escalamiento Limpio", desc: "Trazabilidad técnica documentada para garantizar continuidad operativa." }
    ],
    tags: ["Jira", "Apps Financieras", "Análisis de Logs", "Validación BD", "Soporte Operativo"]
  },
  {
    id: "asnet-plat",
    year: "2023–25",
    shortCo: "AS•NET",
    icon: "🐧",
    role: "Analista de Plataforma",
    company: "AS•NET · Bogotá D.C.",
    period: "Sep. 2023 – Dic. 2025",
    current: false,
    impacts: [
      { emoji: "🖥️", title: "Linux & Windows", desc: "Soporte operativo en servidores RHEL, CentOS y Windows." },
      { emoji: "📈", title: "Monitoreo & Recursos", desc: "Análisis de rendimiento para mantener la estabilidad de plataforma." },
      { emoji: "🛡️", title: "Seguridad & Guías", desc: "Apoyo en políticas de seguridad operativa y manuales técnicos." }
    ],
    tags: ["Linux RHEL", "CentOS", "Windows Server", "Monitoreo", "Seguridad Operativa"]
  },
  {
    id: "asnet-sop",
    year: "2022–23",
    shortCo: "AS•NET",
    icon: "⚙️",
    role: "Analista de Soporte",
    company: "AS•NET · Bogotá D.C.",
    period: "Mar. 2022 – Ago. 2023",
    current: false,
    impacts: [
      { emoji: "⚡", title: "Resolución Ágil N2", desc: "Reducción de tiempos de atención en incidencias de plataformas." },
      { emoji: "📊", title: "Informes de Mejora", desc: "Reportes de rendimiento para detectar cuellos de botella del área." },
      { emoji: "🎓", title: "Capacitación", desc: "Documentación técnica y entrenamiento práctico a usuarios finales." }
    ],
    tags: ["Soporte N2", "Gestión de Tickets", "Informes", "Capacitación", "ITSM"]
  },
  {
    id: "emtelco",
    year: "2021–22",
    shortCo: "Emtelco",
    icon: "🎧",
    role: "Analista Mesa de Servicios",
    company: "Emtelco SAS · Bogotá D.C.",
    period: "Nov. 2021 – Mar. 2022",
    current: false,
    impacts: [
      { emoji: "🌐", title: "Soporte Remoto & Sitio", desc: "Diagnóstico de hardware y software mediante mesa de tickets." },
      { emoji: "💿", title: "Imágenes & Recambio", desc: "Alistamiento de estaciones de trabajo y despliegue de software." },
      { emoji: "📘", title: "Manuales & Onboarding", desc: "Guías de usuario y capacitación de nuevos integrantes." }
    ],
    tags: ["Mesa de Servicios", "Soporte Remoto", "Imágenes de Software", "Documentación"]
  },
  {
    id: "indra-mesa",
    year: "2020–21",
    shortCo: "Indra CO",
    icon: "🔐",
    role: "Agente Mesa de Servicios",
    company: "Indra Colombia · Bogotá D.C.",
    period: "Sep. 2020 – Ago. 2021",
    current: false,
    impacts: [
      { emoji: "🎫", title: "Ticketing en Aranda", desc: "Registro, seguimiento y escalamiento estructurado de incidentes N1." },
      { emoji: "👤", title: "Active Directory", desc: "Altas, bajas, permisos y control de accesos en entornos Windows." },
      { emoji: "📑", title: "Protocolos ITSM", desc: "Actualización de guías operativas y protocolos de atención." }
    ],
    tags: ["Aranda", "Active Directory", "Control de Accesos", "Windows", "Soporte N1"]
  },
  {
    id: "indra-sitio",
    year: "2018–20",
    shortCo: "Indra S.A.",
    icon: "🔧",
    role: "Técnico de Soporte en Sitio",
    company: "Indra Sistemas S.A. · Bogotá D.C.",
    period: "May. 2018 – Ene. 2020",
    current: false,
    impacts: [
      { emoji: "💻", title: "Estaciones & Hardware", desc: "Diagnóstico físico, reemplazo de componentes y mantenimiento." },
      { emoji: "🔌", title: "Conectividad & Periféricos", desc: "Instalación y soporte en red local, impresoras y equipos." },
      { emoji: "🔄", title: "Actualizaciones TI", desc: "Parches de SO, controladores y registro trazable en tickets." }
    ],
    tags: ["Hardware", "Estaciones de Trabajo", "Conectividad", "Mantenimiento"]
  }
];

const SKILLS = [
  { icon: "🎧", name: "Soporte Remoto N1/N2", category: "soporte", level: "operativo", levelLabel: "Operativo", bars: 5, desc: "Resolución ágil de software, hardware y conectividad." },
  { icon: "🏦", name: "Soporte Apps Producción", category: "soporte", level: "operativo", levelLabel: "Operativo", bars: 4, desc: "Incidentes en apps financieras y escalamiento técnico." },
  { icon: "🔍", name: "Análisis de Logs", category: "soporte", level: "operativo", levelLabel: "Operativo", bars: 4, desc: "Lectura de trazas para aislar la causa raíz." },
  { icon: "🗄️", name: "Validación en BD", category: "soporte", level: "basico", levelLabel: "Básico–Int.", bars: 3, desc: "Consultas sobre datos transaccionales reportados." },
  { icon: "🎫", name: "Jira", category: "itsm", level: "operativo", levelLabel: "Operativo", bars: 5, desc: "Gestión diaria de tickets, SLA y flujos de soporte." },
  { icon: "🧩", name: "ServiceNow · GLPI · Aranda", category: "itsm", level: "operativo", levelLabel: "Operativo", bars: 4, desc: "Operación real en múltiples plataformas ITSM." },
  { icon: "📘", name: "Documentación Técnica", category: "itsm", level: "operativo", levelLabel: "Operativo", bars: 5, desc: "Manuales operativos, guías y capacitación." },
  { icon: "🐧", name: "Linux (RHEL / CentOS)", category: "servidores", level: "basico", levelLabel: "Básico–Int.", bars: 3, desc: "Operación de servidores, servicios y rendimiento." },
  { icon: "🪟", name: "Windows & Win Server", category: "servidores", level: "basico", levelLabel: "Básico–Int.", bars: 3, desc: "Soporte avanzado desktop + operación de servidor." },
  { icon: "📈", name: "Monitoreo & Seguridad", category: "servidores", level: "basico", levelLabel: "Básico–Int.", bars: 3, desc: "Seguimiento de recursos y políticas operativas." },
  { icon: "🔐", name: "Active Directory", category: "identidad", level: "operativo", levelLabel: "Operativo", bars: 4, desc: "Cuentas, permisos y fundamentos de GPO y DNS." },
  { icon: "☁️", name: "Microsoft 365", category: "identidad", level: "basico", levelLabel: "Básico–Int.", bars: 3, desc: "Soporte de correo, cuentas y licencias M365." }
];

const SERVICES = [
  {
    id: "helpdesk",
    pill: "🎧 Soporte N1/N2",
    title: "Soporte Técnico Remoto & Mesa de Ayuda",
    defaultHours: 8,
    steps: [
      { title: "Triage", desc: "Clasifico incidente e impacto en tu mesa o canal." },
      { title: "Resolución", desc: "Diagnóstico remoto de equipo, acceso o software." },
      { title: "Bitácora", desc: "Cierre documentado para evitar recurrencias." }
    ],
    deliverables: [
      "Atención por horas o bolsa semanal (10–15 h/sem).",
      "Soporte claro en español (horario nocturno UTC-5).",
      "Registro ordenado de casos resueltos y escalados."
    ],
    scope: "Atención remota en español (lectura técnica en inglés A2–B1). Ideal para PYMEs y equipos distribuidos."
  },
  {
    id: "apps",
    pill: "🔍 Apps & Logs",
    title: "Soporte a Aplicaciones, Logs y Validación BD",
    defaultHours: 10,
    steps: [
      { title: "Evidencia", desc: "Reproduzco el caso y cruzo trazabilidad en Jira." },
      { title: "Logs & BD", desc: "Analizo registros y valido datos transaccionales." },
      { title: "Solución", desc: "Resuelvo o escalo con hallazgos técnicos precisos." }
    ],
    deliverables: [
      "Tickets diagnosticados con extractos de log clave.",
      "Validación de consistencia en datos reportados.",
      "Documentación de incidencias recurrentes."
    ],
    scope: "Enfocado en soporte operativo y diagnóstico técnico (no incluye desarrollo de nuevas funcionalidades)."
  },
  {
    id: "servers",
    pill: "🐧 Linux & Windows",
    title: "Mantenimiento Operativo Linux (RHEL/CentOS) & Windows",
    defaultHours: 6,
    steps: [
      { title: "Chequeo", desc: "Reviso servicios, CPU/RAM/disco y logs del sistema." },
      { title: "Ajuste", desc: "Estabilización operativa y validaciones base." },
      { title: "Reporte", desc: "Informe claro con guía de lo ejecutado." }
    ],
    deliverables: [
      "Diagnóstico operativo de salud y rendimiento.",
      "Documentación de servicios y tareas periódicas.",
      "Checklist base de seguridad operativa."
    ],
    scope: "Nivel básico–intermedio: ideal para tareas acotadas. No cubre arquitectura cloud compleja."
  },
  {
    id: "ad-m365",
    pill: "🔐 AD & M365",
    title: "Gestión Operativa Active Directory & Microsoft 365",
    defaultHours: 6,
    steps: [
      { title: "Auditoría", desc: "Reviso cuentas, grupos, permisos y licencias." },
      { title: "Ejecución", desc: "Altas/bajas, correo y configuraciones base GPO/DNS." },
      { title: "Inventario", desc: "Entrega de matriz actualizada de accesos." }
    ],
    deliverables: [
      "Onboarding/offboarding ordenado de usuarios.",
      "Soporte operativo en buzones y cuentas M365.",
      "Resumen documentado de permisos aplicados."
    ],
    scope: "Operación diaria y bases de GPO/DNS (no incluye despliegues avanzados de Intune/SharePoint)."
  },
  {
    id: "itsm",
    pill: "📋 ITSM & Docs",
    title: "Documentación Técnica & Orden en Flujos ITSM",
    defaultHours: 8,
    steps: [
      { title: "Mapeo", desc: "Identifico incidencias repetitivas y tiempos muertos." },
      { title: "Guías", desc: "Creo manuales paso a paso y rutas de escalamiento." },
      { title: "Entrega", desc: "Base de conocimiento lista para tu equipo." }
    ],
    deliverables: [
      "Manuales operativos y guías de usuario final.",
      "Protocolos listos para Jira, GLPI, ServiceNow o Aranda.",
      "Plantillas rápidas para acelerar respuestas."
    ],
    scope: "Ideal como proyecto puntual de precio fijo con entregables claros desde el primer día."
  }
];

const APP_LABELS = {
  timeline: "🗂️ Timeline_Viewer.app",
  terminal: "💻 SysOps_Terminal.sh",
  skills: "📊 Skill_Monitor.app",
  services: "🛠️ Service_Desk.app",
  contact: "📬 Contact_Hub.app"
};

const TERMINAL_COMMANDS = {
  status: [
    { cls: "term-ok", text: "● edwinos-profile.service — ACTIVE (Bogotá, UTC-5)" },
    { cls: "", text: "<span class='term-key'>rol:</span>            Customer Support Engineer @ KinPOS Corporation" },
    { cls: "", text: "<span class='term-key'>experiencia:</span>    +8 años continuos en soporte y plataformas TI" },
    { cls: "", text: "<span class='term-key'>disponibilidad:</span> 10–15 h/sem · Noches Colombia (UTC-5)" },
    { cls: "", text: "<span class='term-key'>tarifa_base:</span>    USD $15 / hora (o proyectos puntuales fijos)" }
  ],
  stack: [
    { cls: "term-ok", text: "[OK] Stack técnico real (sin exageraciones):" },
    { cls: "", text: "<span class='term-key'>operativo:</span>      Soporte N1/N2 · Apps Producción · Logs · AD · Jira/ITSM" },
    { cls: "", text: "<span class='term-key'>basico_int:</span>     Linux (RHEL/CentOS) · Windows Server · M365 · BD" }
  ],
  itsm: [
    { cls: "term-ok", text: "[OK] Plataformas ITSM manejadas:" },
    { cls: "", text: "  ├─ <span class='term-key'>Jira</span>        → Incidentes de apps financieras (KinPOS)" },
    { cls: "", text: "  ├─ <span class='term-key'>ServiceNow</span>  → Gestión de incidencias y requerimientos" },
    { cls: "", text: "  ├─ <span class='term-key'>GLPI</span>        → Mesa de ayuda e inventario TI" },
    { cls: "", text: "  └─ <span class='term-key'>Aranda</span>      → Soporte N1 y accesos (Indra)" }
  ],
  career: [
    { cls: "term-ok", text: "[OK] Evolución profesional (2018 → 2026):" },
    { cls: "", text: "  2026–Hoy  <span class='term-key'>KinPOS Corporation</span> · Customer Support Engineer" },
    { cls: "", text: "  2023–2025 <span class='term-key'>AS•NET</span>             · Analista de Plataforma" },
    { cls: "", text: "  2022–2023 <span class='term-key'>AS•NET</span>             · Analista de Soporte" },
    { cls: "", text: "  2021–2022 <span class='term-key'>Emtelco SAS</span>        · Analista Mesa de Servicios" },
    { cls: "", text: "  2020–2021 <span class='term-key'>Indra Colombia</span>     · Agente Mesa de Servicios" },
    { cls: "", text: "  2018–2020 <span class='term-key'>Indra Sistemas</span>     · Técnico Soporte en Sitio" }
  ],
  contact: [
    { cls: "term-ok", text: "[OK] Canales directos:" },
    { cls: "", text: "<span class='term-key'>email:</span>     lordedwin10@hotmail.com" },
    { cls: "", text: "<span class='term-key'>linkedin:</span>  linkedin.com/in/edwin-andrés-rojas-gomez" },
    { cls: "", text: "<span class='term-key'>cv_web:</span>    assets/CV_Edwin_Rojas_Web.pdf" }
  ],
  help: [
    { cls: "term-muted", text: "Comandos de diagnóstico:" },
    { cls: "", text: "  <span class='term-key'>status</span> | <span class='term-key'>stack</span> | <span class='term-key'>itsm</span> | <span class='term-key'>career</span> | <span class='term-key'>contact</span> | <span class='term-key'>clear</span>" },
    { cls: "term-muted", text: "Comandos para abrir ventanas de EdwinOS:" },
    { cls: "", text: "  <span class='term-key'>open timeline</span> | <span class='term-key'>open skills</span> | <span class='term-key'>open services</span> | <span class='term-key'>open contact</span>" }
  ]
};

// State
let activeApp = "timeline";
let currentRoleIdx = 0;
let autoplayTimer = null;
let activeSkillFilter = "all";
let skillQuery = "";
let activeServiceId = SERVICES[0].id;
let estimatedHours = SERVICES[0].defaultHours;

// DOM refs
const vmLoginScreen = document.getElementById("vmLoginScreen");
const osDesktop = document.getElementById("osDesktop");
const vmLoginForm = document.getElementById("vmLoginForm");
const vmLoginBtn = document.getElementById("vmLoginBtn");
const vmLoginBtnText = document.getElementById("vmLoginBtnText");
const vmBootStatus = document.getElementById("vmBootStatus");
const bootText = document.getElementById("bootText");
const bootFill = document.getElementById("bootFill");
const lockVmBtn = document.getElementById("lockVmBtn");
const activeAppLabel = document.getElementById("activeAppLabel");

const timelineTrack = document.getElementById("timelineTrack");
const timelineStage = document.getElementById("timelineStage");
const timelineCounter = document.getElementById("timelineCounter");
const prevRoleBtn = document.getElementById("prevRoleBtn");
const nextRoleBtn = document.getElementById("nextRoleBtn");
const autoplayBtn = document.getElementById("autoplayBtn");

const terminalOutput = document.getElementById("terminalOutput");
const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");

const skillsContainer = document.getElementById("skillsContainer");
const skillsEmpty = document.getElementById("skillsEmpty");
const skillSearch = document.getElementById("skillSearch");

const serviceMenu = document.getElementById("serviceMenu");
const serviceDetail = document.getElementById("serviceDetail");

const themeToggle = document.getElementById("themeToggle");
const loginThemeToggle = document.getElementById("loginThemeToggle");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toastEl = document.getElementById("toast");

// Toast
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
}

// Theme
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("edwinos-theme", theme);
  const icon = theme === "dark" ? "☀️" : "🌙";
  themeToggle.textContent = icon;
  loginThemeToggle.textContent = icon;
}

applyTheme(localStorage.getItem("edwinos-theme") || "dark");

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  applyTheme(cur === "dark" ? "light" : "dark");
}
themeToggle.addEventListener("click", toggleTheme);
loginThemeToggle.addEventListener("click", toggleTheme);

// Live Clock (Bogotá UTC-5)
function updateClocks() {
  let label = "BOG UTC-5";
  try {
    const t = new Intl.DateTimeFormat("es-CO", {
      timeZone: "America/Bogota",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());
    label = `BOG ${t} · UTC-5`;
  } catch {}
  document.getElementById("loginClock").textContent = label;
  document.getElementById("desktopClock").textContent = label;
}
updateClocks();
setInterval(updateClocks, 20000);

// VM Login Flow (Fast & Smooth)
vmLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  vmLoginBtn.disabled = true;
  vmLoginBtnText.textContent = "Conectando sesión...";
  vmBootStatus.classList.remove("hidden");
  bootText.textContent = "✓ Credenciales verificadas · Montando entorno EdwinOS...";
  requestAnimationFrame(() => {
    bootFill.style.width = "100%";
  });

  setTimeout(() => {
    vmLoginScreen.classList.add("hidden");
    osDesktop.classList.remove("hidden");
    vmLoginBtn.disabled = false;
    vmLoginBtnText.textContent = "🔓 Iniciar sesión en la Estación Virtual";
    vmBootStatus.classList.add("hidden");
    bootFill.style.width = "0%";
    showToast("Sesión iniciada en EdwinOS Workstation");
    attachSpotlights();
  }, 520);
});

lockVmBtn.addEventListener("click", () => {
  stopAutoplay();
  osDesktop.classList.add("hidden");
  vmLoginScreen.classList.remove("hidden");
});

// Window Switcher
function openApp(appId) {
  if (!APP_LABELS[appId]) return;
  activeApp = appId;
  activeAppLabel.textContent = APP_LABELS[appId];

  document.querySelectorAll(".os-window").forEach((w) => {
    w.classList.toggle("active", w.getAttribute("data-window") === appId);
  });

  document.querySelectorAll(".win-tab, .dock-item").forEach((btn) => {
    const match = btn.getAttribute("data-app") === appId;
    btn.classList.toggle("active", match);
    if (btn.hasAttribute("aria-selected")) {
      btn.setAttribute("aria-selected", String(match));
    }
  });

  if (appId !== "timeline") {
    stopAutoplay();
  }
}

document.querySelectorAll("[data-app]").forEach((btn) => {
  btn.addEventListener("click", () => openApp(btn.getAttribute("data-app")));
});

document.querySelectorAll("[data-open-app]").forEach((btn) => {
  btn.addEventListener("click", () => openApp(btn.getAttribute("data-open-app")));
});

// Window 1: Timeline Sliding Windows + Autoplay
function renderTimelineWindow() {
  const role = ROLES[currentRoleIdx];

  timelineTrack.innerHTML = ROLES.map(
    (r, idx) => `
      <button type="button" class="track-node ${idx === currentRoleIdx ? "active" : ""}" data-role-idx="${idx}">
        <span class="track-year">${r.year}</span>
        <span class="track-co">${r.shortCo}</span>
      </button>
    `
  ).join("");

  timelineTrack.querySelectorAll("[data-role-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRoleIdx = Number(btn.getAttribute("data-role-idx"));
      renderTimelineWindow();
    });
  });

  // Trigger slide animation
  timelineStage.style.animation = "none";
  void timelineStage.offsetWidth;
  timelineStage.style.animation = "";

  timelineStage.innerHTML = `
    <div class="role-stage-head">
      <div class="role-title-wrap">
        <div class="role-icon-box" aria-hidden="true">${role.icon}</div>
        <div>
          <h3>${role.role}</h3>
          <div class="role-stage-company">${role.company}</div>
        </div>
      </div>
      <span class="role-period-pill ${role.current ? "current" : ""}">${role.period}</span>
    </div>

    <div class="impact-cards">
      ${role.impacts
        .map(
          (imp) => `
          <div class="impact-card">
            <div class="impact-emoji" aria-hidden="true">${imp.emoji}</div>
            <strong>${imp.title}</strong>
            <p>${imp.desc}</p>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="tag-row">
      ${role.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
    </div>
  `;

  timelineCounter.textContent = `Ventana ${currentRoleIdx + 1} de ${ROLES.length}`;
}

prevRoleBtn.addEventListener("click", () => {
  currentRoleIdx = (currentRoleIdx - 1 + ROLES.length) % ROLES.length;
  renderTimelineWindow();
});

nextRoleBtn.addEventListener("click", () => {
  currentRoleIdx = (currentRoleIdx + 1) % ROLES.length;
  renderTimelineWindow();
});

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
    autoplayBtn.textContent = "▶ Auto-recorrido";
    autoplayBtn.classList.remove("playing");
  }
}

autoplayBtn.addEventListener("click", () => {
  if (autoplayTimer) {
    stopAutoplay();
    return;
  }
  autoplayBtn.textContent = "⏸ Pausar recorrido";
  autoplayBtn.classList.add("playing");
  autoplayTimer = setInterval(() => {
    currentRoleIdx = (currentRoleIdx + 1) % ROLES.length;
    renderTimelineWindow();
  }, 3400);
});

// Window 2: Terminal
function runTerminalCommand(rawCmd, clearBefore = false) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === "clear") {
    terminalOutput.innerHTML = `<div class="term-line term-muted">Consola limpia. Escribe 'help' o usa los comandos superiores.</div>`;
    return;
  }

  // Allow opening desktop windows from CLI!
  if (cmd.startsWith("open ")) {
    const target = cmd.replace("open ", "").trim();
    if (APP_LABELS[target]) {
      openApp(target);
      showToast(`Abriendo ${APP_LABELS[target]}`);
      return;
    }
  }

  if (clearBefore) terminalOutput.innerHTML = "";

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-cmd") === cmd);
  });

  const cmdLine = document.createElement("div");
  cmdLine.className = "term-line term-cmd";
  cmdLine.textContent = `edwin@sysops:~$ ${cmd}`;
  terminalOutput.appendChild(cmdLine);

  const lines = TERMINAL_COMMANDS[cmd];
  if (!lines) {
    const err = document.createElement("div");
    err.className = "term-line term-warn";
    err.textContent = `bash: ${cmd}: comando no encontrado. Prueba 'help' o 'open timeline'.`;
    terminalOutput.appendChild(err);
  } else {
    lines.forEach((line, idx) => {
      setTimeout(() => {
        const div = document.createElement("div");
        div.className = `term-line ${line.cls}`;
        div.innerHTML = line.text;
        terminalOutput.appendChild(div);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }, idx * 40);
    });
  }
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

document.querySelectorAll(".cmd-chip").forEach((chip) => {
  chip.addEventListener("click", () => runTerminalCommand(chip.getAttribute("data-cmd"), true));
});

terminalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = terminalInput.value;
  terminalInput.value = "";
  runTerminalCommand(val, false);
});

// Window 3: Skills Monitor
function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderSkills() {
  const q = normalize(skillQuery.trim());
  const filtered = SKILLS.filter((sk) => {
    const matchCat = activeSkillFilter === "all" || sk.category === activeSkillFilter;
    const matchQ = !q || normalize(sk.name).includes(q) || normalize(sk.desc).includes(q);
    return matchCat && matchQ;
  });

  skillsEmpty.classList.toggle("hidden", filtered.length > 0);
  skillsContainer.innerHTML = filtered
    .map((sk) => {
      const segs = Array.from({ length: 5 }, (_, i) =>
        `<span class="meter-seg ${i < sk.bars ? `filled ${sk.level}` : ""}"></span>`
      ).join("");
      return `
        <div class="skill-card">
          <div class="skill-top">
            <div class="skill-name"><span>${sk.icon}</span> ${sk.name}</div>
            <span class="level-badge ${sk.level}">${sk.levelLabel}</span>
          </div>
          <div class="skill-meter">${segs}</div>
          <p class="skill-desc">${sk.desc}</p>
        </div>
      `;
    })
    .join("");
}

document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-skill-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeSkillFilter = btn.getAttribute("data-skill-filter");
    renderSkills();
  });
});

skillSearch.addEventListener("input", (e) => {
  skillQuery = e.target.value;
  renderSkills();
});

// Window 4: Service Desk Simulator
function renderServices() {
  serviceMenu.innerHTML = SERVICES.map(
    (s) => `
      <button type="button" class="service-pill ${s.id === activeServiceId ? "active" : ""}" data-svc="${s.id}">
        ${s.pill}
      </button>
    `
  ).join("");

  serviceMenu.querySelectorAll("[data-svc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeServiceId = btn.getAttribute("data-svc");
      const found = SERVICES.find((x) => x.id === activeServiceId);
      estimatedHours = found ? found.defaultHours : 8;
      renderServices();
    });
  });

  const cur = SERVICES.find((x) => x.id === activeServiceId) || SERVICES[0];
  const usd = estimatedHours * 15;
  const subj = encodeURIComponent(`Consulta freelance: ${cur.title}`);
  const body = encodeURIComponent(
    `Hola Edwin,\n\nVi tu estación virtual y me interesa: ${cur.title} (~${estimatedHours} h / USD $${usd}).\n\nResumen breve:\n- \n\nQuedo atento.`
  );

  serviceDetail.innerHTML = `
    <div class="service-head-row">
      <h3>${cur.title}</h3>
      <span class="g-badge ok">10–15 h/sem · UTC-5</span>
    </div>

    <div class="pipeline-row">
      ${cur.steps
        .map(
          (st, i) => `
          <div class="pipe-step">
            <div class="pipe-num">0${i + 1} · PASO</div>
            <strong>${st.title}</strong>
            <p>${st.desc}</p>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="service-bottom-grid">
      <div class="mini-panel">
        <h4>Entregables</h4>
        <ul>${cur.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
      </div>
      <div class="mini-panel">
        <h4>Alcance real</h4>
        <p>${cur.scope}</p>
      </div>
    </div>

    <div class="estimator-box">
      <div class="estimator-control">
        <label for="hoursSlider">
          <span>Estimador rápido de dedicación</span>
          <strong id="hoursLabel">${estimatedHours} horas</strong>
        </label>
        <input id="hoursSlider" type="range" min="2" max="15" step="1" value="${estimatedHours}" />
      </div>
      <div class="estimator-result">
        <small>Referencia ($15/h)</small>
        <strong id="estimateTotal">USD $${usd}</strong>
      </div>
    </div>

    <div class="service-cta">
      <a id="svcMailBtn" href="mailto:lordedwin10@hotmail.com?subject=${subj}&body=${body}" class="btn btn-primary btn-sm">✉️ Consultar servicio</a>
      <button id="copySvcBtn" type="button" class="btn btn-outline btn-sm">📋 Copiar plantilla</button>
    </div>
  `;

  const slider = document.getElementById("hoursSlider");
  const hrsLbl = document.getElementById("hoursLabel");
  const estTot = document.getElementById("estimateTotal");
  const mailBtn = document.getElementById("svcMailBtn");

  slider.addEventListener("input", (e) => {
    estimatedHours = Number(e.target.value);
    const valUsd = estimatedHours * 15;
    hrsLbl.textContent = `${estimatedHours} horas`;
    estTot.textContent = `USD $${valUsd}`;
    const updBody = encodeURIComponent(
      `Hola Edwin,\n\nVi tu estación virtual y me interesa: ${cur.title} (~${estimatedHours} h / USD $${valUsd}).\n\nResumen breve:\n- \n\nQuedo atento.`
    );
    mailBtn.href = `mailto:lordedwin10@hotmail.com?subject=${subj}&body=${updBody}`;
  });

  document.getElementById("copySvcBtn").addEventListener("click", async () => {
    const txt = `Hola Edwin, me interesa apoyo en "${cur.title}" (estimado: ${estimatedHours} horas / USD $${estimatedHours * 15}). Te cuento brevemente: [detalles].`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast("Plantilla copiada al portapapeles");
    } catch {
      showToast("Usa el botón 'Consultar servicio'");
    }
  });
}

// Copy Email
copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("lordedwin10@hotmail.com");
    showToast("Correo copiado: lordedwin10@hotmail.com");
  } catch {
    showToast("lordedwin10@hotmail.com");
  }
});

// Spotlight cursor tracking
function attachSpotlights() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    if (card.dataset.sb) return;
    card.dataset.sb = "1";
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// Animated Network Canvas
function initNetworkCanvas() {
  const canvas = document.getElementById("networkCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, nodes = [];
  const mouse = { x: -1000, y: -1000 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(36, Math.max(16, Math.floor(w / 42)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 1.2
    }));
  }

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = document.documentElement.getAttribute("data-theme") !== "light";
    const rgb = dark ? "56, 189, 248" : "2, 132, 199";

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${dark ? 0.42 : 0.25})`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < 135) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(${rgb}, ${((1 - d / 135) * (dark ? 0.16 : 0.1)).toFixed(3)})`;
          ctx.stroke();
        }
      }

      const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (md < 145) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(52, 211, 153, ${((1 - md / 145) * (dark ? 0.32 : 0.2)).toFixed(3)})`;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
}

// Init
renderTimelineWindow();
runTerminalCommand("status", true);
renderSkills();
renderServices();
attachSpotlights();
initNetworkCanvas();
