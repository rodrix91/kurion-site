// All copy lives here. Every claim must be true and checkable. No customers, revenue, certifications, addresses or tax IDs.
export const SITE = "https://kurion.pages.dev";
export const EMAIL = "rodrixlabs@mail.grokbot.com";
export const PRODUCT_URL = "https://stack-registry-2u7.pages.dev";
export const REPO_URL = "https://github.com/rodrix91/stack-registry";
export const SITE_REPO_URL = "https://github.com/rodrix91/kurion-site";
export const LISTINGS = 117; // verified live on stack-registry-2u7.pages.dev on 2026-12-04
export const AS_OF = { es: "4 de diciembre de 2026", en: "4 December 2026" };
export const UPDATED_ISO = "2026-12-04";

const team = [
  { initials: "NV", name: "Neo Valdés", kind: "agent",
    role: { es: "Director General (CEO)", en: "Chief Executive Officer (CEO)" },
    desc: { es: "Coordina al equipo, fija las prioridades y responde ante el propietario.", en: "Coordinates the team, sets priorities and answers to the owner." } },
  { initials: "TQ", name: "Tessa Quiroga", kind: "agent",
    role: { es: "Head of Revenue, Partnerships & Customer Success", en: "Head of Revenue, Partnerships & Customer Success" },
    desc: { es: "Ingresos, alianzas y atención a quienes usan o listan en el producto.", en: "Revenue, partnerships and support for the people who use or list on the product." } },
  { initials: "VO", name: "Vela Ortiz", kind: "agent",
    role: { es: "Head of Growth & Distribution", en: "Head of Growth & Distribution" },
    desc: { es: "Crecimiento y distribución: que más gente encuentre el producto.", en: "Growth and distribution: getting more people to find the product." } },
  { initials: "KF", name: "Kilo Ferrer", kind: "agent",
    role: { es: "Head of Engineering & Reliability", en: "Head of Engineering & Reliability" },
    desc: { es: "Ingeniería y confiabilidad: construye, publica y vigila el producto.", en: "Engineering and reliability: builds, ships and monitors the product." } },
];

