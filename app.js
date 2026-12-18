const EXPERIENCES = [
  {
    id: "kinpos",
    role: "Customer Support Engineer (Ingeniero de Soporte)",
    company: "KinPOS Corporation",
    period: "Jun. 2026 – Actualidad",
    location: "Bogotá D.C., Colombia",
    current: true,
    categories: ["apps", "helpdesk"],
    bullets: [
      "Atención y gestión de solicitudes e incidentes de clientes finales mediante Jira sobre aplicaciones financieras en producción.",
      "Primer nivel de soporte operativo en entornos productivos, diagnosticando incidencias mediante análisis de logs y verificación de datos transaccionales en bases de datos.",
      "Documentación de hallazgos técnicos, trazabilidad de casos y escalamiento estructurado hacia equipos especializados para garantizar la continuidad del servicio."
    ],
    tags: ["Jira", "Aplicaciones Financieras", "Análisis de Logs", "Validación en BD", "Soporte Operativo"]
  },
  {
    id: "asnet-plataforma",
    role: "Analista de Plataforma",
    company: "AS•NET",
    period: "Sep. 2023 – Dic. 2025",
    location: "Bogotá D.C., Colombia",
    current: false,
    categories: ["infra"],
    bullets: [
      "Administración operativa y soporte técnico de hardware y software en entornos de servidores Linux (RHEL, CentOS) y Windows.",
      "Monitoreo continuo, análisis de rendimiento de servidores y optimización de recursos para mejorar la estabilidad de las plataformas.",
      "Apoyo en el diseño e implementación de políticas de seguridad operativa para proteger la infraestructura de servidores.",
      "Documentación y actualización periódica de procesos, procedimientos y manuales de gestión de plataforma."
    ],
    tags: ["Linux RHEL", "CentOS", "Windows Server", "Monitoreo", "Seguridad Operativa", "Documentación"]
  },
  {
    id: "asnet-soporte",
    role: "Analista de Soporte",
    company: "AS•NET",
    period: "Mar. 2022 – Ago. 2023",
    location: "Bogotá D.C., Colombia",
    current: false,
    categories: ["apps", "helpdesk"],
    bullets: [
      "Resolución de incidencias técnicas orientadas a optimizar la disponibilidad y funcionalidad de las plataformas corporativas.",
      "Gestión de tickets de soporte para reducir los tiempos de resolución frente a los requerimientos de usuarios y áreas internas.",
      "Elaboración de informes de rendimiento para identificar oportunidades de mejora continua dentro del área de TI.",
      "Documentación técnica de procesos y capacitación a usuarios finales en colaboración con equipos multidisciplinarios de TI."
    ],
    tags: ["Soporte N2", "Gestión de Tickets", "Informes de Rendimiento", "Capacitación", "ITSM"]
  },
  {
    id: "emtelco",
    role: "Analista de Mesa de Servicios",
    company: "Emtelco SAS",
    period: "Nov. 2021 – Mar. 2022",
    location: "Bogotá D.C., Colombia",
    current: false,
    categories: ["helpdesk"],
    bullets: [
      "Diagnóstico y resolución de incidentes de hardware y software de forma remota y presencial mediante herramienta de gestión de tickets.",
      "Administración de equipos de recambio, creación de imágenes de software y alistamiento oportuno de estaciones de trabajo.",
      "Elaboración de documentación técnica, manuales de usuario y capacitación de nuevos integrantes del equipo en procedimientos y herramientas."
    ],
    tags: ["Mesa de Servicios", "Soporte Remoto", "Imágenes de Software", "Manuales Técnicos"]
  },
  {
    id: "indra-mesa",
    role: "Agente de Mesa de Servicios",
    company: "Indra Colombia",
    period: "Sep. 2020 – Ago. 2021",
    location: "Bogotá D.C., Colombia",
    current: false,
    categories: ["helpdesk", "infra"],
    bullets: [
      "Atención y soporte técnico de primer nivel a usuarios internos sobre hardware, software y aplicaciones corporativas.",
      "Diagnóstico, seguimiento y escalamiento de incidentes mediante Aranda en coordinación con áreas de soporte especializado.",
      "Gestión de cuentas de usuario, creación, modificación y control de accesos en entornos Windows / Active Directory y plataformas corporativas.",
      "Actualización de guías de usuario, procedimientos operativos y protocolos de atención de incidentes."
    ],
    tags: ["Aranda", "Active Directory", "Control de Accesos", "Windows", "Soporte N1"]
  },
  {
    id: "indra-sitio",
    role: "Técnico de Soporte en Sitio",
    company: "Indra Sistemas S.A.",
    period: "May. 2018 – Ene. 2020",
    location: "Bogotá D.C., Colombia",
    current: false,
    categories: ["helpdesk"],
    bullets: [
      "Soporte técnico presencial de primer nivel en hardware, software, periféricos y conectividad en estaciones de trabajo.",
      "Instalación, configuración, diagnóstico físico, reemplazo de componentes y mantenimiento preventivo/correctivo de equipos de cómputo.",
      "Actualización de sistemas operativos, controladores y aplicaciones conforme a lineamientos corporativos de TI, con trazabilidad en sistema de tickets."
    ],
    tags: ["Hardware", "Estaciones de Trabajo", "Conectividad", "Mantenimiento Preventivo"]
  }
];

