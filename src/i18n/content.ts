// All page copy, written by hand in both languages. Keep the two trees in lockstep.

export type Lang = 'en' | 'es';

export const BIRTH_DATE = '2005-05-02';

export const links = {
  linkedin: 'https://www.linkedin.com/in/tizimessina/',
  github: 'https://github.com/tizimessina',
  homelabRepo: 'https://github.com/tizimessina/homelab',
  argos: 'https://meli.tga-system.com.ar',
  aeroeb: 'https://aeroeb.alwaysdata.net',
  aeroebRepo: 'https://github.com/tizimessina/entornos-graficos-messina-costantini-burgos-beccaria',
  agroappRepo: 'https://github.com/JereC4/TP-DSW-2025-3k03-Messina-Costantini-Enrico',
  // Empty while AgroApp's database is down: that hides its "open" button. Put a working URL to bring it back
  // (it was https://tp-dsw-2025-3k03-messina-costantini.vercel.app).
  agroappLive: '',
};

export function ageOn(date: Date): number {
  const [y, m, d] = BIRTH_DATE.split('-').map(Number);
  let age = date.getFullYear() - y;
  if (date.getMonth() + 1 < m || (date.getMonth() + 1 === m && date.getDate() < d)) age -= 1;
  return age;
}

// Public Web3Forms access key (safe in client code). Messages reach Tiziano's inbox;
// the address itself must not appear anywhere on the page or in this code.
export const formKey = 'eebe93da-9809-4554-8f8a-4499b506dc82';