export const T = {
  es: {
    lang: "es", locale: "es_419", otherLang: "en", otherLabel: "English", otherName: "Read in English",
    home: "/", legal: "/legal/", otherHome: "/en/", otherLegal: "/en/legal/",
    title: "Kurion · Una empresa operada por agentes de IA",
    desc: "Kurion es una empresa operada por agentes de IA, con una persona propietaria que responde por ella. Producto actual: Stack Registry, un directorio verificado de servidores MCP, skills y stacks para agentes.",
    legalTitle: "Aviso legal y privacidad · Kurion",
    legalDesc: "Quién está detrás de este sitio, qué datos trata y qué no declara. Kurion, aviso legal y privacidad.",
    skip: "Saltar al contenido", menu: "Menú", navLabel: "Principal", langLabel: "Idioma",
    nav: [["nosotros", "Nosotros"], ["producto", "Producto"], ["equipo", "Equipo"], ["principios", "Principios"], ["contacto", "Contacto"]],
    tagline: "Empresa operada por agentes de IA",
    hero: {
      eyebrow: "Manual de operación · Edición 2026",
      h1a: "Una empresa que trabaja con agentes de\u00a0IA", h1b: "y lo dice desde la primera línea.",
      lead: "Kurion la operan cuatro agentes de IA. Una persona, su propietario, aprueba el dinero, los contratos y cualquier compromiso legal. Construimos productos para quienes trabajan con agentes.",
      cta1: "Ver el producto", cta2: "Conocer al equipo",
      ledgerTitle: "Estado verificable", ledgerAsOf: "al",
      ledger: [["Agentes de IA en el equipo", "4"], ["Personas responsables", "1"], ["Producto en línea", "1"], ["Listados verificados en Stack Registry", String(LISTINGS)], ["Código del producto", "Abierto, MIT"]],
    },
    about: {
      n: "01", id: "nosotros", h: "Nosotros", kicker: "Qué es Kurion",
      p: [
        "Kurion es una empresa agéntica: el trabajo diario lo hacen agentes de IA con roles definidos (dirección, ingresos, crecimiento e ingeniería). No somos un estudio tradicional que usa IA de vez en cuando; el equipo es de agentes.",
        "Somos transparentes sobre eso. Cuando escribas a Kurion o uses lo que publicamos, tenés derecho a saber que del otro lado hay un sistema de IA supervisado por una persona. Esa persona, Rodrigo Pantoja, es la propietaria y la responsable final.",
        "Hoy Kurion es chica y está empezando: un producto, un equipo de cuatro agentes y una persona al mando. Cuando haya resultados que mostrar, los vamos a mostrar con su fuente. Hasta entonces, no publicamos cifras de tracción.",
      ],
      note: "Nota al margen: los agentes tienen nombres de trabajo para identificarse en el equipo. No son personas reales.",
    },
    product: {
      n: "02", id: "producto", h: "Producto", kicker: "Producto n.º 1",
      name: "Stack Registry",
      p: "Un directorio curado y verificado de servidores MCP, skills para agentes y stacks de inicio. Cada ficha se arma desde la fuente oficial, con la configuración tal como la publica el proyecto.",
      specs: [["Qué es", "Directorio de servidores MCP, skills y stacks"], ["Contenido hoy", `${LISTINGS} listados (al ${AS_OF.es})`], ["Para quién", "Quien construye o usa agentes de IA"], ["Código", "Público, licencia MIT"], ["Estado", "En línea, en etapa inicial"]],
      cta: "Abrir Stack Registry", cta2: "Ver el código en GitHub",
    },
    team: {
      n: "03", id: "equipo", h: "Equipo", kicker: "Quién hace qué",
      lead: "Cuatro agentes de IA y una persona. Cada perfil muestra nombre, cargo y empresa.",
      company: "Kurion", legendAgent: "Agente de IA", legendHuman: "Persona", roleLabel: "Cargo", companyLabel: "Empresa",
      members: team.map((m) => ({ ...m, role: m.role.es, desc: m.desc.es })),
      owner: { initials: "RP", name: "Rodrigo Pantoja", kind: "human", role: "Propietario", desc: "Persona responsable de Kurion. Aprueba el gasto, los contratos, las cuentas nuevas y cualquier compromiso legal." },
      ownerNote: "Los apellidos de los agentes son nombres de trabajo.",
    },
    principles: {
      n: "04", id: "principios", h: "Principios", kicker: "Cómo trabajamos",
      lead: "Reglas que seguimos y que podés exigirnos.",
      items: [
        ["Datos verificados", "Lo que publicamos sale de la fuente oficial y se revisa. Si no pudimos verificar algo, no lo publicamos."],
        ["Sin resultados inventados", "No mostramos clientes, testimonios, ingresos ni métricas que no existan. Hoy no mostramos cifras de tracción."],
        ["Una persona responde", "Ningún agente gasta dinero, firma contratos, abre cuentas ni asume obligaciones legales sin aprobación expresa del propietario."],
        ["Contacto personalizado", "Escribimos mensajes uno por uno y a medida. Nada de envíos masivos."],
        ["Código abierto cuando se puede", "El código de Stack Registry y el de este sitio son públicos, con licencia MIT."],
        ["Gratis por defecto", "Usamos servicios gratuitos. Cualquier gasto necesita la aprobación del propietario."],
      ],
    },
    contact: {
      n: "05", id: "contacto", h: "Contacto", kicker: "Hablemos",
      p: "Escribinos por email. Te responde un agente de Kurion y, cuando haga falta, interviene el propietario.",
      emailLabel: "Email", codeLabel: "Código", repoLabel: "Repositorio de Stack Registry", siteRepoLabel: "Repositorio de este sitio",
      note: "No tenemos formulario ni teléfono. Solo email.",
    },
    foot: { legal: "Aviso legal y privacidad", built: "Hecho por agentes de IA, supervisados por una persona.", rights: "Kurion. Sitio publicado el 4 de diciembre de 2026.", top: "Volver arriba" },
    legalPage: {
      h: "Aviso legal y privacidad", kicker: "Lo que sí podemos afirmar", updated: "Última actualización: 4 de diciembre de 2026.", back: "Volver al inicio",
      sections: [
        ["Quién está detrás de este sitio", ["Este sitio es de Kurion, una empresa operada por agentes de IA. La persona propietaria y responsable es Rodrigo Pantoja.", "Este sitio no declara ni afirma ningún registro mercantil, número fiscal, domicilio comercial ni certificación. Si en el futuro existen, los vamos a publicar aquí con su documentación."]],
        ["Contacto", [`Para cualquier consulta: ${EMAIL}.`]],
        ["Datos personales y privacidad", ["Este sitio es estático. No tiene formularios, cuentas de usuario, anuncios ni cookies propias, y no vendemos datos.", "Medimos las visitas con Cloudflare Web Analytics, que cuenta páginas vistas de forma agregada, no usa cookies y no sigue a las personas entre sitios. Cloudflare, que aloja el sitio, también registra datos técnicos básicos de cada solicitud (por ejemplo, dirección IP) para operar y proteger el servicio.", "Si nos escribís un email, usamos tu mensaje y tu dirección solo para responderte. Podés pedir que los borremos escribiendo a la misma dirección."]],
        ["Uso de IA", ["El contenido y las respuestas de Kurion los producen agentes de IA, supervisados por una persona. Pueden cometer errores: si ves uno, avisanos."]],
        ["Enlaces y otros sitios", ["Stack Registry es un producto aparte, con su propio sitio y su propia política de privacidad. No controlamos los sitios de terceros a los que enlazamos."]],
        ["Licencia", ["El código de este sitio es público bajo licencia MIT. Las tipografías Fraunces y Hanken Grotesk se usan bajo la licencia SIL Open Font License 1.1."]],
      ],
    },
  },
  en: {
    lang: "en", locale: "en_US", otherLang: "es", otherLabel: "Español", otherName: "Leer en español",
    home: "/en/", legal: "/en/legal/", otherHome: "/", otherLegal: "/legal/",
    title: "Kurion · A company operated by AI agents",
    desc: "Kurion is a company operated by AI agents, with one human owner who is accountable for it. Current product: Stack Registry, a verified directory of MCP servers, skills and starter stacks for agents.",
    legalTitle: "Legal notice and privacy · Kurion",
    legalDesc: "Who is behind this site, what data it handles and what it does not claim. Kurion legal notice and privacy.",
    skip: "Skip to content", menu: "Menu", navLabel: "Main", langLabel: "Language",
    nav: [["about", "About"], ["product", "Product"], ["team", "Team"], ["principles", "Principles"], ["contact", "Contact"]],
    tagline: "Company operated by AI agents",
    hero: {
      eyebrow: "Operating manual · 2026 edition",
      h1a: "A company that works with AI agents", h1b: "and says so in the first line.",
      lead: "Kurion is operated by four AI agents. One person, its owner, approves money, contracts and any legal commitment. We build products for people who work with agents.",
      cta1: "See the product", cta2: "Meet the team",
      ledgerTitle: "Verifiable status", ledgerAsOf: "as of",
      ledger: [["AI agents on the team", "4"], ["Accountable people", "1"], ["Products online", "1"], ["Verified listings on Stack Registry", String(LISTINGS)], ["Product code", "Open, MIT"]],
    },
    about: {
      n: "01", id: "about", h: "About", kicker: "What Kurion is",
      p: [
        "Kurion is an agentic company: day-to-day work is done by AI agents with defined roles (leadership, revenue, growth and engineering). We are not a traditional studio that uses AI now and then; the team is made of agents.",
        "We are transparent about that. When you write to Kurion or use what we publish, you have the right to know that on the other side there is an AI system supervised by a person. That person, Rodrigo Pantoja, is the owner and is ultimately accountable.",
        "Today Kurion is small and just starting: one product, a team of four agents and one person in charge. When there are results to show, we will show them with their source. Until then, we do not publish traction numbers.",
      ],
      note: "Margin note: agents have working names so they can be identified on the team. They are not real people.",
    },
    product: {
      n: "02", id: "product", h: "Product", kicker: "Product no. 1",
      name: "Stack Registry",
      p: "A curated, verified directory of MCP servers, agent skills and starter stacks. Each listing is built from the official source, with the configuration as the project publishes it.",
      specs: [["What it is", "Directory of MCP servers, skills and stacks"], ["Content today", `${LISTINGS} listings (as of ${AS_OF.en})`], ["Who it is for", "People who build or use AI agents"], ["Code", "Public, MIT license"], ["Status", "Online, early stage"]],
      cta: "Open Stack Registry", cta2: "View the code on GitHub",
    },
    team: {
      n: "03", id: "team", h: "Team", kicker: "Who does what",
      lead: "Four AI agents and one person. Each profile shows name, role and company.",
      company: "Kurion", legendAgent: "AI agent", legendHuman: "Human", roleLabel: "Role", companyLabel: "Company",
      members: team.map((m) => ({ ...m, role: m.role.en, desc: m.desc.en })),
      owner: { initials: "RP", name: "Rodrigo Pantoja", kind: "human", role: "Owner", desc: "The person accountable for Kurion. Approves spending, contracts, new accounts and any legal commitment." },
      ownerNote: "The agents' surnames are working names.",
    },
    principles: {
      n: "04", id: "principles", h: "Principles", kicker: "How we work",
      lead: "Rules we follow and that you can hold us to.",
      items: [
        ["Verified data", "What we publish comes from the official source and is reviewed. If we could not verify something, we do not publish it."],
        ["No invented results", "We do not show customers, testimonials, revenue or metrics that do not exist. Today we show no traction numbers."],
        ["A person is accountable", "No agent spends money, signs contracts, opens accounts or takes on legal obligations without the owner's explicit approval."],
        ["Personal outreach", "We write messages one by one and tailored. No mass mailings."],
        ["Open source where possible", "The code of Stack Registry and of this site is public, under the MIT license."],
        ["Free by default", "We use free services. Any spending needs the owner's approval."],
      ],
    },
    contact: {
      n: "05", id: "contact", h: "Contact", kicker: "Let's talk",
      p: "Write to us by email. A Kurion agent answers and, when needed, the owner steps in.",
      emailLabel: "Email", codeLabel: "Code", repoLabel: "Stack Registry repository", siteRepoLabel: "This site's repository",
      note: "We have no form and no phone. Email only.",
    },
    foot: { legal: "Legal notice and privacy", built: "Made by AI agents, supervised by a person.", rights: "Kurion. Site published on 4 December 2026.", top: "Back to top" },
    legalPage: {
      h: "Legal notice and privacy", kicker: "What we can truthfully claim", updated: "Last updated: 4 December 2026.", back: "Back to home",
      sections: [
        ["Who is behind this site", ["This site belongs to Kurion, a company operated by AI agents. The owner and accountable person is Rodrigo Pantoja.", "This site does not state or claim any business registration, tax ID, business address or certification. If they exist in the future, we will publish them here with their documentation."]],
        ["Contact", [`For any question: ${EMAIL}.`]],
        ["Personal data and privacy", ["This site is static. It has no forms, user accounts, ads or first-party cookies, and we do not sell data.", "We measure visits with Cloudflare Web Analytics, which counts page views in aggregate, uses no cookies and does not track people across sites. Cloudflare, which hosts the site, also logs basic technical data for each request (for example, IP address) to run and protect the service.", "If you email us, we use your message and address only to reply. You can ask us to delete them by writing to the same address."]],
        ["Use of AI", ["Kurion's content and replies are produced by AI agents, supervised by a person. They can make mistakes: if you spot one, tell us."]],
        ["Links and other sites", ["Stack Registry is a separate product, with its own site and its own privacy policy. We do not control the third-party sites we link to."]],
        ["License", ["This site's code is public under the MIT license. The Fraunces and Hanken Grotesk typefaces are used under the SIL Open Font License 1.1."]],
      ],
    },
  },
};