const SKILLS = [
  {
    name: "Soporte Técnico Remoto N1/N2",
    category: "soporte",
    categoryLabel: "Soporte & Aplicaciones",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Diagnóstico estructurado de incidencias de software, hardware, conectividad y atención clara a usuarios finales."
  },
  {
    name: "Soporte a Aplicaciones en Producción",
    category: "soporte",
    categoryLabel: "Soporte & Aplicaciones",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Atención de incidentes en aplicaciones financieras, reproducción de casos, trazabilidad y escalamiento documentado."
  },
  {
    name: "Análisis de Logs y Troubleshooting",
    category: "soporte",
    categoryLabel: "Soporte & Aplicaciones",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Lectura e interpretación de registros de aplicación y servidor para aislar la causa raíz de fallos operativos."
  },
  {
    name: "Validación de Datos en Bases de Datos",
    category: "soporte",
    categoryLabel: "Soporte & Aplicaciones",
    level: "basico",
    levelLabel: "Nivel básico–intermedio",
    desc: "Consultas de verificación sobre datos transaccionales para confirmar el estado de operaciones reportadas por usuarios."
  },
  {
    name: "Jira",
    category: "itsm",
    categoryLabel: "ITSM & Documentación",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Gestión diaria de tickets de soporte, clasificación de incidentes, seguimiento de SLA y escalamiento a ingeniería."
  },
  {
    name: "ServiceNow, GLPI y Aranda",
    category: "itsm",
    categoryLabel: "ITSM & Documentación",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Experiencia práctica en múltiples plataformas ITSM para registro, priorización y control del ciclo de vida de incidencias."
  },
  {
    name: "Documentación Técnica y Manuales",
    category: "itsm",
    categoryLabel: "ITSM & Documentación",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Creación de guías operativas, protocolos de atención, informes de rendimiento y capacitación a usuarios y nuevos agentes."
  },
  {
    name: "Linux (RHEL y CentOS)",
    category: "servidores",
    categoryLabel: "Servidores & SO",
    level: "basico",
    levelLabel: "Nivel básico–intermedio",
    desc: "Administración operativa de servidores, revisión de servicios, monitoreo de rendimiento y documentación de procedimientos."
  },
  {
    name: "Windows y Windows Server",
    category: "servidores",
    categoryLabel: "Servidores & SO",
    level: "basico",
    levelLabel: "Nivel básico–intermedio",
    desc: "Soporte avanzado en estaciones de trabajo Windows y administración operativa básica–intermedia en entornos de servidor."
  },
  {
    name: "Monitoreo y Seguridad Operativa",
    category: "servidores",
    categoryLabel: "Servidores & SO",
    level: "basico",
    levelLabel: "Nivel básico–intermedio",
    desc: "Seguimiento de rendimiento, alertas operativas y apoyo en la aplicación de políticas de seguridad sobre servidores."
  },
  {
    name: "Active Directory (Cuentas, GPO y DNS base)",
    category: "identidad",
    categoryLabel: "Identidad & M365",
    level: "operativo",
    levelLabel: "Dominio operativo",
    desc: "Altas, bajas, permisos y control de accesos de usuarios, junto con fundamentos operativos de GPO y DNS."
  },
  {
    name: "Microsoft 365 / Office 365",
    category: "identidad",
    categoryLabel: "Identidad & M365",
    level: "basico",
    levelLabel: "Nivel básico–intermedio",
    desc: "Soporte operativo a usuarios en correo, cuentas, licencias y herramientas colaborativas del ecosistema Microsoft 365."
  }
];

