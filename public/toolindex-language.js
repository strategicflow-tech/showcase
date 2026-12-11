(function () {
  'use strict';

  var directoryTranslations = {
    'Put your tool in front of founders': 'Pon tu herramienta delante de los fundadores',
    'Daily Boost': 'Impulso diario',
    'Weekly Feature': 'Destacado semanal',
    '1 Month Sponsor': 'Patrocinio de 1 mes',
    '24 hours at #1': '24 horas en el puesto n.º 1',
    '14-day Featured Spotlight': 'Destacado durante 14 días',
    'Sidebar placement for 30 days': 'Espacio en la barra lateral durante 30 días',
    'Choose my placement': 'Quiero elegir mi espacio',
    'How it Works': 'Cómo funciona',
    'Submit': 'Enviar',
    'Leaderboard': 'Clasificación',
    '⚡ Pricing': '⚡ Precios',
    'Sponsor': 'Patrocinio',
    'Grow': 'Crecer',
    'Blog': 'Blog',
    'Get your free backlink →': 'Consigue tu enlace gratuito →',
    'Browse': 'Explorar',
    'All products': 'Todos los productos',
    'Leaderboard — Daily': 'Clasificación — Diario',
    'Leaderboard — Weekly': 'Clasificación — Semanal',
    'Leaderboard — All-time': 'Clasificación — Histórico',
    'Categories': 'Categorías',
    'Get your free backlink': 'Consigue tu enlace gratuito',
    'Claim your listing': 'Reclama tu ficha',
    'Featured placements — from $9': 'Posicionamiento destacado — desde $9',
    'Pricing — all plans & options': 'Precios — todos los planes y opciones',
    'Become a Sponsor': 'Hazte patrocinador',
    'Grow — Guest Post & Boosts': 'Crece — artículos invitados y promociones',
    'Blog — SaaS & SEO insights': 'Blog — ideas sobre SaaS y SEO',
    'Info': 'Información',
    'Contact': 'Contacto',
    'Report a listing': 'Denunciar una ficha',
    'Terms': 'Términos',
    'Most SaaS directories launch with DR 0. This one launched with': 'La mayoría de los directorios SaaS empiezan con DR 0. Este empezó con',
    'Free to list · Dofollow backlink · Instant approval': 'Publicación gratis · Enlace dofollow · Aprobación inmediata',
    "Every day you're not listed,": 'Cada día que no apareces,',
    'a competitor gets the backlink.': 'un competidor se lleva el enlace.',
    'products are already listed here — every day you wait is a backlink someone else earns first.': 'productos ya están aquí; cada día que esperas, otro consigue antes el enlace.',
    '⚡ Featured placements from $9 — see pricing →': '⚡ Posicionamiento destacado desde $9 — ver precios →',
    'Domain rating': 'Autoridad del dominio',
    'High-authority backlink search engines trust': 'Un enlace de autoridad que los buscadores valoran',
    'Dofollow backlink': 'Enlace dofollow',
    'No review queue': 'Sin cola de revisión',
    'Boost available': 'Promoción disponible',
    'Built by': 'Creado por',
    ', founder of Strategic Flow': ', fundador de Strategic Flow',
    '57 upvotes': '57 votos',
    'after listing': 'después de publicar',
    '⭐ Featured Spotlight': '⭐ Destacado',
    "📅 Today's Picks": '📅 Selección de hoy',
    "Loading today's picks…": 'Cargando la selección de hoy…',
    "One upvote per listing, per device — votes don't reset": 'Un voto por ficha y dispositivo; los votos no se reinician',
    'Daily': 'Diario',
    'Weekly': 'Semanal',
    'All-time': 'Histórico',
    '🔥 Trending': '🔥 Tendencias',
    'New today': 'Novedades de hoy',
    'Loading leaderboard…': 'Cargando la clasificación…',
    '🏆 STARTUP OF THE WEEK': '🏆 STARTUP DE LA SEMANA',
    'LIVE · Real Votes Only': 'EN DIRECTO · Solo votos reales',
    'Loading…': 'Cargando…',
    '🆕 Recent Launches': '🆕 Lanzamientos recientes',
    '7 days': '7 días',
    '30 days': '30 días',
    '⭐ Startup of the day': '⭐ Startup del día',
    '⭐ Brands that boosted their visibility on ToolIndex': '⭐ Marcas que han impulsado su visibilidad en ToolIndex',
    '✓ Recently Claimed': '✓ Reclamadas recientemente',
    'LIVE ACTIVITY': 'ACTIVIDAD EN DIRECTO',
    '★ Featured Sponsors': '★ Patrocinadores destacados',
    'Become a sponsor →': 'Hazte patrocinador →',
    'Filter:': 'Filtrar:',
    'All': 'Todo',
    'AI Tools': 'Herramientas de IA',
    'Productivity': 'Productividad',
    'Marketing': 'Marketing',
    'Social Media': 'Redes sociales',
    'Developer Tools': 'Herramientas para desarrolladores',
    'Finance': 'Finanzas',
    'Directories': 'Directorios',
    'Design': 'Diseño',
    'Analytics': 'Analítica',
    'Loading listings…': 'Cargando fichas…',
    'Load 10 more ↓': 'Cargar 10 más ↓',
    'Sponsors': 'Patrocinadores',
    'BADGE GUIDE': 'GUÍA DE INSIGNIAS',
    'LIVE SIGNALS': 'SEÑALES EN DIRECTO',
    'EARNED': 'CONSEGUIDAS',
    '🏆 Winner Today': '🏆 Ganador de hoy',
    '#1 in votes today': '#1 en votos hoy',
    '🏆 Week Winner': '🏆 Ganador de la semana',
    '#1 this week': '#1 esta semana',
    'Vote spike vs yesterday': 'Aumento de votos frente a ayer',
    "⭐ Editor's Pick": '⭐ Selección editorial',
    'Handpicked by ToolIndex': 'Elegido por ToolIndex',
    '🎖 Award': '🎖 Premio',
    'Special recognition': 'Reconocimiento especial',
    'PAID BOOSTS': 'PROMOCIONES DE PAGO',
    '🔥 Daily Top': '🔥 Primero del día',
    '24h #1 spot — $9': 'Puesto n.º 1 durante 24 h — $9',
    '⚡ Weekly Feature': '⚡ Destacado semanal',
    '14-day spotlight — $19': 'Destacado durante 14 días — $19',
    '30-day premium — $29': 'Premium durante 30 días — $29',
    'Promoted': 'Promocionado',
    'Sponsor placement': 'Posición patrocinada',
    'STATUS': 'ESTADO',
    '✓ Verified Founder': '✓ Fundador verificado',
    'Claimed + verified': 'Reclamada y verificada',
    'Browse by category': 'Explorar por categoría',
    '💰 Pricing': '💰 Precios',
    'Simple, transparent pricing': 'Precios sencillos y transparentes',
    'Start free. Upgrade when you need more visibility.': 'Empieza gratis. Mejora tu plan cuando necesites más visibilidad.',
    '🆓 GET LISTED · Free': '🆓 PUBLICA TU FICHA · Gratis',
    'Permanent listing, dofollow backlink, upvotes — forever': 'Ficha permanente, enlace dofollow y votos para siempre',
    'No account required · Instant approval': 'Sin cuenta · Aprobación inmediata',
    'Permanent listing in ToolIndex': 'Ficha permanente en ToolIndex',
    'DR 86 dofollow backlink from Day 1': 'Enlace dofollow DR 86 desde el primer día',
    'Public upvotes + leaderboard ranking': 'Votos públicos y posición en la clasificación',
    'Claim & edit your listing anytime': 'Reclama y edita tu ficha cuando quieras',
    'Get Listed Free →': 'Publicar gratis →',
    '🔥 GET MORE TRAFFIC · Daily Boost': '🔥 AUMENTA EL TRÁFICO · Daily Boost',
    'Put your listing first when founders are actively browsing ToolIndex.': 'Coloca tu ficha en primer lugar cuando los fundadores exploran ToolIndex.',
    'Founder Price': 'Precio para fundadores',
    'One-time · 24 hours · No subscription': 'Pago único · 24 horas · Sin suscripción',
    'First in every category and search result': 'Primero en cada categoría y resultado de búsqueda',
    'Activates immediately after payment': 'Se activa justo después del pago',
    'Get Daily Boost — $9 →': 'Obtener promoción diaria — $9 →',
    '🔍 GET MORE CONVERSIONS · Conversion Review': '🔍 AUMENTA LAS CONVERSIONES · Conversion Review',
    'A focused teardown that diagnoses the conversion friction keeping visitors from choosing you.': 'Un análisis centrado que identifica qué impide que los visitantes te elijan.',
    'One-time · Professional diagnosis · Delivered in 48–72h': 'Pago único · Diagnóstico profesional · Entrega en 48–72 h',
    'Decision-friction review of your landing page or email': 'Análisis de fricción de decisión en tu página o correo',
    'Specific conversion problems, not generic advice': 'Problemas concretos de conversión, no consejos genéricos',
    'Published as a Teardown Spotlight on ToolIndex': 'Publicado como análisis destacado en ToolIndex',
    'Clear next actions to improve sign-ups': 'Próximos pasos claros para mejorar los registros',
    'Get Conversion Review — $19 →': 'Obtener análisis de conversión — $19 →',
    'See all placement and growth options ↓': 'Ver todas las opciones de posicionamiento y crecimiento ↓',
    'Questions? Contact us': '¿Tienes preguntas? Contacta con nosotros',
    '⚡ Featured placements': '⚡ Posicionamiento destacado',
    'Boost your listing': 'Impulsa tu ficha',
    'One-time payment. No subscription. Goes live as soon as payment clears.': 'Pago único. Sin suscripción. Se activa al confirmarse el pago.',
    '🔥 Daily Boost': '🔥 Daily Boost',
    '24-hour burst to the #1 spot — instant, no review queue': '24 horas en el puesto n.º 1; activación inmediata y sin revisión',
    '50% OFF': '50 % DE DESCUENTO',
    'One-time · 24 hours': 'Pago único · 24 horas',
    'First in every category & search for 24 hours': 'Primero en cada categoría y búsqueda durante 24 horas',
    '⚡ Get Daily Boost — $9': '⚡ Obtener promoción diaria — $9',
    '⭐ Weekly Feature': '⭐ Weekly Feature',
    '14-day Featured Spotlight above the directory grid': 'Destacado durante 14 días sobre el directorio',
    'One-time · 14 days': 'Pago único · 14 días',
    'Shown in the Featured Spotlight — seen by every visitor': 'Aparece en Destacados, visible para todos los visitantes',
    'Gold border on your card in all search & filter results': 'Borde dorado en tu ficha en todas las búsquedas y filtros',
    '⭐ Weekly Feature badge on your listing': '⭐ Insignia de destacado semanal en tu ficha',
    'Priority ranking in the grid for 14 full days': 'Posición prioritaria durante 14 días completos',
    '⚡ Get Weekly Feature — $19': '⚡ Obtener destacado semanal — $19',
    '💎 Premium Listing': '💎 Premium Listing',
    '30-day top-priority placement with purple Premium badge': 'Posición prioritaria durante 30 días con insignia Premium morada',
    '💎 Premium badge — stands out across every category filter': '💎 Insignia Premium, visible en todos los filtros de categoría',
    'Top-3 position in the grid for 30 full days': 'Entre los tres primeros durante 30 días completos',
    'Shown first in every category & search result': 'Aparece primero en cada categoría y búsqueda',
    'Appears in the Featured Spotlight section throughout': 'Permanece en la sección de destacados',
    '⚡ Get Premium — $29': '⚡ Obtener Premium — $29',
    'Secure payment via Stripe': 'Pago seguro con Stripe',
    'One-time charge': 'Cargo único',
    'No subscription': 'Sin suscripción',
    '🚀 Level Up Your Listing': '🚀 Mejora tu ficha',
    'Go beyond visibility — build authority': 'Ve más allá de la visibilidad y gana autoridad',
    'Four growth levers, each with different fulfillment. One-time payments only.': 'Cuatro opciones de crecimiento con distintas entregas. Solo pagos únicos.',
    'Best Value': 'Mejor valor',
    'MOST POPULAR': 'MÁS POPULAR',
    'Founder Pack': 'Founder Pack',
    '30-day Premium visibility': 'Visibilidad Premium durante 30 días',
    'Unlimited relaunches': 'Relanzamientos ilimitados',
    '— return to "New Today" any time': '— vuelve a «Novedades de hoy» cuando quieras',
    'Priority logo placement in the brand carousel': 'Logotipo con prioridad en el carrusel de marcas',
    'Listing Health Checks': 'Revisiones de salud de la ficha',
    'Editable Relaunch Kit drafts': 'Borradores editables del kit de relanzamiento',
    'Verified Listing History': 'Historial verificado de la ficha',
    'Get Founder Pack →': 'Obtener paquete Founder →',
    'Verified Founder': 'Fundador verificado',
    'Show buyers this listing is real and actively maintained. A permanent': 'Demuestra a los compradores que esta ficha es real y se mantiene activa. Una insignia permanente',
    'gold badge appears on your card and product page — no expiry, ever.': 'dorada aparecerá en tu ficha y página de producto, sin caducidad.',
    'Get Verified Founder →': 'Obtener insignia de fundador verificado →',
    'Conversion diagnosis': 'Diagnóstico de conversión',
    'Get Solo Review →': 'Obtener análisis Solo →',
    'Includes LinkedIn': 'Incluye LinkedIn',
    'Everything in Solo, plus a LinkedIn feature to the Strategic Flow audience and guaranteed placement as': 'Todo lo incluido en Solo, además de una publicación en LinkedIn para la audiencia de Strategic Flow y un puesto garantizado como',
    'on the ToolIndex homepage. Maximum exposure for your brand.': 'en la página principal de ToolIndex. Máxima exposición para tu marca.',
    'Get Featured →': 'Obtener destacado →',
    'Other ways to grow': 'Otras formas de crecer',
    'Placement, authority, and editorial options': 'Opciones de posicionamiento, autoridad y contenido editorial',
    'Existing one-time products, with the same prices and fulfillment.': 'Productos actuales de pago único, con los mismos precios y entregas.',
    '★ Sponsor': '★ Patrocinio',
    'Category-specific sidebar placement with three slots available per category.': 'Posición en la barra lateral de una categoría, con tres espacios disponibles por categoría.',
    '1 month, one-time': '1 mes, pago único',
    '3 months, one-time': '3 meses, pago único',
    '12 months, one-time': '12 meses, pago único',
    'Choose a Sponsor category →': 'Elegir una categoría de patrocinio →',
    '✍ Guest Blog Post': '✍ Artículo invitado',
    'You write it, we review and publish it with a permanent dofollow backlink.': 'Tú lo escribes; nosotros lo revisamos y publicamos con un enlace dofollow permanente.',
    'One-time · No expiry': 'Pago único · Sin caducidad',
    'Submit a Guest Post →': 'Enviar un artículo invitado →',
    '✦ Editorial Feature': '✦ Reportaje editorial',
    'A guided ToolIndex feature for founders who want an editorial story without writing a full draft.': 'Un reportaje guiado de ToolIndex para fundadores que quieren una historia editorial sin redactar el texto completo.',
    'One-time · Short intake · No expiry': 'Pago único · Formulario breve · Sin caducidad',
    'Start Editorial Feature →': 'Empezar reportaje editorial →',
    'How ToolIndex works': 'Cómo funciona ToolIndex',
    'Five steps — from free listing to full visibility.': 'Cinco pasos, desde una ficha gratuita hasta una visibilidad completa.',
    'Submit your product': 'Envía tu producto',
    'Get discovered & collect upvotes': 'Date a conocer y consigue votos',
    'Any visitor can upvote your product once. Votes accumulate permanently and push your listing higher in the default sort. The': 'Cada visitante puede votar tu producto una vez. Los votos se acumulan y mejoran la posición de tu ficha. Las',
    'tabs (Daily, Weekly, All-time, Biggest Climber) surface the most upvoted products each period.': 'pestañas (Diario, Semanal, Histórico y Mayor ascenso) muestran los productos más votados de cada periodo.',
    'Claim ownership': 'Reclama la propiedad',
    'Claim': 'Reclamar',
    'Relaunch': 'Relanzar',
    'claimed owners only': 'solo para propietarios verificados',
    'New Today': 'Novedades de hoy',
    'tab, giving you a fresh wave of visibility at no cost.': 'pestaña para conseguir nueva visibilidad gratis.',
    'Featured placement': 'Posicionamiento destacado',
    'optional · from $9': 'opcional · desde $9',
    'Need more visibility fast? Click': '¿Necesitas más visibilidad ahora? Pulsa',
    '⚡ Boost': '⚡ Impulsar',
    'on your listing card.': 'en tu ficha.',
    'Frequently asked questions': 'Preguntas frecuentes',
    'How do I use ToolIndex as a founder?': '¿Cómo puedo usar ToolIndex como fundador?',
    'See the full': 'Consulta la',
    'step-by-step guide →': 'guía paso a paso →',
    'How do I submit my SaaS tool to ToolIndex?': '¿Cómo envío mi herramienta SaaS a ToolIndex?',
    'Is it free to list on ToolIndex?': '¿Publicar en ToolIndex es gratis?',
    'What is a dofollow backlink and why does it matter for SEO?': '¿Qué es un enlace dofollow y por qué importa para el SEO?',
    'How do I claim my product listing?': '¿Cómo reclamo la ficha de mi producto?',
    'What categories of tools are listed here?': '¿Qué categorías de herramientas aparecen aquí?',
    'How does upvoting and the leaderboard work?': '¿Cómo funcionan los votos y la clasificación?',
    'How do I get my product featured at the top?': '¿Cómo destaco mi producto en los primeros puestos?',
    'What are all the paid options available for my listing?': '¿Qué opciones de pago hay para mi ficha?',
    'Visibility boosts': 'Promociones de visibilidad',
    'Ownership upgrades': 'Mejoras de propiedad',
    'Verified Badge': 'Insignia verificada',
    '⚡ Boost from $9': '⚡ Impulsar desde $9',
    '✨ Boost This Listing': '✨ Impulsar esta ficha',
    'panel on any individual product page, to access all options.': 'en cualquier página de producto para ver todas las opciones.',
    'About ToolIndex': 'Acerca de ToolIndex',
    'Built to give SaaS tools a fair shot at organic visibility': 'Creado para dar a las herramientas SaaS una oportunidad justa de ganar visibilidad orgánica',
    'ToolIndex is a free SaaS & AI tools directory built by': 'ToolIndex es un directorio gratuito de herramientas SaaS e IA creado por',
    'Submit your product →': 'Envía tu producto →',
    'Compare directories →': 'Comparar directorios →',
    'Alternatives →': 'Alternativas →',
    'active products listed · permanent dofollow links': 'productos publicados · enlaces dofollow permanentes',
    'Domain rating — high-authority link equity passed to every listing': 'Autoridad del dominio — transmite autoridad a cada ficha',
    'Base listing costs nothing — no account required to submit': 'La ficha básica es gratis — no necesitas una cuenta para enviarla',
    'Listings go live immediately — no editorial queue, no waiting': 'Las fichas se publican al instante — sin cola editorial ni esperas',
    'Editorial · Permanent dofollow backlink': 'Editorial · Enlace dofollow permanente',
    'Guest Blog Post on ToolIndex': 'Artículo invitado en ToolIndex',
    'You write it, we publish it — permanent dofollow link to your site from this DR 86 domain, indexed by Google, no expiry.': 'Tú lo escribes, nosotros lo publicamos: enlace dofollow permanente a tu web desde este dominio DR 86, indexado por Google y sin caducidad.',
    'Founders Price': 'Precio para fundadores',
    'one-time · no expiry': 'pago único · sin caducidad',
    'DR 86 verified (Ahrefs)': 'DR 86 verificado (Ahrefs)',
    'Stays live indefinitely': 'Permanece publicado indefinidamente',
    'Real SaaS audience': 'Audiencia real de SaaS',
    'No renewal fees': 'Sin cuotas de renovación',
    'Get the backlink →': 'Consigue el enlace →',
    'Get a free dofollow backlink from DR 86': 'Consigue un enlace dofollow gratuito desde DR 86',
    'Submit any SaaS tool, app, or product. Your listing goes live immediately with a dofollow backlink. No review queue, no account required.': 'Envía cualquier herramienta SaaS, aplicación o producto. Tu ficha se publica al instante con un enlace dofollow. Sin cola de revisión ni cuenta.',
    'Permanent dofollow backlink from DR 86': 'Enlace dofollow permanente desde DR 86',
    'Every listing gets a real dofollow link from a high-authority domain — indexed by Google, no expiry date.': 'Cada ficha obtiene un enlace dofollow real desde un dominio de autoridad, indexado por Google y sin caducidad.',
    'Instant approval — live in seconds': 'Aprobación inmediata — publicada en segundos',
    'No editorial review, no waiting list. Submit and your listing is live immediately with a public URL.': 'Sin revisión editorial ni lista de espera. Envía tu ficha y se publica al instante con una URL pública.',
    'Upvoting & leaderboard visibility': 'Votos y visibilidad en la clasificación',
    'Visitors can upvote your product. Top-voted listings rank higher and appear in the leaderboard seen by every visitor.': 'Los visitantes pueden votar tu producto. Las fichas con más votos suben posiciones y aparecen en la clasificación.',
    'Claim ownership & control your page': 'Reclama la propiedad y controla tu página',
    'Verify your email to claim the listing and edit your description, logo, and founder profile at any time.': 'Verifica tu correo para reclamar la ficha y editar en cualquier momento la descripción, el logotipo y el perfil del fundador.',
    'Free forever — no account required': 'Gratis para siempre — sin cuenta',
    'The base listing and backlink cost nothing. Optional paid placements exist but the core visibility is permanently free.': 'La ficha básica y el enlace son gratuitos. Hay opciones de pago, pero la visibilidad principal siempre es gratis.',
    'Product name *': 'Nombre del producto *',
    'Website URL *': 'URL del sitio web *',
    'Category': 'Categoría',
    'General': 'General',
    'No-Code': 'Sin código',
    'Sales': 'Ventas',
    'HR & Recruiting': 'RR. HH. y selección',
    'Other': 'Otros',
    'Your email (optional — notified when votes come in)': 'Tu correo (opcional; avisos cuando recibas votos)',
    'Short description (1–2 sentences) *': 'Descripción breve (1–2 frases) *',
    'Logo': 'Logotipo',
    '(add after ownership verification)': '(añádelo tras verificar la propiedad)',
    'Dofollow backlink from DR 86 domain': 'Enlace dofollow desde un dominio DR 86',
    'Claim ownership & add your own description': 'Reclama la propiedad y añade tu descripción',
    'Goes live immediately — no review queue': 'Se publica al instante — sin cola de revisión',
    'I agree to the': 'Acepto las',
    'Terms of Use': 'Condiciones de uso',
    'Also indexed in our directory': 'También indexado en nuestro directorio',
    '— auto-catalogued, not affiliated': '— catalogación automática, sin afiliación',
    '◈ FROM THE BLOG': '◈ DEL BLOG',
    'LATEST': 'ÚLTIMO',
    'Read the full article': 'Leer el artículo completo',
    'Product Hunt Alternative 2026: Why One Launch Day Isn\'t a Distribution Strategy': 'Alternativas a Product Hunt en 2026: por qué un solo día de lanzamiento no es una estrategia de distribución',
    'Product Hunt still helps on launch day, but its traffic decays fast. Here\'s why founders in 2026 need compounding directory alternatives like ToolIndex.': 'Product Hunt sigue ayudando el día del lanzamiento, pero su tráfico cae rápido. Por eso, en 2026 los fundadores necesitan alternativas de directorio con efectos acumulativos como ToolIndex.',
    'How do I use ToolIndex as a founder?': '¿Cómo puedo usar ToolIndex como fundador?',
    'See the full step-by-step guide → for founders: submitting your product, collecting upvotes, claiming ownership, relaunching to stay visible in "New Today", and optional featured placements from $9.': 'Consulta la guía paso a paso para fundadores: envía tu producto, consigue votos, reclama la propiedad, relánzalo para aparecer en «Novedades de hoy» y descubre opciones destacadas desde $9.',
    'for founders: submitting your product, collecting upvotes, claiming ownership, relaunching to stay visible in "New Today", and optional featured placements from $9.': 'para fundadores: publica tu producto, reúne votos, reclama la propiedad, relánzalo para aparecer en «Novedades de hoy» y descubre opciones destacadas desde $9.',
    'Click Submit your product at the top of the page, fill in your product name, URL, category, and a short description, then hit submit. Your listing goes live immediately and you receive a free dofollow backlink from our DR 86 domain — no account required.': 'Pulsa «Envía tu producto» en la parte superior, indica el nombre, la URL, la categoría y una descripción breve, y envíalo. Tu ficha se publica al instante y recibes un enlace dofollow gratuito desde nuestro dominio DR 86, sin necesidad de cuenta.',
    'Yes, completely free. Every submission gets a permanent dofollow backlink from a DR 86 domain. Optional paid placements (Weekly Feature, Premium Listing, Daily Top) are available if you want extra visibility, but the base listing and backlink are free forever.': 'Sí, es completamente gratis. Cada envío obtiene un enlace dofollow permanente desde un dominio DR 86. Hay opciones de pago (Destacado semanal, Ficha Premium y Primero del día) para ganar visibilidad, pero la ficha básica y el enlace siempre son gratuitos.',
    'A dofollow backlink signals to Google and other search engines to follow the link and pass SEO authority to your page. A link from a DR 86 domain is high-quality and can contribute to your product\'s domain rating and organic visibility over time.': 'Un enlace dofollow indica a Google y a otros buscadores que sigan el enlace y transmitan autoridad SEO a tu página. Un enlace desde un dominio DR 86 es de calidad y puede contribuir a la autoridad de tu dominio y a la visibilidad orgánica de tu producto.',
    'Find your product in the directory and click Claim. Enter your email and we\'ll send a one-time verification code. After verifying, you can edit the description, upload your logo, and track upvotes. Claimed listings show a verified owner badge.': 'Encuentra tu producto en el directorio y pulsa «Reclamar». Indica tu correo y te enviaremos un código de verificación de un solo uso. Tras verificarlo, podrás editar la descripción, subir el logotipo y consultar los votos. Las fichas reclamadas muestran una insignia de propietario verificado.',
    'Any visitor can upvote each product once — one upvote per listing per device, permanently (votes don\'t reset daily). No account needed. The leaderboard shows the top 10 products by votes in the current period. Products with more votes appear higher in the default sort order. Claimed owners receive weekly leaderboard rank updates by email.': 'Cada visitante puede votar un producto una vez por dispositivo; los votos son permanentes y no se reinician a diario. No hace falta una cuenta. La clasificación muestra los 10 productos más votados del periodo. Los productos con más votos aparecen antes en el orden predeterminado. Los propietarios verificados reciben por correo una actualización semanal de su posición.',
    'Click the ⚡ Boost button on any listing card. Options: Daily Boost ($9 — 24 hours as #1 in the grid, activates instantly, no review queue), Weekly Feature ($19 — 14 days in the Featured Spotlight with a gold badge), or Premium Listing ($29 — 30 days with a purple badge and top-3 placement).': 'Pulsa el botón ⚡ Impulsar de cualquier ficha. Opciones: Promoción diaria ($9, 24 horas en el puesto n.º 1 y activación inmediata), Destacado semanal ($19, 14 días en Destacados con insignia dorada) o Ficha Premium ($29, 30 días con insignia morada y posición entre los tres primeros).',
    'There are 7 paid options across two categories:': 'Hay 7 opciones de pago en dos categorías:',
    'Built by Strategic Flow. Every listing gets a permanent dofollow backlink from a DR 86 domain — indexed by Google, no expiry, no review queue. The goal is simple: help founders get discovered without paying for ads or waiting in editorial queues.': 'Creado por Strategic Flow. Cada ficha obtiene un enlace dofollow permanente desde un dominio DR 86, indexado por Google, sin caducidad ni cola de revisión. El objetivo es ayudar a los fundadores a ser descubiertos sin pagar anuncios ni esperar una revisión editorial.',
    'This product is already in the directory.': 'Este producto ya está en el directorio.',
    'Factual one-line summary of what the product does.': 'Resumen objetivo en una frase de lo que hace el producto.',
    'Submit your listing first, then verify ownership to upload a validated logo securely. Public submissions do not accept remote image URLs or untrusted file uploads.': 'Envía primero tu ficha y verifica la propiedad para subir un logotipo validado de forma segura. Los envíos públicos no aceptan URLs de imágenes remotas ni archivos no verificados.',
    'Search products': 'Buscar productos',
    'Search your product name…': 'Busca el nombre de tu producto…',
    'Badge guide': 'Guía de insignias',
    'All products': 'Todos los productos',
    'Browse by category': 'Explorar por categoría',
    'Listing': 'Ficha',
    'Visit': 'Visitar',
    'Upvote': 'Votar',
    'Already upvoted': 'Ya has votado',
    'Select your listing': 'Selecciona tu ficha',
    'No listings found. Try a different name.': 'No se encontraron fichas. Prueba con otro nombre.',
    'Could not load analytics.': 'No se pudo cargar la analítica.',
    'Analytics unavailable.': 'Analítica no disponible.',
    'Could not load analytics.': 'No se pudo cargar la analítica.',
    'Enter a valid email address.': 'Introduce un correo electrónico válido.',
    'Please accept the Terms of Use before submitting.': 'Acepta las Condiciones de uso antes de enviar.',
    'This product URL is already in the directory.': 'La URL de este producto ya está en el directorio.',
    'Something went wrong. Please try again.': 'Ha ocurrido un error. Inténtalo de nuevo.',
    'Submitting…': 'Enviando…',
    'Please confirm you\'ve added the badge to your site.': 'Confirma que has añadido la insignia a tu sitio.',
    'Completing claim…': 'Completando la reclamación…',
    'Something went wrong. Try again.': 'Ha ocurrido un error. Inténtalo de nuevo.',
    'Network error. Try again.': 'Error de red. Inténtalo de nuevo.',
    'Enter the 6-digit code from your email.': 'Introduce el código de 6 dígitos que recibiste por correo.',
    'Verifying…': 'Verificando…',
    'Verification failed. Try again.': 'No se pudo verificar. Inténtalo de nuevo.',
    'Publishing listing…': 'Publicando la ficha…',
    'Skip for now — listing still goes live': 'Omitir por ahora — la ficha se publicará igualmente',
    'Enter a valid email address.': 'Introduce un correo electrónico válido.',
    'Sending…': 'Enviando…',
    'This listing has already been claimed by another owner.': 'Otro propietario ya ha reclamado esta ficha.',
    'Verification failed. Try again.': 'No se pudo verificar. Inténtalo de nuevo.',
    'Relaunching…': 'Relanzando…',
    '✅ Relaunched! Your listing is now featured in New Today.': '✅ ¡Relanzado! Tu ficha aparece ahora en Novedades de hoy.',
    'Error — please try again.': 'Error — inténtalo de nuevo.',
    'Network error — please try again.': 'Error de red — inténtalo de nuevo.',
    'Add some text before saving.': 'Añade texto antes de guardar.',
    '✓ Draft saved.': '✓ Borrador guardado.',
    'Could not save this draft.': 'No se pudo guardar el borrador.',
    '✓ Copied to clipboard.': '✓ Copiado al portapapeles.',
    'Select and copy the draft text.': 'Selecciona y copia el texto del borrador.',
    'Fill in at least one field to save.': 'Completa al menos un campo para guardar.',
    'Saving…': 'Guardando…',
    'Save failed: ': 'No se pudo guardar: ',
    'Uploading…': 'Subiendo…',
    '✓ Logo saved!': '✓ ¡Logotipo guardado!',
    'Upload failed. Choose a PNG, JPEG, GIF, or WebP image.': 'No se pudo subir. Elige una imagen PNG, JPEG, GIF o WebP.',
    'Upload error. Choose a PNG, JPEG, GIF, or WebP image.': 'Error al subir. Elige una imagen PNG, JPEG, GIF o WebP.',
    'Network error — try again.': 'Error de red — inténtalo de nuevo.',
    'Maximum 3 screenshots allowed.': 'Se permiten un máximo de 3 capturas.',
    'Uploading screenshot…': 'Subiendo captura…',
    'Could not remove screenshot. Try again.': 'No se pudo eliminar la captura. Inténtalo de nuevo.',
    'Continue to payment — $19 →': 'Continuar al pago — $19 →',
    'Redirecting to Stripe…': 'Redirigiendo a Stripe…',
    'Pick a date for your Daily Boost': 'Elige una fecha para la promoción diaria',
    '⚠ Please pick a date above.': '⚠ Elige una fecha arriba.',
    'Secure payment via Stripe · One-time charge · No subscription': 'Pago seguro con Stripe · Cargo único · Sin suscripción',
    'Free SaaS directory. Every submission gets a permanent dofollow backlink from DR 86. No review queue.': 'Directorio SaaS gratuito. Cada envío obtiene un enlace dofollow permanente desde DR 86. Sin cola de revisión.',
    'Contact:': 'Contacto:',
    'Directory': 'Directorio',
    'Featured placements': 'Posicionamiento destacado',
    'Contact us': 'Contactar',
    'Become a sponsor': 'Hazte patrocinador',
    'Terms of service': 'Condiciones del servicio',
    'Compare': 'Comparar',
    'Alternative to Product Hunt': 'Alternativa a Product Hunt',
    'Alternative to MicroLaunch': 'Alternativa a MicroLaunch',
    'Alternative to Uneed': 'Alternativa a Uneed',
    'Alternative to SaaSHub': 'Alternativa a SaaSHub',
    'Alternative to Futurepedia': 'Alternativa a Futurepedia',
    'Best SaaS Directories': 'Mejores directorios SaaS',
    'Best Developer Tools': 'Mejores herramientas para desarrolladores',
    'Best AI Marketing Tools': 'Mejores herramientas de marketing con IA',
    'Best Design Tools': 'Mejores herramientas de diseño',
    'Best Productivity SaaS': 'Mejores herramientas SaaS de productividad',
    'Listed': 'Publicado',
    'on': 'en',
    'Also by the team:': 'También del equipo:',
    'Blog ↗': 'Blog ↗',
    'Spam, incorrect info, or want your own product removed? Let us know — we review every report within 48 hours.': '¿Spam, información incorrecta o quieres retirar tu producto? Avísanos; revisamos cada aviso en 48 horas.',
    'Reason': 'Motivo',
    'Spam or irrelevant content': 'Spam o contenido irrelevante',
    'Incorrect information': 'Información incorrecta',
    'Remove my own product': 'Retirar mi propio producto',
    'Duplicate listing': 'Ficha duplicada',
    'Product name or URL': 'Nombre o URL del producto',
    'Details (optional)': 'Detalles (opcional)',
    'Your email (so we can follow up)': 'Tu correo (para poder responderte)',
    'Send report →': 'Enviar aviso →',
    '🔑 Claim this listing': '🔑 Reclamar esta ficha',
    'Your product': 'Tu producto',
    "Verify you own this listing by entering your email address. We'll send a one-time code.": 'Verifica que eres propietario de esta ficha con tu correo. Te enviaremos un código de un solo uso.',
    '✦ Claim your listing to unlock a longer, more detailed description.': '✦ Reclama tu ficha para desbloquear una descripción más completa.',
    'Send me ToolIndex founder updates and new articles on Mondays, Wednesdays, and Fridays. I can unsubscribe anytime.': 'Envíame novedades para fundadores y artículos de ToolIndex los lunes, miércoles y viernes. Puedo darme de baja cuando quiera.',
    'A new claim triggers one optional confirmation request. You are subscribed only if you confirm by email.': 'La reclamación genera una solicitud opcional de confirmación. Solo recibirás estos correos si lo confirmas.',
    'Send verification code →': 'Enviar código de verificación →',
    '✉️ Check your inbox — a 6-digit code was sent to': '✉️ Revisa tu bandeja de entrada; enviamos un código de 6 dígitos a',
    '⚠️': '⚠️',
    'Heads up:': 'Atención:',
    ' ). Only proceed if this is your product.': '). Continúa solo si este producto es tuyo.',
    'Verify and claim →': 'Verificar y reclamar →',
    '← Different email': '← Usar otro correo',
    'One last step — add a badge': 'Un último paso — añade una insignia',
    'Copy this badge code:': 'Copia este código de insignia:',
    '📋 Copy code': '📋 Copiar código',
    'Preview:': 'Vista previa:',
    '🔗 Listed on ToolIndex · DR 86 dofollow': '🔗 En ToolIndex · dofollow DR 86',
    'Page where you added it': 'Página donde la has añadido',
    '(optional)': '(opcional)',
    "I've added the ToolIndex badge to my site": 'He añadido la insignia de ToolIndex a mi sitio',
    'Complete claim & get backlink →': 'Completar reclamación y obtener el enlace →',
    'or': 'o',
    'Skip for now — publish listing without badge': 'Omitir — publicar la ficha sin insignia',
    'Your listing goes live immediately. You can add the badge later.': 'Tu ficha se publica al instante. Puedes añadir la insignia más tarde.',
    'Listing claimed!': '¡Ficha reclamada!',
    "You'll be notified when your listing gets its first vote. Optionally update your description and screenshot below.": 'Te avisaremos cuando tu ficha reciba su primer voto. También puedes actualizar la descripción y la captura de pantalla.',
    '🔄 Relaunch — push back to "New Today"': '🔄 Relanzar — volver a «Novedades de hoy»',
    'Founder Pack toolkit': 'Herramientas del paquete Founder',
    'Health checks compare your live site with verified snapshots. Your Relaunch Kit is an editable draft only — it is never posted automatically.': 'Las revisiones comparan tu sitio en directo con capturas verificadas. El kit de relanzamiento es un borrador editable y nunca se publica automáticamente.',
    'Relaunch Kit draft': 'Borrador del kit de relanzamiento',
    'Save draft': 'Guardar borrador',
    'Copy text': 'Copiar texto',
    'Loading history…': 'Cargando historial…',
    '⚡ Get your badge → paste it anywhere': '⚡ Obtener insignia → pégala donde quieras',
    'Extended description': 'Descripción ampliada',
    '(optional — up to 500 characters)': '(opcional — hasta 500 caracteres)',
    'Publication link': 'Enlace de publicación',
    '(add after claiming)': '(añádelo tras reclamar la ficha)',
    'Add the public launch or publication page for your product, then complete any other details below.': 'Añade la página pública de lanzamiento o publicación de tu producto y completa los demás datos.',
    'Logo / screenshot': 'Logotipo / captura de pantalla',
    '📷 Upload photo': '📷 Subir foto',
    'Preview': 'Vista previa',
    'Looks right? Press': '¿Se ve bien? Pulsa',
    'Save changes': 'Guardar cambios',
    'to confirm.': 'para confirmar.',
    'Founder / Publisher': 'Fundador / editor',
    '👤 Photo': '👤 Foto',
    'Social Links': 'Redes sociales',
    'Screenshots': 'Capturas de pantalla',
    '(up to 3, highly recommended)': '(hasta 3, muy recomendadas)',
    '📸 Add screenshot (0/3)': '📸 Añadir captura (0/3)',
    'Tech Stack': 'Tecnologías',
    '(comma-separated, optional)': '(separadas por comas, opcional)',
    'Platform': 'Plataforma',
    'Select…': 'Seleccionar…',
    'Web': 'Web',
    'iOS': 'iOS',
    'Android': 'Android',
    'Chrome Extension': 'Extensión de Chrome',
    'API': 'API',
    'Desktop': 'Escritorio',
    'Pricing': 'Precios',
    'Freemium': 'Freemium',
    'Paid': 'De pago',
    'Open Source': 'Código abierto',
    'Launch Date': 'Fecha de lanzamiento',
    '📊 My Listing Analytics': '📊 Analítica de mi ficha',
    'Last 30 days · real data only': 'Últimos 30 días · solo datos reales',
    'Loading analytics…': 'Cargando analítica…',
    'Save changes →': 'Guardar cambios →',
    '✓ Saved! Your listing card has been updated.': '✓ ¡Guardado! Tu ficha se ha actualizado.',
    '✕ Close': '✕ Cerrar',
    '🚀 Level Up': '🚀 Mejora tu plan',
    'Founder Pack — $49': 'Paquete Founder — $49',
    'Listing:': 'Ficha:',
    'Your email (for receipt)': 'Tu correo (para el recibo)',
    'Continue to payment →': 'Continuar al pago →',
    'Secure checkout via Stripe · One-time charge': 'Pago seguro con Stripe · Cargo único',
    '🔍 Select your listing': '🔍 Selecciona tu ficha',
    'Which product do you want to boost?': '¿Qué producto quieres impulsar?',
    'Type your product name to find it in the directory.': 'Escribe el nombre de tu producto para encontrarlo en el directorio.',
    "Don't see your listing?": '¿No encuentras tu ficha?',
    'Submit it free →': 'Envíala gratis →',
    '⚡ Boost this listing': '⚡ Impulsar esta ficha',
    'Feature': 'Destacar',
    'your product': 'tu producto',
    'Choose a placement tier. Payment via Stripe — secure, one-time charge.': 'Elige un nivel de posicionamiento. Pago seguro y único con Stripe.',
    '24-hour burst — #1 position, instant activation, no review queue': '24 horas en el puesto n.º 1, activación inmediata y sin revisión',
    'First result in every category & search for 24 hours': 'Primer resultado en cada categoría y búsqueda durante 24 horas',
    'Instant — goes live as soon as payment clears': 'Inmediato — se publica al confirmarse el pago',
    '14-day spotlight above the main directory grid': 'Destacado durante 14 días sobre el directorio principal',
    'Shown in the "Featured Spotlight" band — seen by every visitor': 'Aparece en la banda de destacados, visible para todos',
    'Priority ranking in the grid for the full 14 days': 'Posición prioritaria durante los 14 días completos',
    '30-day top-priority placement with Premium badge': 'Posición prioritaria durante 30 días con insignia Premium',
    'Purple 💎 Premium badge — stands out across every category filter': 'Insignia Premium morada 💎, visible en todos los filtros',
    '🔍 Conversion Review · Teardown Solo': '🔍 Conversion Review · Teardown Solo',
    'Focused diagnosis of the conversion friction blocking sign-ups': 'Diagnóstico centrado en la fricción que impide los registros',
    'Professional review of your landing page or email': 'Análisis profesional de tu página de destino o correo',
    'Specific decision-friction findings and next actions': 'Hallazgos concretos sobre fricción de decisión y próximos pasos',
    'Published as a Teardown Spotlight within 48–72 hours': 'Publicado como análisis destacado en 48–72 horas',
    'Pick a date for your Daily Boost': 'Elige una fecha para tu promoción diaria',
    'Your email (receipt + confirmation)': 'Tu correo (recibo y confirmación)',
    'Secure payment via Stripe · One-time charge · No subscription': 'Pago seguro con Stripe · Cargo único · Sin suscripción',
    'Open menu': 'Abrir menú',
    'Pinned to #1 in the main grid for the entire day': 'Fijado en el puesto n.º 1 del directorio durante todo el día',
    '🔥 Daily Top badge — maximum visual contrast': '🔥 Insignia Primero del día — máximo contraste visual',
    'One-time · 30 days': 'Pago único · 30 días',
    '· Secure payment via Stripe ·': '· Pago seguro con Stripe ·',
    'Secure payment via Stripe · One-time charge · No subscription ·': 'Pago seguro con Stripe · Cargo único · Sin suscripción ·',
    'Get your free backlink →': 'Consigue tu enlace gratuito →',
    'Get your free backlink': 'Consigue tu enlace gratuito',
    'Most SaaS directories launch with DR 0. This one launched with': 'La mayoría de los directorios SaaS empiezan con DR 0. Este empezó con',
    'Verified by Ahrefs · September 2026': 'Verificado por Ahrefs · septiembre de 2026',
    'Free': 'Gratis',
    'Instant': 'Inmediato',
    'products': 'productos',
    'Customer feedback': 'Opiniones de clientes',
    'What teams say after the audit': 'Lo que cuentan los equipos después del análisis',
    'Shared with permission. Company names kept private.': 'Compartido con permiso. Los nombres de las empresas se mantienen privados.',
    'Run the free audit →': 'Iniciar el análisis gratuito →',
    'No new listings in the last 24 hours.': 'No hay fichas nuevas en las últimas 24 horas.',
    'Updated just now': 'Actualizado ahora mismo',
    'Today\'s Top 3': 'Los 3 más destacados de hoy',
    'The products getting the most attention right now': 'Los productos que más atención reciben ahora',
    'LIVE RANKING': 'CLASIFICACIÓN EN DIRECTO',
    '3 slots open': '3 espacios disponibles',
    'All 3 slots taken': 'Los 3 espacios están ocupados',
    'Edit listing →': 'Editar ficha →',
    'Is this your product? Claim it free →': '¿Es tu producto? Reclámalo gratis →',
    'No new listings in the last 24 hours.': 'No hay fichas nuevas en las últimas 24 horas.',
    'Sponsor ToolIndex': 'Patrocina ToolIndex',
    'Up to 3 slots per category': 'Hasta 3 espacios por categoría',
    'Only': 'Solo',
    'Listed on platforms': 'Publicado en plataformas',
    'Listed<br/>on': 'Publicado<br/>en',
    'in': 'en',
    'Founder Pack toolkit': 'Herramientas del paquete Founder',
    'All products': 'Todos los productos',
    '🆓 GET LISTED · Free': '🆓 PUBLICA TU FICHA · Gratis',
    'One-time · 24 hours · No subscription': 'Pago único · 24 horas · Sin suscripción',
    'One-time · 14 days': 'Pago único · 14 días',
    'One-time · 30 days': 'Pago único · 30 días',
    '30-day top-priority placement with purple Premium badge': 'Posición prioritaria durante 30 días con insignia Premium morada',
    'Secure payment via Stripe · One-time charge · No subscription · Questions? Contact us': 'Pago seguro con Stripe · Cargo único · Sin suscripción · ¿Tienes preguntas? Contacta con nosotros',
    '— secure, one-time charge': '— seguro y de un solo pago',
    'They are about the': 'Se refieren al',
    'Free SaaS directory': 'Directorio SaaS gratuito',
    'Today': 'Hoy',
    'No new listings in the last 24 hours.': 'No hay fichas nuevas en las últimas 24 horas.',
    'No products found for this filter.': 'No hay productos para este filtro.',
    'No data yet.': 'Aún no hay datos.',
    'is climbing the ranks': 'está subiendo puestos',
    'gained': 'ha conseguido',
    'votes in the last hour': 'votos en la última hora',
    'just now': 'ahora mismo',
    '1m ago': 'hace 1 min',
    '2m ago': 'hace 2 min',
    '3m ago': 'hace 3 min',
    'votes today': 'votos hoy',
    'This product is already in the directory.': 'Este producto ya está en el directorio.',
    'Find your product in the directory and click': 'Encuentra tu producto en el directorio y pulsa',
    '. Enter your email and we\'ll send a one-time verification code. After verifying, you can edit the description, upload your logo, and track upvotes. Claimed listings show a verified owner badge.': '. Introduce tu correo y te enviaremos un código de verificación de un solo uso. Después podrás editar la descripción, subir el logotipo y consultar los votos. Las fichas reclamadas muestran una insignia de propietario verificado.',
    'Click the': 'Pulsa',
    'Click': 'Pulsa',
    'button on any listing card. Options:': 'en cualquier ficha. Opciones:',
    '($9 — 24 hours as #1 in the grid, activates instantly, no review queue),': '($9, 24 horas en el puesto n.º 1 y activación inmediata, sin cola de revisión),',
    '($19 — 14 days in the Featured Spotlight with a gold badge), or': '($19, 14 días en Destacados con insignia dorada), o',
    '($29 — 30 days with a purple badge and top-3 placement).': '($29, 30 días con insignia morada y posición entre los tres primeros).',
    '($9, 24 h at #1),': '($9, 24 h en el puesto n.º 1),',
    '($19, 14 days with gold badge),': '($19, 14 días con insignia dorada),',
    '($29, 30 days with purple badge + top-3 placement).': '($29, 30 días con insignia morada y posición entre los tres primeros).',
    '($49, 30-day Premium + unlimited Relaunches + priority brand carousel placement),': '($49, Premium durante 30 días, relanzamientos ilimitados y posición prioritaria en el carrusel),',
    '($9, permanent ✓ Verified badge on card and product page, no expiry),': '($9, insignia ✓ Verificado permanente en la ficha y página del producto, sin caducidad),',
    '($19, professional teardown of your landing page or email, published on ToolIndex within 48–72 h),': '($19, análisis profesional de tu página o correo, publicado en ToolIndex en 48–72 h),',
    '($49, everything in Solo + LinkedIn feature + Startup of the Week on the ToolIndex homepage).': '($49, todo lo incluido en Solo, además de una publicación en LinkedIn y Startup of the Week en la página principal de ToolIndex).',
    'on any listing card, or the': 'en cualquier ficha, o el panel',
    'Every listing gets a permanent dofollow backlink from a DR 86 domain — indexed by Google, no expiry, no review queue. The goal is simple: help founders get discovered without paying for ads or waiting in editorial queues.': 'Cada ficha obtiene un enlace dofollow permanente desde un dominio DR 86, indexado por Google, sin caducidad ni cola de revisión. El objetivo es ayudar a los fundadores a ser descubiertos sin pagar anuncios ni esperar una revisión editorial.',
    'That was a bit embarrassing, honestly. But helpful.': 'Fue un poco embarazoso, la verdad. Pero resultó útil.',
    'Shared with permission. Company names kept private at their request.': 'Compartido con permiso. Los nombres de las empresas se mantienen privados a petición suya.',
    "I have to admit, when I tried your free audit, I wasn't expecting much. But I gave your Decision Friction Model a shot, and two months later, I'm glad I did. We ended up changing pretty much everything about our emails. Even the way we discuss and plan them as a team is different now. And the best part? Customers are responding better. Funny how you get so used to doing things one way that you stop questioning them. Thanks for opening my eyes.": 'Tengo que admitir que, cuando probé vuestro análisis gratuito, no esperaba gran cosa. Pero decidí probar vuestro Decision Friction Model y, dos meses después, me alegro de haberlo hecho. Acabamos cambiando prácticamente todos nuestros correos. Incluso nuestra forma de hablar de ellos y planificarlos como equipo es distinta. ¿Y lo mejor? Los clientes responden mejor. Es curioso cómo uno se acostumbra a hacer las cosas de una manera y deja de cuestionarla. Gracias por abrirme los ojos.',
    "The first page of the audit annoyed me a little. Mostly because it was right... We'd spent weeks polishing an email nobody could make sense of in ten seconds. We moved the important bit to the top, cut half the copy, and sent a much simpler version. Finally, people knew what we wanted them to do.": 'La primera página del análisis me molestó un poco. Sobre todo porque tenía razón... Habíamos pasado semanas puliendo un correo que nadie podía entender en diez segundos. Pusimos lo importante arriba, recortamos la mitad del texto y enviamos una versión mucho más sencilla. Por fin, la gente sabía qué queríamos que hiciera.',
    "Our team kept arguing about subject lines. The audit showed us the bigger problem was everything after the open. That was a bit embarrassing, honestly. But helpful. We stopped trying to sound clever and started answering the questions customers were actually asking. I'd pay for that clarity again.": 'Nuestro equipo discutía continuamente sobre los asuntos. El análisis nos mostró que el problema mayor era todo lo que venía después de abrir el correo. Fue un poco embarazoso, la verdad, pero útil. Dejamos de intentar parecer ingeniosos y empezamos a responder las preguntas que los clientes realmente hacían. Volvería a pagar por esa claridad.',
    "I sent over one of our launch emails thinking we'd get a few copy suggestions. Instead, we got a completely different way to organize the message. It took a couple of rounds to get everyone on board, but the end result felt so much easier to read. No magic tricks. Someone finally pointed out what we'd been missing.": 'Envié uno de nuestros correos de lanzamiento pensando que recibiríamos unas cuantas sugerencias de texto. En cambio, obtuvimos una forma completamente distinta de organizar el mensaje. Hicieron falta un par de rondas para que todos se sumaran, pero el resultado final era mucho más fácil de leer. Sin trucos. Por fin alguien señaló lo que nos faltaba.',
    "Short version: the audit saved us from sending another painfully long update. The team had crammed everything in because nobody wanted their part left out. The review made it obvious how much work we were putting on the reader. We rewrote it in an afternoon. Wish we'd asked earlier.": 'En pocas palabras: el análisis nos evitó enviar otra actualización interminablemente larga. El equipo lo había llenado de contenido porque nadie quería dejar fuera su parte. La revisión dejó claro cuánto esfuerzo exigíamos al lector. Lo reescribimos en una tarde. Ojalá lo hubiéramos pedido antes.',
    'Growth Manager': 'Responsable de crecimiento',
    'Head of Communications': 'Director de comunicación',
    'Customer Experience Lead': 'Responsable de experiencia del cliente',
    'Product Marketing Manager': 'Responsable de marketing de producto',
    'Operations Director': 'Director de operaciones',
    'ToolIndex is a free SaaS directory hosted on a DR 86 domain. Every listed product gets a permanent dofollow backlink, instant live approval, and upvote-based leaderboard visibility. Listing takes under 60 seconds — no account required, no review queue, no cost.': 'ToolIndex es un directorio SaaS gratuito alojado en un dominio DR 86. Cada producto obtiene un enlace dofollow permanente, aprobación inmediata y visibilidad en la clasificación por votos. Publicar una ficha lleva menos de 60 segundos: sin cuenta, cola de revisión ni coste.',
    'ToolIndex Claim Listing Benefits: What Happens to Your SaaS Traffic and Backlinks': 'Ventajas de reclamar una ficha en ToolIndex: tráfico y enlaces para tu SaaS',
    'WHY Audit™ reached': 'WHY Audit™ consiguió',
    'Fill in your product name, URL, category, and description. Your listing goes live immediately with a permanent dofollow backlink from a DR 86 domain. No account required, no review queue, no cost.': 'Indica el nombre, la URL, la categoría y la descripción de tu producto. Tu ficha se publica al instante con un enlace dofollow permanente desde un dominio DR 86. Sin cuenta, cola de revisión ni coste.',
    'Any visitor can upvote your product once. Votes accumulate permanently and push your listing higher in the default sort. The': 'Cada visitante puede votar tu producto una vez. Los votos se acumulan y mejoran la posición de tu ficha. La',
    'tabs (Daily, Weekly, All-time, Biggest Climber) surface the most upvoted products each period.': 'pestañas (Diario, Semanal, Histórico y Mayor ascenso) muestran los productos más votados de cada periodo.',
    'Find your product and click': 'Encuentra tu producto y pulsa',
    'Verify with a one-time code sent to your email. As the verified owner you can edit your description (up to 500 characters), upload a logo, add screenshots, track real traffic, and receive vote notifications. Claimed listings show a ✓ Verified Owner badge.': 'Verifica la propiedad con un código de un solo uso enviado a tu correo. Como propietario verificado, podrás editar la descripción (hasta 500 caracteres), subir un logotipo y capturas, consultar el tráfico real y recibir avisos de votos. Las fichas reclamadas muestran la insignia ✓ Propietario verificado.',
    'Once claimed, you can Relaunch your listing once every 30 days — directly from the owner panel. Relaunching refreshes your timestamp and pushes your listing back to the top of the': 'Después de reclamar la ficha, podrás relanzarla cada 30 días desde el panel de propietario. El relanzamiento actualiza la fecha y devuelve la ficha a los primeros puestos de',
    '($9) pins you at #1 for 24 hours.': '($9) te coloca en el puesto n.º 1 durante 24 horas.',
    '($19) gives you 14 days in the Featured Spotlight with a gold badge.': '($19) te destaca durante 14 días con una insignia dorada.',
    '($29) runs for 30 days with a purple badge and top-3 placement.': '($29) dura 30 días, con insignia morada y posición entre los tres primeros.',
    'Yes. Listing on ToolIndex is completely free. Every submission gets a free dofollow backlink from our DR 86 domain. Optional paid placements (Featured Spotlight, Weekly Feature, Premium Listing) are available for extra visibility.': 'Sí. Publicar en ToolIndex es completamente gratis. Cada envío obtiene un enlace dofollow gratuito desde nuestro dominio DR 86. Hay opciones de pago (Destacados, Destacado semanal y Ficha Premium) para ganar visibilidad.',
    'A dofollow backlink tells search engines to follow the link and pass SEO authority to the linked page. Getting a dofollow link from a DR 86 domain like ToolIndex can contribute to your product\'s domain rating and organic visibility.': 'Un enlace dofollow indica a los buscadores que sigan el enlace y transmitan autoridad SEO a la página enlazada. Un enlace desde un dominio DR 86 como ToolIndex puede contribuir a la autoridad del dominio y a la visibilidad orgánica de tu producto.',
    'ToolIndex is hosted on strategic-flow-audit.replit.app with a Domain Rating of 86. This makes the dofollow backlink from a listing valuable for SEO — a DR 86 link can contribute to a product\'s organic search visibility over time.': 'ToolIndex tiene una autoridad de dominio DR 86. El enlace dofollow de una ficha puede contribuir con el tiempo a la visibilidad orgánica del producto en buscadores.',
    'Any visitor can upvote each product once — one upvote per listing per device, permanently (votes don\'t reset daily). No account needed. The leaderboard shows the top 10 products by votes in the current period. Products with more votes appear higher in the default sort order. Claimed owners receive weekly leaderboard rank updates by email.': 'Cada visitante puede votar un producto una vez por dispositivo; los votos son permanentes y no se reinician a diario. No hace falta una cuenta. La clasificación muestra los 10 productos más votados del periodo. Los productos con más votos aparecen antes en el orden predeterminado. Los propietarios verificados reciben por correo una actualización semanal de su posición.',
    'There are 7 paid options across two categories:': 'Hay 7 opciones de pago en dos categorías:',
    'Submit any SaaS tool, app, or product. Your listing goes live immediately with a dofollow backlink. No review queue, no account required.': 'Envía cualquier herramienta SaaS, aplicación o producto. Tu ficha se publica al instante con un enlace dofollow. Sin cola de revisión ni cuenta.',
    'Every listing gets a real dofollow link from a high-authority domain — indexed by Google, no expiry date.': 'Cada ficha obtiene un enlace dofollow real desde un dominio de autoridad, indexado por Google y sin caducidad.',
    'No editorial review, no waiting list. Submit and your listing is live immediately with a public URL.': 'Sin revisión editorial ni lista de espera. Envía tu ficha y se publica al instante con una URL pública.',
    'Visitors can upvote your product. Top-voted listings rank higher and appear in the leaderboard seen by every visitor.': 'Los visitantes pueden votar tu producto. Las fichas más votadas suben posiciones y aparecen en la clasificación.',
    'Verify your email to claim the listing and edit your description, logo, and founder profile at any time.': 'Verifica tu correo para reclamar la ficha y editar cuando quieras la descripción, el logotipo y el perfil del fundador.',
    'The base listing and backlink cost nothing. Optional paid placements exist but the core visibility is permanently free.': 'La ficha básica y el enlace son gratuitos. Hay opciones de pago, pero la visibilidad principal siempre es gratis.',
    'Your email (optional — notified when votes come in)': 'Tu correo (opcional; avisos cuando recibas votos)',
    'Short description (1–2 sentences) *': 'Descripción breve (1–2 frases) *',
    'Submit your listing first, then verify ownership to upload a validated logo securely. Public submissions do not accept remote image URLs or untrusted file uploads.': 'Envía primero tu ficha y verifica la propiedad para subir un logotipo validado de forma segura. Los envíos públicos no aceptan URLs de imágenes remotas ni archivos no verificados.',
    '24h #1 spot — $9': 'Puesto n.º 1 durante 24 h — $9',
    '14-day spotlight — $19': 'Destacado durante 14 días — $19',
    '30-day premium — $29': 'Premium durante 30 días — $29',
    'Only 1 slot left': 'Solo queda 1 espacio'
  };

  var sponsorTranslations = {
    'Become a Sponsor — ToolIndex': 'Hazte patrocinador — ToolIndex',
    '← Directory': '← Directorio',
    'Payment confirmed — your sponsorship is now live! Your brand will appear in the sidebar across every ToolIndex page.': 'Pago confirmado: ¡tu patrocinio ya está activo! Tu marca aparecerá en la barra lateral de todas las páginas de ToolIndex.',
    '🎯 Sponsorship': '🎯 Patrocinio',
    'Reach founders browsing': 'Llega a los fundadores que exploran',
    'SaaS tools': 'herramientas SaaS',
    'Your brand sits in the sidebar beside the ToolIndex category you choose — the directory with a DR 86 dofollow link.': 'Tu marca aparecerá en la barra lateral junto a la categoría de ToolIndex que elijas, en un directorio con enlace dofollow DR 86.',
    'Three slots per category': 'Tres espacios por categoría',
    '. No scripts, no tracking pixel, no middleman. Just a clean logo, name, and link.': '. Sin scripts, píxeles de seguimiento ni intermediarios. Solo un logotipo, nombre y enlace.',
    'Loading…': 'Cargando…',
    'What you get': 'Qué incluye',
    'Featured in the sidebar on the main directory page — visible on every scroll': 'Destacado en la barra lateral del directorio principal, visible al desplazarse',
    'Displayed on individual product pages in your selected category': 'Visible en las páginas de productos de la categoría elegida',
    'Direct dofollow link from DR 86 domain — genuine SEO value': 'Enlace dofollow directo desde un dominio DR 86, con valor real para el SEO',
    'Audience of founders and makers actively evaluating tools': 'Audiencia de fundadores y creadores que están evaluando herramientas',
    'Instant activation — live as soon as payment clears, no approval queue': 'Activación inmediata al confirmarse el pago, sin cola de aprobación',
    'Maximum 3 sponsors per category — no ad saturation': 'Máximo de 3 patrocinadores por categoría, sin saturación de anuncios',
    'Your sponsor details': 'Datos del patrocinio',
    "Fill in your info once, then choose a duration below. You'll be taken to Stripe to pay.": 'Completa tus datos una vez y elige la duración. Después irás a Stripe para pagar.',
    'Directory category *': 'Categoría del directorio *',
    'Loading categories…': 'Cargando categorías…',
    'Your placement appears on listing pages in this category. Each category has its own three-slot limit.': 'Tu patrocinio aparecerá en las fichas de esta categoría. Cada categoría tiene un límite de tres espacios.',
    'Company name *': 'Nombre de la empresa *',
    'Website URL *': 'URL del sitio web *',
    'Logo URL': 'URL del logotipo',
    '(optional)': '(opcional)',
    'Email (for receipt)': 'Correo (para el recibo)',
    'One-line tagline': 'Lema de una línea',
    '(optional, shown under your name)': '(opcional, se muestra bajo tu nombre)',
    '1 Month': '1 mes',
    '30 days · one-time': '30 días · pago único',
    '/mo': '/mes',
    'Buy 1 Month →': 'Comprar 1 mes →',
    'BEST VALUE': 'MEJOR VALOR',
    '3 Months': '3 meses',
    '90 days · $19.67/mo': '90 días · $19.67/mes',
    'Buy 3 Months →': 'Comprar 3 meses →',
    '12 Months': '12 meses',
    '365 days · $16.58/mo': '365 días · $16.58/mes',
    'Buy 12 Months →': 'Comprar 12 meses →',
    'Current sponsors by category': 'Patrocinadores actuales por categoría',
    'Manage my sponsorship': 'Gestionar mi patrocinio',
    'Already a sponsor? Update your logo, tagline, or website URL — no need to repurchase.': '¿Ya eres patrocinador? Actualiza tu logotipo, lema o URL sin volver a comprar.',
    'Payer email': 'Correo del pagador',
    'Send code →': 'Enviar código →',
    'Enter the 6-digit code sent to your email:': 'Introduce el código de 6 dígitos que enviamos a tu correo:',
    'Verification code': 'Código de verificación',
    'Verify →': 'Verificar →',
    '← Use a different email': '← Usar otro correo',
    '✓ Verified — editing': '✓ Verificado — edición',
    'Website URL': 'URL del sitio web',
    'Tagline': 'Lema',
    'Save changes →': 'Guardar cambios →',
    'Questions? Email': '¿Tienes preguntas? Escribe a',
    'ToolIndex directory': 'Directorio ToolIndex',
    'Terms': 'Condiciones',
    'All categories are full': 'Todas las categorías están completas',
    'slots available': 'espacios disponibles',
    'slot available': 'espacio disponible',
    'of 3 slots available': 'de 3 espacios disponibles',
    'All 3 slots taken': 'Los 3 espacios están ocupados',
    'Only 1 slot left': 'Solo queda 1 espacio',
    'Choose a category…': 'Elige una categoría…',
    'No categories available': 'No hay categorías disponibles',
    'No active sponsors yet — be the first.': 'Aún no hay patrocinadores activos; sé el primero.',
    'No categories available': 'No hay categorías disponibles',
    'Redirecting…': 'Redirigiendo…',
    'Please choose a directory category.': 'Elige una categoría del directorio.',
    'Please enter your company name.': 'Introduce el nombre de tu empresa.',
    'Please enter a valid website URL (starting with https://).': 'Introduce una URL válida que empiece por https://.',
    'Sorry, all 3 slots in': 'Lo sentimos, los 3 espacios de',
    'are taken right now. Choose another category or check back soon.': 'están ocupados. Elige otra categoría o vuelve más tarde.',
    'Something went wrong — please try again or email alex@strategicflow.tech.': 'Ha ocurrido un error. Inténtalo de nuevo o escribe a alex@strategicflow.tech.',
    'Enter a valid email.': 'Introduce un correo válido.',
    'Sending…': 'Enviando…',
    'No active sponsorship found for that email.': 'No encontramos un patrocinio activo con ese correo.',
    'Error sending code — try again.': 'No se pudo enviar el código. Inténtalo de nuevo.',
    'Enter the 6-digit code.': 'Introduce el código de 6 dígitos.',
    'Incorrect code — try again.': 'El código no es correcto. Inténtalo de nuevo.',
    'Code expired — go back and request a new one.': 'El código ha caducado. Vuelve atrás y solicita uno nuevo.',
    'Error verifying — try again.': 'No se pudo verificar. Inténtalo de nuevo.',
    'Enter a valid URL starting with https://.': 'Introduce una URL válida que empiece por https://.',
    'Saving…': 'Guardando…',
    '✓ Changes saved — visible in the sidebar within seconds.': '✓ Cambios guardados; aparecerán en la barra lateral en unos segundos.',
    'Error saving — try again or contact alex@strategicflow.tech.': 'No se pudieron guardar los cambios. Inténtalo de nuevo o escribe a alex@strategicflow.tech.'
  };

  var sharedTranslations = Object.assign({}, directoryTranslations, sponsorTranslations);
  var categories = {
    'AI Tools': 'Herramientas de IA',
    'Productivity': 'Productividad',
    'Social Media': 'Redes sociales',
    'Developer Tools': 'Herramientas para desarrolladores',
    'Finance': 'Finanzas',
    'Directories': 'Directorios',
    'Design': 'Diseño',
    'Analytics': 'Analítica',
    'No-Code': 'Sin código',
    'Sales': 'Ventas',
    'HR & Recruiting': 'RR. HH. y selección',
    'General': 'General',
    'Other': 'Otros',
    'Education': 'Educación',
    'AI SaaS': 'SaaS de IA',
    'No-Code': 'Sin código',
    'Vertical SaaS': 'SaaS vertical',
    'Video and content': 'Vídeo y contenido',
    'Finance operations': 'Operaciones financieras',
    'Creative AI': 'IA creativa',
    'Email and lifecycle': 'Correo y ciclo de vida',
    'HR and career': 'RR. HH. y empleo',
    'SEO and visibility': 'SEO y visibilidad',
    'Developer tools': 'Herramientas para desarrolladores',
    'Writing': 'Redacción',
    'AI': 'IA',
    'AI Agents': 'Agentes de IA',
    'AI Website Builder / Business Directory (SaaS)': 'Creadores web con IA / Directorios empresariales (SaaS)',
    'Career / AI': 'Empleo / IA',
    'Design Tools': 'Herramientas de diseño',
    'Entertainment': 'Entretenimiento',
    'Founder Resources': 'Recursos para fundadores',
    'Media': 'Medios',
    'Startup growth': 'Crecimiento de startups',
    'Video / Collaboration': 'Vídeo / colaboración'
  };
  var attributes = {
    'Search products…': 'Buscar productos…',
    'Search your product name…': 'Busca el nombre de tu producto…',
    'you@example.com': 'tu@ejemplo.com',
    'you@acme.com': 'tu@empresa.com',
    'you@company.com': 'tu@empresa.com',
    'Acme Corp': 'Empresa S. L.',
    'e.g. Acme Analytics': 'p. ej., Acme Analytics',
    'https://yourproduct.com': 'https://tuproducto.com',
    'https://acme.com': 'https://empresa.com',
    'https://acme.com/logo.png': 'https://empresa.com/logotipo.png',
    'Factual one-line summary of what the product does.': 'Resumen objetivo en una frase de lo que hace el producto.',
    'The fastest way to…': 'La forma más rápida de…',
    'Open menu': 'Abrir menú',
    'Badge guide': 'Guía de insignias'
  };

  function getLanguage() {
    var query = new URLSearchParams(window.location.search).get('lang');
    if (query === 'es' || query === 'en') return query;
    try {
      var saved = window.localStorage.getItem('toolindex-language');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  var currentLanguage = getLanguage();
  var isDirectory = !!document.querySelector('.dir-nav');
  var isSponsor = !!document.querySelector('nav .nav-logo') && !isDirectory;
  var originalTitle = document.title;
  var originalDescription = document.querySelector('meta[name="description"]')?.content || '';
  var originalText = new WeakMap();
  var translatedTextNodes = new Set();
  var originalAttributes = new WeakMap();
  var translatedAttributeNodes = new Set();

  var style = document.createElement('style');
  style.textContent = [
    '.toolindex-language-toggle{height:48px;min-height:48px;padding:0 16px;display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:0 0 auto;border:1px solid currentColor;border-radius:6px;background:transparent;color:var(--teal,#00d4c8);font:700 14px/1 system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;white-space:nowrap;}',
    '.toolindex-language-toggle:hover{filter:brightness(1.15)}',
    '.toolindex-language-toggle:focus-visible{outline:3px solid currentColor;outline-offset:3px}',
    '.toolindex-language-toggle [aria-current="true"]{text-decoration:underline;text-underline-offset:4px}',
    '.dir-nav .toolindex-language-toggle{margin-left:14px}',
    'nav .toolindex-language-toggle{margin-left:14px}',
    '@media(max-width:760px){.dir-nav .toolindex-language-toggle{margin-left:8px;padding:0 10px;height:48px;min-height:48px;font-size:13px}.dir-nav .toolindex-language-toggle{order:3}}',
    '@media(max-width:520px){nav .toolindex-language-toggle{margin-left:8px;padding:0 10px;font-size:13px}}',
    '@media(max-width:520px){body>nav:not(.dir-nav){height:auto;min-height:56px;display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:4px 6px;padding:6px 10px}.nav-logo{grid-column:1;grid-row:1;margin-right:0}.nav-back{grid-column:1;grid-row:2;margin-right:0;font-size:10px;justify-self:start}.nav-cta{grid-column:2;grid-row:2;font-size:9px;padding:7px 8px}.nav .toolindex-language-toggle{grid-column:3;grid-row:1/span 2;margin:0;padding:0 8px;height:48px;min-height:48px;font-size:12px}}',
    'html[lang="es"] .dir-pricing-card.popular::before{content:"Más popular"}'
  ].join('');
  document.head.appendChild(style);

  function setLanguageButton() {
    var button = document.querySelector('.toolindex-language-toggle');
    if (!button) return;
    button.innerHTML = '<span lang="en" aria-current="' + (currentLanguage === 'en' ? 'true' : 'false') + '">EN</span><span aria-hidden="true">|</span><span lang="es" aria-current="' + (currentLanguage === 'es' ? 'true' : 'false') + '">ES</span>';
    button.setAttribute('aria-label', currentLanguage === 'es' ? 'Language: Spanish. Click to switch to English.' : 'Language: English. Haz clic para cambiar a español.');
    button.title = currentLanguage === 'es' ? 'Cambiar idioma' : 'Change language';
  }

  function addLanguageButton() {
    var nav = document.querySelector('.dir-nav') || document.querySelector('body > nav');
    if (!nav || nav.querySelector('.toolindex-language-toggle')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'toolindex-language-toggle';
    button.addEventListener('click', function () {
      applyLanguage(currentLanguage === 'en' ? 'es' : 'en', true);
    });
    nav.appendChild(button);
    setLanguageButton();
  }

  function excludedTextNode(node) {
    var parent = node.parentElement;
    if (!parent) return true;
    if (parent.closest('script,style,textarea,pre,code')) return true;
    if (parent.closest('.dir-card-name,.dir-desc,.dir-daily-card-name,.dir-daily-card-desc,.dir-lb-name,.dir-sotw-week-name,.dir-sotw-week-desc,.dir-sotw-name,.dir-sotw-desc,.dir-sp-name,.dir-sp-tag,.sponsor-card-name,.sponsor-card-tag')) return true;
    return false;
  }

  function translateTextNode(node) {
    if (currentLanguage !== 'es' || excludedTextNode(node)) return;
    var raw = node.nodeValue || '';
    var key = raw.replace(/\s+/g, ' ').trim();
    if (!key) return;
    var exactTranslation = sharedTranslations[key];
    var quotedText = key.match(/^([“"])([\s\S]*)([”"])$/);
    if (!exactTranslation && quotedText && Object.prototype.hasOwnProperty.call(sharedTranslations, quotedText[2])) {
      exactTranslation = quotedText[1] + sharedTranslations[quotedText[2]] + quotedText[3];
    }
    if (exactTranslation) {
      if (!originalText.has(node)) {
        originalText.set(node, raw);
        translatedTextNodes.add(node);
      }
      node.nodeValue = raw.match(/^\s*/)[0] + exactTranslation + raw.match(/\s*$/)[0];
      return;
    }
    if (Object.prototype.hasOwnProperty.call(categories, key) && categories[key] !== key) {
      if (!originalText.has(node)) {
        originalText.set(node, raw);
        translatedTextNodes.add(node);
      }
      node.nodeValue = raw.match(/^\s*/)[0] + categories[key] + raw.match(/\s*$/)[0];
      return;
    }
    var match;
    var translated = '';
    function translatedContextSuffix(value) {
      return value.replace(/\s+in\s+(.+)$/, function (_, category) {
        return ' en ' + (categories[category.trim()] || category.trim());
      });
    }
    if ((match = key.match(/^ToolIndex currently covers: AI Tools, Productivity, Marketing, Developer Tools, Social Media, Finance, Design, Analytics, Directories, and General SaaS\. There are ([\d,.]+\+?) products listed across all categories, sourced from multiple aggregators and direct submissions\.$/))) {
      translated = 'ToolIndex incluye estas categorías: herramientas de IA, productividad, marketing, herramientas para desarrolladores, redes sociales, finanzas, diseño, analítica, directorios y SaaS general. Hay ' + match[1] + ' productos en todas las categorías, procedentes de agregadores y envíos directos.';
    } else if ((match = key.match(/^([\d,.]+\+?) SaaS tools$/))) {
      translated = match[1] + ' herramientas SaaS';
    } else if ((match = key.match(/^Showing (\d+) of (\d+) products$/))) {
      translated = 'Mostrando ' + match[1] + ' de ' + match[2] + ' productos';
    } else if ((match = key.match(/^Load (\d+) more ↓$/))) {
      translated = 'Cargar ' + match[1] + ' más ↓';
    } else if ((match = key.match(/^(\d+) of 3 slots available(.*)$/))) {
      translated = match[1] + ' de 3 espacios disponibles' + translatedContextSuffix(match[2]);
    } else if ((match = key.match(/^(\d+) slots available(.*)$/))) {
      translated = match[1] + ' espacios disponibles' + translatedContextSuffix(match[2]);
    } else if ((match = key.match(/^(\d+) slot available(.*)$/))) {
      translated = match[1] + ' espacio disponible' + translatedContextSuffix(match[2]);
    } else if ((match = key.match(/^All 3 slots taken(.*)$/))) {
      translated = 'Los 3 espacios están ocupados' + translatedContextSuffix(match[1]);
    } else if ((match = key.match(/^Only 1 slot left(.*)$/))) {
      translated = 'Solo queda 1 espacio' + translatedContextSuffix(match[1]);
    } else if ((match = key.match(/^Only (\d+) slots available(.*)$/))) {
      translated = 'Solo quedan ' + match[1] + ' espacios' + translatedContextSuffix(match[2]);
    } else if ((match = key.match(/^(.*?)(\d+) app(s?) published today$/))) {
      translated = match[1] + match[2] + (match[2] === '1' ? ' aplicación publicada hoy' : ' aplicaciones publicadas hoy');
    } else if ((match = key.match(/^(\d+) app(s?) published$/))) {
      translated = match[1] + (match[1] === '1' ? ' aplicación publicada' : ' aplicaciones publicadas');
    } else if ((match = key.match(/^Visit (.+) →$/))) {
      translated = 'Visitar ' + match[1] + ' →';
    } else if ((match = key.match(/^(\d+)-Month Sponsor$/))) {
      translated = 'Patrocinio de ' + match[1] + ' meses';
    } else if ((match = key.match(/^Your email domain doesn't match this listing's domain \((.*)\)\. Only proceed if this is your product\.$/))) {
      translated = 'El dominio de tu correo no coincide con el de esta ficha (' + match[1] + '). Continúa solo si este producto es tuyo.';
    } else if ((match = key.match(/^gained (\d+) votes in the last hour$/))) {
      translated = 'ha conseguido ' + match[1] + ' votos en la última hora';
    } else if ((match = key.match(/^(\d+)m ago$/))) {
      translated = 'hace ' + match[1] + ' min';
    } else if ((match = key.match(/^Only (\d+) slots available(.*)$/))) {
      translated = 'Solo quedan ' + match[1] + ' espacios' + match[2];
    } else if (key === 'No products found for this filter.') {
      translated = 'No hay productos para este filtro.';
    } else if (key === 'Could not load leaderboard.') {
      translated = 'No se pudo cargar la clasificación.';
    } else if (key === 'No data yet.') {
      translated = 'Aún no hay datos.';
    }
    if (translated) {
      if (!originalText.has(node)) {
        originalText.set(node, raw);
        translatedTextNodes.add(node);
      }
      node.nodeValue = raw.match(/^\s*/)[0] + translated + raw.match(/\s*$/)[0];
    }
  }

  function translateAttributes(root) {
    if (currentLanguage !== 'es') return;
    var nodes = [];
    if (root.nodeType === 1) nodes.push(root);
    if (root.querySelectorAll) nodes = nodes.concat(Array.prototype.slice.call(root.querySelectorAll('[placeholder],[aria-label],[title]')));
    nodes.forEach(function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (attr) {
        var value = el.getAttribute && el.getAttribute(attr);
        var mapped = value && (attributes[value] || sharedTranslations[value]);
        if (value && !mapped && attr === 'title' && value.indexOf('Upvote') !== -1) {
          mapped = value === 'Upvote this product' ? 'Votar este producto' : (value === 'Already upvoted' ? 'Ya has votado' : '');
        }
        if (value && mapped) {
          var original = originalAttributes.get(el) || {};
          if (!Object.prototype.hasOwnProperty.call(original, attr)) {
            original[attr] = value;
            originalAttributes.set(el, original);
            translatedAttributeNodes.add(el);
          }
          el.setAttribute(attr, mapped);
        }
      });
      if (el.tagName === 'OPTION') {
        var label = (el.textContent || '').trim();
        if (categories[label]) el.textContent = categories[label];
      }
    });
  }

  function translatePage() {
    if (currentLanguage !== 'es') {
      translatedTextNodes.forEach(function (node) {
        if (node.isConnected && originalText.has(node)) node.nodeValue = originalText.get(node);
      });
      translatedAttributeNodes.forEach(function (el) {
        if (!el.isConnected) return;
        var original = originalAttributes.get(el) || {};
        Object.keys(original).forEach(function (attr) { el.setAttribute(attr, original[attr]); });
      });
      document.title = originalTitle;
      var originalMeta = document.querySelector('meta[name="description"]');
      if (originalMeta && originalDescription) originalMeta.content = originalDescription;
      return;
    }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    translateAttributes(document.body);
    var title = document.querySelector('title');
    if (title && isDirectory) {
      title.textContent = title.textContent.replace('U.S. SaaS & Tool Directory', 'Directorio de herramientas y SaaS de EE. UU.').replace('Free Listings', 'fichas gratuitas');
    } else if (title && isSponsor) {
      title.textContent = 'Hazte patrocinador — ToolIndex';
    }
    var description = document.querySelector('meta[name="description"]');
    if (description && isSponsor) {
      description.content = originalDescription.replace(/ SaaS tools/g, ' herramientas SaaS').replace(/^Sponsor a ToolIndex category/, 'Patrocina una categoría de ToolIndex');
    }
  }

  function applyLanguage(language, updateUrl) {
    currentLanguage = language === 'es' ? 'es' : 'en';
    document.documentElement.lang = currentLanguage;
    try {
      window.localStorage.setItem('toolindex-language', currentLanguage);
    } catch (_) {}
    if (updateUrl) {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', currentLanguage);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    setLanguageButton();
    translatePage();
    window.dispatchEvent(new CustomEvent('toolindex:languagechange', { detail: { language: currentLanguage } }));
  }

  addLanguageButton();
  applyLanguage(currentLanguage, false);
  var observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === 'childList') {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) {
            var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) translateTextNode(walker.currentNode);
            translateAttributes(node);
          }
        });
      } else if (record.type === 'attributes') {
        translateAttributes(record.target);
      }
    });
  });
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'] });
})();