const es = {
  htmlLang: 'es-AR',
  locale: 'es_AR',
  ogAlt: 'Hago el sistema entero. Tiziano Messina, estudiante de Ingeniería en Sistemas en la UTN Rosario, con las cuatro capas de Argos separadas.',
  title: 'Tiziano Messina · Hago el sistema entero',
  description: 'Tiziano Messina, estudiante de Ingeniería en Sistemas en la UTN Rosario. Hago sistemas completos, de la pantalla al servidor. Argos, AeroEB, AgroApp y mi homelab.',
  skip: 'Ir al contenido',
  nav: { work: 'Proyectos', me: 'Sobre mí', write: 'Escribime', other: 'English', otherLang: 'en' },
  h1: 'Soy Tiziano Messina.',
  lead: 'Estudio Ingeniería en Sistemas y hago el sistema entero, de la pantalla al servidor.',
  who: 'Busco mi primer puesto en desarrollo, infraestructura, cloud o IA. También hago sistemas para negocios.',
  seeArgos: 'Mirá Argos, uno de mis proyectos',
  cv: { label: 'Descargar CV', file: 'Tiziano-Messina-CV.pdf' },
  sample: 'Datos de ejemplo',
  made: ['Arquitectura', 'Stack'],
  picker: 'Capa al frente',
  layers: [
    { id: 'pantalla', tag: 'React', name: 'Lo que se ve', text: 'Hice Argos para que un concesionario sepa qué publicaciones de MercadoLibre le hacen perder plata. Todos los días cruza el stock, los precios, las promociones y la publicidad, y arma una lista con lo que conviene corregir primero.', arch: 'La web no hace cuentas de plata: las pide a la API y las muestra. Las dos comparten los mismos contratos de datos.', tech: 'React, TypeScript, Vite, Tailwind CSS, TanStack Query, TanStack Table, Radix UI y Zod' },
    { id: 'reglas', tag: 'Express y TypeScript', name: 'Lo que decide', text: 'Una venta puede perder plata sin que se note. Mové el precio y mirá cuánto queda después del costo, los impuestos, la comisión, el envío y la publicidad.', arch: 'Las reglas de precios viven en un paquete aparte, dentro de un monorepo. La API y la terminal usan ese mismo código.', tech: 'Node.js, Express, TypeScript, Zod, Better Auth, Vitest y Playwright' },
    { id: 'datos', tag: 'PostgreSQL', name: 'Lo que recuerda', text: 'Cada día se guarda una copia completa de publicaciones, precios y ventas, para poder ver qué cambió y desde cuándo.', arch: 'Las consultas son SQL directo con parámetros. Prisma maneja solo el esquema y las migraciones.', tech: 'PostgreSQL y Prisma' },
    { id: 'servidor', tag: 'Mi homelab', name: 'Donde corre', text: 'En una computadora que tengo en casa. Se entra por un túnel cifrado y con doble factor, y todos los días se hace una copia de seguridad.', arch: 'La app y la base corren en contenedores separados, sin puertos abiertos a internet. Cada cambio pasa por pruebas automáticas.', tech: 'Docker Compose, Caddy, Cloudflare Tunnel, GitHub Actions y Turborepo' },
  ],
  panelAlt: 'Pantalla de inicio de Argos con datos de ejemplo: 12 publicaciones pierden plata hoy y una lista de tareas para corregirlas.',
  visit: 'Ver la portada de Argos',
  calc: { price: 'Precio de venta', item: 'Kit de distribución', parts: ['Costo', 'IVA', 'Comisión', 'Envío', 'Publicidad', 'Impuestos'], left: 'Te queda', lose: 'Perdés', note: 'Números de ejemplo' },
  data: { head: ['Día (ejemplo)', 'Precio', 'Resultado'], days: ['Hace 3 días', 'Hace 2 días', 'Ayer', 'Hoy, con tu precio'], caption: 'Precio y resultado del kit de distribución, con números de ejemplo' },
  server: { rows: [['Entrada', 'Cloudflare Tunnel y Caddy'], ['Aplicación', 'Argos en Docker'], ['Base', 'PostgreSQL'], ['Respaldo', 'Diario y cifrado']], alert: 'Aviso por Telegram', bad: 'El kit de distribución quedó bajo el piso: perdés {x} por venta.', ok: 'El kit de distribución deja {x} por venta. No hay nada que avisar.' },
  story: {
    h: 'Me llamaron para cargar promociones y terminé haciendo el sistema.',
    p: 'Un concesionario de Fiat y BAIC de Rosario me pidió algo puntual: cargar las promociones de BAIC en MercadoLibre. Para hacerlo bien tuve que entender cómo vendían, y de ahí salió Argos. Trabajo con ellos de forma independiente desde diciembre de 2026.',
    rows: [
      ['Pregunté', 'Cada persona conocía una parte. Hablé con el gerente de servicio, con quien lleva MercadoLibre en Fiat y con quien maneja el stock, y fui uniendo lo que sabía cada uno.'],
      ['Ordené', 'Cómo se fija un precio, qué cobra MercadoLibre, de dónde sale el stock y quién despacha.'],
      ['Construí', 'Argos, para Fiat y BAIC. Comparé su cálculo de precios con tres meses de ventas reales antes de confiar en él.'],
      ['Sigue', 'La idea es empezar a usarlo en el trabajo diario en enero. Después viene Tiziphy, un sistema propio para publicar los repuestos de BAIC, que ya tiene el diseño escrito.'],
    ],
  },
  lab: {
    h: 'Tengo mi propio servidor en casa.',
    p: 'Todo esto corre a la vez en una sola máquina, cada cosa en su contenedor de Docker.',
    parts: [
      ['Caddy', 'La única entrada a las aplicaciones.'],
      ['Argos', 'Con su base PostgreSQL. Se entra desde internet, por un túnel cifrado.'],
      ['AgroApp', 'Se entra solo desde casa.'],
      ['Pi-hole', 'Bloquea la publicidad.'],
      ['Uptime Kuma', 'Avisa por Telegram.'],
      ['Samba', 'Archivos de la casa.'],
    ],
    specs: [['Equipo', 'Lenovo C260'], ['Procesador', 'Celeron de dos núcleos'], ['Memoria', '4 GB'], ['Discos', 'SSD de 120 GB y disco de 2 TB'], ['Sistema', 'Ubuntu Server']],
    link: 'Ver la configuración en GitHub',
  },
  aero: {
    h: 'AeroEB junta los vuelos de varias aerolíneas.',
    p: 'Los pasajeros buscan, comparan y reservan; cada aerolínea carga sus vuelos y promociones, y un administrador las aprueba. El pago es simulado. Lo hicimos entre cuatro para la UTN, en PHP y sin frameworks.',
    p2: 'Sus 74 páginas pasan el validador del W3C sin errores y los controles automáticos de accesibilidad AA.',
    tabs: ['Vuelos', 'Inicio', 'Aerolíneas'], tabsLabel: 'Pantallas de AeroEB',
    alts: ['Listado de vuelos de AeroEB con precio, asientos y filtros.', 'Inicio de AeroEB con el buscador de vuelos.', 'Aerolíneas adheridas a AeroEB.'],
    open: 'Abrir AeroEB', code: 'Ver el código',
  },
  agro: {
    h: 'AgroApp une productores y contratistas.',
    p: 'El contratista publica siembra, cosecha o pulverización con su precio por hectárea. El productor busca cerca de su campo, pide el trabajo y después lo califica. La hice con Jeremías Costantini para la UTN, con tests unitarios, de integración y de punta a punta.',
    tech: 'TypeScript, React, Prisma y MySQL', alt: 'Catálogo de AgroApp con datos de ejemplo: siembra a $ 45.000 por hectárea, cosecha a $ 60.000 y otros servicios.', tabs: ['Catálogo', 'Precio', 'Solicitudes'],
    order: { h: 'Siembra directa de soja', rows: [['50 ha', '45000', '2250000'], ['40 bolsas de semilla', '38000', '1520000']], total: 'Total del pedido', sum: '3770000' },
    req: { caption: 'Solicitudes de ejemplo de AgroApp', head: ['Servicio', 'Campo', 'Estado'], rows: [['Siembra directa de soja', '50 ha', 'Pendiente'], ['Cosecha de maíz', '85 ha', 'Aceptada'], ['Pulverización terrestre', '210 ha', 'Completada'], ['Confección de rollos', '60 ha', 'Rechazada']] },
    open: 'Abrir AgroApp', code: 'Ver el código', wait: 'La primera carga puede tardar unos 30 segundos.',
  },
  me: {
    h: 'Un poco más sobre mí.',
    p: [
      'Tengo {age} años y vivo en Rosario. Estudio <b>Ingeniería en Sistemas de Información</b> en la UTN y <b>me recibo en 2027</b>.',
      'En la facultad hice <b>AgroApp</b> y <b>AeroEB</b>, los dos en equipo. Por mi cuenta armé un <b>homelab</b> y construí <b>Argos</b>, que es para un concesionario.',
      'En octubre de 2026 compartimos el <b>segundo puesto entre 13 equipos</b> en <a href="https://tecnohack26.vercel.app/">TecnoHack</a>, de la UTN Rosario. Con Ola propusimos cómo sacar los camiones del centro en hora pico.',
    ],
    alt: 'Tiziano Messina, de remera negra, delante de una pared amarilla.',
  },
  doors: {
    job: { facts: [['Busco', 'Mi primer puesto en sistemas: desarrollo, infraestructura, cloud o IA'], ['Dónde', 'Remoto, híbrido o presencial en Rosario'], ['Programo', 'TypeScript, React, Node, Express, PHP, PostgreSQL, MySQL y Prisma'], ['Pruebo', 'Vitest, Playwright y GitHub Actions'], ['Publico', 'Linux, Docker, Caddy y Cloudflare Tunnel'], ['Inglés', 'B2']], a: 'Escribime por el puesto', s: 'Puesto junior' },
    biz: { a: '¿Tu negocio necesita un sistema?', s: 'Un sistema para mi negocio' },
  },
  form: {
    why: 'Me escribís por', job: 'Un puesto', biz: 'Un sistema',
    jobH: 'Contame del puesto.', bizH: 'Contame qué necesitás.',
    side: 'Te respondo yo, al mail que me dejes.',
    name: 'Tu nombre', email: 'Tu mail',
    jobMsg: 'De qué se trata el puesto', bizMsg: 'Qué hacés hoy a mano o en planillas',
    send: 'Enviar mensaje', sending: 'Enviando…',
    ok: 'Listo, me llegó tu mensaje. Te respondo a {mail}.',
    fail: 'No se pudo enviar. Tu mensaje sigue acá: probá de nuevo o escribime por LinkedIn.',
    viaLinkedin: 'Escribime por LinkedIn',
  },
  foot: 'Rosario, Argentina',
};