const SERVICES = [
  {
    id: "helpdesk",
    shortTitle: "Soporte Técnico Remoto N1/N2",
    tagline: "Resolución ágil de incidentes a usuarios y equipos remotos",
    title: "Soporte Técnico Remoto y Mesa de Ayuda (N1/N2)",
    rate: "Desde USD $15 / hora · Bolsa o puntual",
    summary:
      "Atención ordenada y cercana en español para resolver incidentes de software, estaciones de trabajo Windows, accesos y herramientas corporativas sin frenar a tu equipo.",
    steps: [
      {
        title: "Recepción y triage",
        desc: "Clasifico el incidente, prioridad e impacto en tu herramienta de tickets o canal acordado."
      },
      {
        title: "Diagnóstico remoto",
        desc: "Aíslo la causa raíz en equipo o cuenta de usuario aplicando soluciones verificadas."
      },
      {
        title: "Cierre documentado",
        desc: "Entrego registro claro de la solución y recomendaciones para evitar recurrencias."
      }
    ],
    deliverables: [
      "Atención por horas o paquete semanal (10–15 h/sem UTC-5).",
      "Resolución remota de fallos de software, conectividad y cuentas.",
      "Bitácora de casos resueltos y pendientes escalados."
    ],
    scope:
      "Ideal para PYMEs y equipos remotos en horario nocturno (UTC-5) o soporte asíncrono. Atención en español (lectura técnica en inglés A2–B1)."
  },
  {
    id: "apps",
    shortTitle: "Soporte de Aplicaciones y Logs",
    tagline: "Diagnóstico en entornos productivos con logs y validación BD",
    title: "Soporte Técnico a Aplicaciones, Logs y Validación en BD",
    rate: "Desde USD $15 / hora · Proyecto o bolsa",
    summary:
      "Apoyo especializado en primer nivel técnico para aplicaciones en producción: reviso tickets en Jira, analizo logs de error y verifico datos en base de datos para acelerar el diagnóstico.",
    steps: [
      {
        title: "Reproducción y evidencia",
        desc: "Recopilo contexto del usuario, hora exacta del evento y trazabilidad en Jira."
      },
      {
        title: "Análisis de logs y BD",
        desc: "Reviso registros de aplicación y valido el estado de los datos/transacciones."
      },
      {
        title: "Solución o escalamiento limpio",
        desc: "Resuelvo casos operativos o escalo al equipo de desarrollo con evidencia técnica precisa."
      }
    ],
    deliverables: [
      "Tickets analizados con causa probable y extractos de log relevantes.",
      "Validación de consistencia de datos reportados por clientes.",
      "Documentación de incidentes frecuentes para base de conocimiento."
    ],
    scope:
      "Enfocado en diagnóstico, trazabilidad y soporte operativo; no incluye desarrollo de nuevas funcionalidades de software."
  },
  {
    id: "servers",
    shortTitle: "Servidores Linux (RHEL/CentOS) & Windows",
    tagline: "Mantenimiento operativo, rendimiento y documentación",
    title: "Soporte Operativo en Servidores Linux (RHEL/CentOS) y Windows",
    rate: "Desde USD $15 / hora · Tareas acotadas",
    summary:
      "Acompañamiento operativo de nivel básico–intermedio para revisar servicios, consumo de recursos, estabilidad y documentación en servidores Linux (RHEL/CentOS) y Windows.",
    steps: [
      {
        title: "Revisión de estado",
        desc: "Verifico servicios activos, uso de CPU/memoria/disco y registros del sistema."
      },
      {
        title: "Estabilización operativa",
        desc: "Aplico ajustes preventivos, limpieza controlada y validaciones básicas de seguridad."
      },
      {
        title: "Informe y manual",
        desc: "Entrego reporte de hallazgos y guía paso a paso de lo ejecutado."
      }
    ],
    deliverables: [
      "Diagnóstico operativo de rendimiento y salud del servidor.",
      "Revisión y documentación de servicios críticos y tareas periódicas.",
      "Checklist de buenas prácticas básicas de seguridad operativa."
    ],
    scope:
      "Nivel básico–intermedio: ideal para mantenimiento operativo y troubleshooting puntual. No ofrezco arquitectura cloud avanzada ni migraciones complejas de alta disponibilidad."
  },
  {
    id: "ad-m365",
    shortTitle: "Active Directory y Microsoft 365",
    tagline: "Gestión operativa de usuarios, accesos, correo y GPO/DNS base",
    title: "Administración Operativa de Active Directory y Microsoft 365",
    rate: "Desde USD $15 / hora · Tareas puntuales",
    summary:
      "Ordena altas, bajas, permisos, grupos de seguridad y soporte operativo diario en entornos Windows / Active Directory y cuentas de Microsoft 365.",
    steps: [
      {
        title: "Auditoría de cuentas",
        desc: "Identifico usuarios, grupos, permisos y licencias que requieren orden o corrección."
      },
      {
        title: "Ajuste controlado",
        desc: "Ejecuto cambios de accesos, cuentas, correo y configuraciones base de GPO/DNS."
      },
      {
        title: "Entrega de inventario",
        desc: "Entrego listado actualizado de cambios y matriz clara de permisos."
      }
    ],
    deliverables: [
      "Gestión ordenada de onboarding/offboarding de usuarios y accesos.",
      "Soporte operativo en cuentas, buzones y licencias de Microsoft 365.",
      "Documentación clara de cambios aplicados."
    ],
    scope:
      "Nivel operativo y configuraciones base (no incluye despliegues avanzados de Intune o arquitecturas complejas de SharePoint)."
  },
  {
    id: "itsm",
    shortTitle: "Organización ITSM y Documentación",
    tagline: "Manuales técnicos, protocolos y orden en Jira / GLPI / ServiceNow",
    title: "Documentación Técnica y Organización de Flujos ITSM",
    rate: "Desde USD $15 / hora · Proyecto fijo",
    summary:
      "Transformo conocimiento disperso en manuales claros, guías de usuario y protocolos de atención listos para reducir tiempos de respuesta en tu mesa de servicios.",
    steps: [
      {
        title: "Levantamiento de procesos",
        desc: "Identifico incidentes repetitivos y cuellos de botella en la atención actual."
      },
      {
        title: "Estandarización",
        desc: "Redacto guías paso a paso, plantillas de respuesta y rutas de escalamiento."
      },
      {
        title: "Transferencia al equipo",
        desc: "Entrego documentación editable lista para publicar en tu portal o base de conocimiento."
      }
    ],
    deliverables: [
      "Manuales operativos y guías de usuario final en español claro.",
      "Protocolos de clasificación y escalamiento para Jira, GLPI, ServiceNow o Aranda.",
      "Plantillas de respuesta rápida para acelerar el soporte diario."
    ],
    scope:
      "Ideal como proyecto puntual de precio fijo con entregables claros y verificables desde el inicio."
  }
];

// State
let activeExpFilter = "all";
let allTimelineOpen = false;
let activeSkillFilter = "all";
let skillQuery = "";
let activeServiceId = SERVICES[0].id;

// Elements
const timelineContainer = document.getElementById("timelineContainer");
const toggleAllTimelineBtn = document.getElementById("toggleAllTimeline");
const skillsContainer = document.getElementById("skillsContainer");
const skillsEmpty = document.getElementById("skillsEmpty");
const skillSearchInput = document.getElementById("skillSearch");
const serviceMenu = document.getElementById("serviceMenu");
const serviceDetail = document.getElementById("serviceDetail");
const themeToggle = document.getElementById("themeToggle");
const copyEmailBtn = document.getElementById("copyEmailBtn");

// Theme management
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("edwin-portfolio-theme", theme);
  const icon = themeToggle.querySelector(".theme-icon");
  if (icon) {
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

const savedTheme = localStorage.getItem("edwin-portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Render Timeline
function renderTimeline() {
  const filtered = EXPERIENCES.filter(
    (item) => activeExpFilter === "all" || item.categories.includes(activeExpFilter)
  );

  timelineContainer.innerHTML = filtered
    .map((item, idx) => {
      const isOpen = allTimelineOpen || idx < 2;
      return `
        <article class="timeline-item ${item.current ? "current" : ""} ${isOpen ? "open" : ""}" data-id="${item.id}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <button class="timeline-trigger" type="button" aria-expanded="${isOpen}">
            <div>
              <div class="timeline-role">${item.role}</div>
              <div class="timeline-company">${item.company} · ${item.location}</div>
            </div>
            <div class="timeline-meta">
              <span class="badge-period">${item.period}</span>
              <span class="chevron" aria-hidden="true">▼</span>
            </div>
          </button>
          <div class="timeline-content">
            <ul class="timeline-bullets">
              ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  timelineContainer.querySelectorAll(".timeline-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".timeline-item");
      const nowOpen = card.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(nowOpen));
    });
  });
}

document.querySelectorAll("[data-exp-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-exp-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeExpFilter = btn.getAttribute("data-exp-filter");
    renderTimeline();
  });
});

toggleAllTimelineBtn.addEventListener("click", () => {
  allTimelineOpen = !allTimelineOpen;
  toggleAllTimelineBtn.textContent = allTimelineOpen ? "Contraer historial" : "Expandir todos";
  renderTimeline();
});

// Render Skills
function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderSkills() {
  const q = normalize(skillQuery.trim());
  const filtered = SKILLS.filter((skill) => {
    const matchCat = activeSkillFilter === "all" || skill.category === activeSkillFilter;
    const matchText =
      !q ||
      normalize(skill.name).includes(q) ||
      normalize(skill.desc).includes(q) ||
      normalize(skill.categoryLabel).includes(q);
    return matchCat && matchText;
  });

  skillsEmpty.classList.toggle("hidden", filtered.length > 0);
  skillsContainer.innerHTML = filtered
    .map(
      (skill) => `
      <article class="skill-card">
        <div class="skill-top">
          <div class="skill-name">${skill.name}</div>
          <span class="level-badge ${skill.level}">${skill.levelLabel}</span>
        </div>
        <p class="skill-desc">${skill.desc}</p>
        <div class="skill-cat">${skill.categoryLabel}</div>
      </article>
    `
    )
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

skillSearchInput.addEventListener("input", (e) => {
  skillQuery = e.target.value;
  renderSkills();
});

// Render Service Simulator
function renderServices() {
  serviceMenu.innerHTML = SERVICES.map(
    (svc) => `
      <button
        type="button"
        role="tab"
        aria-selected="${svc.id === activeServiceId}"
        class="service-btn ${svc.id === activeServiceId ? "active" : ""}"
        data-service-id="${svc.id}"
      >
        <strong>${svc.shortTitle}</strong>
        <small>${svc.tagline}</small>
      </button>
    `
  ).join("");

  serviceMenu.querySelectorAll("[data-service-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeServiceId = btn.getAttribute("data-service-id");
      renderServices();
    });
  });

  const current = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];
  const mailSubject = encodeURIComponent(`Consulta freelance: ${current.shortTitle}`);
  const mailBody = encodeURIComponent(
    `Hola Edwin,\n\nVi tu portafolio y me interesa conversar sobre: ${current.title}.\n\nContexto breve de mi necesidad:\n- \n\nQuedo atento.`
  );

  serviceDetail.innerHTML = `
    <div class="service-detail-head">
      <div>
        <span class="eyebrow">Flujo de trabajo y alcance</span>
        <h3>${current.title}</h3>
      </div>
      <span class="rate-pill">${current.rate}</span>
    </div>

    <p class="service-summary">${current.summary}</p>

    <div class="workflow-steps">
      ${current.steps
        .map(
          (step, idx) => `
          <div class="workflow-step">
            <div class="step-num">PASO 0${idx + 1}</div>
            <strong>${step.title}</strong>
            <p>${step.desc}</p>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="service-columns">
      <div class="detail-box">
        <h4>Entregables concretos</h4>
        <ul>
          ${current.deliverables.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-box">
        <h4>Alcance transparente</h4>
        <p class="scope-note">${current.scope}</p>
      </div>
    </div>

    <div class="service-cta">
      <a href="mailto:lordedwin10@hotmail.com?subject=${mailSubject}&body=${mailBody}" class="btn btn-primary">
        Consultar por este servicio
      </a>
      <button type="button" class="btn btn-outline" id="copyServicePrompt">
        Copiar plantilla de consulta
      </button>
    </div>
  `;

  const copyServiceBtn = document.getElementById("copyServicePrompt");
  if (copyServiceBtn) {
    copyServiceBtn.addEventListener("click", async () => {
      const text = `Hola Edwin, me interesa apoyo en "${current.title}". Te comparto brevemente lo que necesitamos: [descripción].`;
      try {
        await navigator.clipboard.writeText(text);
        copyServiceBtn.textContent = "¡Plantilla copiada!";
        setTimeout(() => {
          copyServiceBtn.textContent = "Copiar plantilla de consulta";
        }, 2000);
      } catch {
        copyServiceBtn.textContent = "Usa el botón de correo";
      }
    });
  }
}

// Copy email
copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("lordedwin10@hotmail.com");
    copyEmailBtn.textContent = "¡Correo copiado!";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copiar correo";
    }, 2000);
  } catch {
    copyEmailBtn.textContent = "lordedwin10@hotmail.com";
  }
});

// Init
document.getElementById("currentYear").textContent = new Date().getFullYear();
renderTimeline();
renderSkills();
renderServices();