const en: typeof es = {
  htmlLang: 'en',
  locale: 'en_US',
  ogAlt: 'I build the whole system. Tiziano Messina, systems engineering student in Rosario, Argentina, with the four layers of Argos pulled apart.',
  title: 'Tiziano Messina · I build the whole system',
  description: 'Tiziano Messina, Information Systems Engineering student at UTN Rosario, Argentina. I build complete systems, from the screen to the server. Argos, AeroEB, AgroApp and my homelab.',
  skip: 'Skip to content',
  nav: { work: 'Projects', me: 'About me', write: 'Contact', other: 'Español', otherLang: 'es-AR' },
  h1: 'I’m Tiziano Messina.',
  lead: 'I study systems engineering and I build the whole system, from the screen to the server.',
  who: 'I’m looking for my first role in development, infrastructure, cloud or AI. I also build systems for businesses.',
  seeArgos: 'See Argos, one of my projects',
  cv: { label: 'Download résumé', file: 'Tiziano-Messina-Resume.pdf' },
  sample: 'Sample data',
  made: ['Architecture', 'Stack'],
  picker: 'Layer in front',
  layers: [
    { id: 'pantalla', tag: 'React', name: 'What you see', text: 'I built Argos so a car dealership can see which of its listings on MercadoLibre, Latin America’s largest online marketplace, are losing money. Every day it checks stock, prices, promotions and ads, then lists what to fix first.', arch: 'The web app never does money math: it asks the API and shows the result. Both share the same data contracts.', tech: 'React, TypeScript, Vite, Tailwind CSS, TanStack Query, TanStack Table, Radix UI and Zod' },
    { id: 'reglas', tag: 'Express and TypeScript', name: 'What it decides', text: 'A sale can lose money without anyone noticing. Move the price and see what is left after cost, taxes, commission, shipping and ads.', arch: 'Pricing rules live in their own package inside a monorepo. The API and the command line run that same code.', tech: 'Node.js, Express, TypeScript, Zod, Better Auth, Vitest and Playwright' },
    { id: 'datos', tag: 'PostgreSQL', name: 'What it remembers', text: 'It saves a full copy of listings, prices and sales every day, so you can look back and see what changed and when.', arch: 'Queries are plain parameterized SQL. Prisma only handles the schema and migrations.', tech: 'PostgreSQL and Prisma' },
    { id: 'servidor', tag: 'My homelab', name: 'Where it runs', text: 'On a computer in my house. You reach it through an encrypted tunnel with two-factor login, and it’s backed up every day.', arch: 'The app and the database run in separate containers, with no ports open to the internet. Every change goes through automated tests.', tech: 'Docker Compose, Caddy, Cloudflare Tunnel, GitHub Actions and Turborepo' },
  ],
  panelAlt: 'Argos home screen in Spanish with sample data: 12 listings lose money today, and a to-do list to fix them.',
  visit: 'See the Argos landing page',
  calc: { price: 'Sale price', item: 'Timing belt kit', parts: ['Cost', 'VAT', 'Commission', 'Shipping', 'Ads', 'Taxes'], left: 'You keep', lose: 'You lose', note: 'Sample numbers' },
  data: { head: ['Day (sample)', 'Price', 'Result'], days: ['3 days ago', '2 days ago', 'Yesterday', 'Today, at your price'], caption: 'Price and result of the timing belt kit, with sample numbers' },
  server: { rows: [['Entry point', 'Cloudflare Tunnel and Caddy'], ['Application', 'Argos on Docker'], ['Database', 'PostgreSQL'], ['Backup', 'Daily and encrypted']], alert: 'Telegram alert', bad: 'The timing belt kit is below its floor price: you lose {x} per sale.', ok: 'The timing belt kit makes {x} per sale. Nothing to report.' },
  story: {
    h: 'They called me to load promotions. I ended up building the system.',
    p: 'A Fiat and BAIC dealership in Rosario asked me for one specific thing: loading BAIC’s promotions on MercadoLibre. To do it well I had to understand how they sold, and Argos came out of that. I’ve been working with them as an independent developer since December 2026.',
    rows: [
      ['I asked', 'Each person knew one part. I talked to the service manager, the person who runs MercadoLibre for Fiat and the one who handles stock, and pieced together what each of them knew.'],
      ['I mapped it', 'How a price is set, what MercadoLibre charges, where stock figures come from and who ships.'],
      ['I built it', 'Argos, for both Fiat and BAIC. I checked its price calculations against three months of real sales before trusting them.'],
      ['What’s next', 'The plan is to start using it in daily work in January. Then comes Tiziphy, our own system for listing BAIC parts, which already has a written design.'],
    ],
  },
  lab: {
    h: 'I run my own server at home.',
    p: 'All of this runs at once on a single machine, each piece in its own Docker container.',
    parts: [
      ['Caddy', 'The only way in to the apps.'],
      ['Argos', 'With its own PostgreSQL database. You reach it from the internet, through an encrypted tunnel.'],
      ['AgroApp', 'Only reachable from home.'],
      ['Pi-hole', 'Blocks ads.'],
      ['Uptime Kuma', 'Alerts me on Telegram.'],
      ['Samba', 'Files for the house.'],
    ],
    specs: [['Machine', 'Lenovo C260'], ['Processor', 'Dual-core Celeron'], ['Memory', '4 GB'], ['Drives', '120 GB SSD and 2 TB hard drive'], ['System', 'Ubuntu Server']],
    link: 'See the setup on GitHub (in Spanish)',
  },
  aero: {
    h: 'AeroEB brings several airlines’ flights together.',
    p: 'Passengers search, compare and book. Each airline manages its own flights and promotions, and an administrator approves the promotions. Payment is simulated. Four of us built it for a university course, in PHP with no frameworks.',
    p2: 'All 74 pages pass the W3C validator with no errors, plus automated AA accessibility checks.',
    tabs: ['Flights', 'Home', 'Airlines'], tabsLabel: 'AeroEB screens',
    alts: ['AeroEB flight list with price, seats and filters.', 'AeroEB home page with the flight search.', 'Airlines listed on AeroEB.'],
    open: 'Open AeroEB', code: 'See the code',
  },
  agro: {
    h: 'AgroApp links farmers and contractors.',
    p: 'Contractors list sowing, harvesting or spraying at a price per hectare. Farmers search near their fields, request the job and rate it afterwards. I built it with Jeremías Costantini for a university course, with unit, integration and end-to-end tests.',
    tech: 'TypeScript, React, Prisma and MySQL', alt: 'AgroApp catalogue in Spanish with sample data: sowing at 45,000 pesos per hectare, harvesting at 60,000 and other services.', tabs: ['Catalogue', 'Price', 'Requests'],
    order: { h: 'No-till soybean sowing', rows: [['50 ha', '45000', '2250000'], ['40 bags of seed', '38000', '1520000']], total: 'Order total', sum: '3770000' },
    req: { caption: 'Sample AgroApp requests', head: ['Service', 'Field', 'Status'], rows: [['No-till soybean sowing', '50 ha', 'Pending'], ['Corn harvest', '85 ha', 'Accepted'], ['Ground spraying', '210 ha', 'Completed'], ['Hay baling', '60 ha', 'Rejected']] },
    open: 'Open AgroApp', code: 'See the code', wait: 'The first load can take about 30 seconds.',
  },
  me: {
    h: 'A bit more about me.',
    p: [
      'I’m {age} and I live in Rosario, Argentina. I study <b>Information Systems Engineering</b> at UTN, the national technological university, and <b>graduate in 2027</b>.',
      'At university I built <b>AgroApp</b> and <b>AeroEB</b>, both as part of a team. On my own I set up a <b>homelab</b> and built <b>Argos</b>, which is for a car dealership.',
      'In October 2026 my team tied for <b>second place out of 13</b> at <a href="https://tecnohack26.vercel.app/">TecnoHack</a>, a hackathon at UTN Rosario. Our idea, Ola, was a way to keep trucks out of downtown at rush hour.',
    ],
    alt: 'Tiziano Messina in a black T-shirt, in front of a yellow wall.',
  },
  doors: {
    job: { facts: [['Seeking', 'My first tech role: development, infrastructure, cloud or AI'], ['Where', 'Remote, hybrid or on-site in Rosario'], ['I code', 'TypeScript, React, Node, Express, PHP, PostgreSQL, MySQL and Prisma'], ['I test', 'Vitest, Playwright and GitHub Actions'], ['I deploy', 'Linux, Docker, Caddy and Cloudflare Tunnel'], ['English', 'B2']], a: 'Tell me about the role', s: 'Junior role' },
    biz: { a: 'Does your business need a system?', s: 'A system for my business' },
  },
  form: {
    why: 'You’re writing about', job: 'A role', biz: 'A system',
    jobH: 'Tell me about the role.', bizH: 'Tell me what you need.',
    side: 'I’ll reply myself, to the address you leave.',
    name: 'Your name', email: 'Your email',
    jobMsg: 'What the role is about', bizMsg: 'What you do by hand or in spreadsheets today',
    send: 'Send message', sending: 'Sending…',
    ok: 'Thanks, I got your message. I’ll reply to {mail}.',
    fail: 'It couldn’t be sent. Your message is still here: try again or message me on LinkedIn.',
    viaLinkedin: 'Message me on LinkedIn',
  },
  foot: 'Rosario, Argentina',
};

export const content: Record<Lang, typeof es> = { es, en };
