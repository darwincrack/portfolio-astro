export type CaseStudy = {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  details: string;
  tags: string[];
  link: string;
  github: string;
  serviceHref: string;
  serviceLabel: string;
  whatsappMessage?: string;
  ctaLabel?: string;
  relatedBlog?: { href: string; label: string };
  // Muestra un botón que abre el asistente de la web
  tryAssistant?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "app-socios-club",
    title: "App de socios para un club social, conectada a Profit",
    summary: "Socios que pagan con Pago Móvil, reservan y entran con un QR, con saldos sincronizados desde Profit.",
    problem: "Un club social administra a sus socios en Profit y necesitaba que pudieran consultar su saldo, reportar pagos y reservar desde el celular, además de controlar quién entra al club, todo sin tocar su sistema administrativo.",
    solution: "Un sistema a medida sobre WordPress con una app web para socios y vigilantes. Los socios entran con su cédula, ven su saldo y su solvencia, reportan pagos con Pago Móvil, reservan áreas deportivas y sociales, anotan invitados y entran con un código QR. Los vigilantes escanean el QR en la puerta. El personal valida pagos y reservas desde un panel de administración.",
    result: "Saldos y facturas se sincronizan solos con Profit cada 5 minutos, sin modificar la contabilidad. La solvencia se muestra con un semáforo verde o rojo, los saldos se convierten con la tasa BCV del día y cada ingreso al club queda registrado.",
    details: "Integración de solo lectura con Profit (SQL Server) mediante un agente en la red del club, para no exponer la base de datos. Roles para titular, cónyuge, hijos, padres, transeúntes, vigilantes y administradores; núcleo familiar; reservas con calendario y validación de pagos; tasa BCV automática; reporte de accesos. La landing del club no es parte de este trabajo.",
    tags: ["WordPress", "PHP", "SQL Server", "Profit", "Pago Móvil", "QR"],
    link: "",
    github: "",
    serviceHref: "/servicios/webs-y-sistemas/",
    serviceLabel: "Ver webs y sistemas a medida",
    whatsappMessage: "Hola Darwin, necesito un sistema o app de socios para mi club o negocio.",
    relatedBlog: {
      href: "/blog/app-para-socios-de-un-club-pagos-reservas-y-qr/",
      label: "Leer más sobre este tipo de app"
    }
  },
  {
    slug: "croplife",
    title: "CropLife — actualización de la app",
    summary: "La app educativa estaba varias versiones atrás de React Native.",
    problem: "La app educativa CropLife seguía en React Native 0.67, lejos de las versiones actuales del framework y de sus dependencias.",
    solution: "Migración a React Native 0.79.6, con refactor del código para que siguiera funcionando en iOS y Android.",
    result: "App actualizada y compatible con la versión vigente del framework y con sus librerías.",
    details: "Actualización integral de la aplicación móvil educativa CropLife, de React Native 0.67 a 0.79.6, con refactor del código y de las dependencias para iOS y Android.",
    tags: ["React Native", "iOS", "Android"],
    link: "",
    github: "",
    serviceHref: "/servicios/aplicaciones-moviles/",
    serviceLabel: "Ver aplicaciones móviles"
  },
  {
    slug: "misca-studio",
    title: "Misca Studio — Optimización y conversión",
    summary: "La portada pesaba demasiado y el contacto quedaba escondido.",
    problem: "La portada dependía de Revolution Slider y un vídeo de fondo de unos 24 MB, pesado sobre todo en el móvil.",
    solution: "Hero nuevo en Elementor, vídeo reducido a unos 3,6 MB, imagen estática en móvil, LiteSpeed Cache, PHP 8.3, SEO técnico y botones de contacto.",
    result: "El vídeo de fondo pasó de unos 24 MB a unos 3,6 MB, con caché, CDN y la base técnica actualizada. En PageSpeed Insights de Google, la nota pasó de unos 40 a unos 80 en celular y de unos 60 a 100 en computadora.",
    details: "Trabajo integral en miscastudio.com, estudio de interiorismo en Girona: nuevo hero en Elementor sin Revolution Slider, vídeo de fondo reducido de unos 24 MB a unos 3,6 MB e imagen estática en móvil; LiteSpeed Cache y QUIC.cloud (WebP, minificación, CDN); limpieza de código demo y plantillas; SEO técnico; botones de contacto (WhatsApp, email, llamada) y selector de idiomas; actualización de plugins, PHP 8.3 y eliminación de temas inactivos.",
    tags: ["WordPress", "Elementor", "LiteSpeed", "SEO", "UX"],
    link: "https://miscastudio.com/",
    github: "",
    serviceHref: "/servicios/webs-y-sistemas/",
    serviceLabel: "Ver webs y sistemas a medida",
    whatsappMessage: "Hola Darwin, quiero mejorar la velocidad y conversión de mi web.",
    relatedBlog: {
      href: "/blog/la-web-carga-lenta-que-se-puede-hacer-antes-de-rehacerla/",
      label: "Qué hacer antes de rehacer una web lenta"
    }
  },
  {
    slug: "pago-movil-woocommerce",
    title: "Pago Móvil para WooCommerce",
    metaTitle: "Pago Móvil para WooCommerce en Venezuela | Darwin Cedeño",
    metaDescription: "Plugin de Pago Móvil para WooCommerce en Venezuela: cobra por transferencia bancaria móvil en tu tienda WordPress con los principales bancos del país.",
    summary: "Plugin de Pago Móvil para WooCommerce en Venezuela: cobra por transferencia bancaria móvil desde tu tienda WordPress con los principales bancos del país.",
    problem: "Una tienda online en Venezuela necesitaba cobrar con Pago Móvil directamente en el checkout, un método que WooCommerce no trae de serie y que los clientes locales usan a diario.",
    solution: "Plugin a medida para WordPress/WooCommerce integrado con los principales bancos venezolanos, pensado para que el comprador reporte su Pago Móvil sin salir del proceso de compra y el comercio pueda validar cada pedido con orden.",
    result: "El comercio puede recibir pagos por transferencia bancaria móvil desde la propia tienda, reduciendo los pedidos abandonados y evitando depender solo de capturas sueltas por WhatsApp.",
    details: "Plugin propio para WordPress y WooCommerce que implementa Pago Móvil en Venezuela. Se integra con los principales bancos del país, funciona junto con precios en dólares o en bolívares con tasa BCV y puede adaptarse al flujo de validación o facturación de cada tienda.",
    tags: ["WordPress", "Plugins", "WooCommerce", "Pago Móvil", "Venezuela"],
    link: "https://iqsalud.app/tienda/",
    github: "https://github.com/darwincrack/wp-payment-pago-movil",
    serviceHref: "/servicios/webs-y-sistemas/",
    serviceLabel: "Ver webs y sistemas a medida",
    whatsappMessage: "Hola Darwin, quiero cobrar con Pago Móvil en mi tienda WooCommerce.",
    ctaLabel: "Quiero Pago Móvil en mi tienda",
    relatedBlog: {
      href: "/blog/cobrar-con-pago-movil-en-una-tienda-online/",
      label: "Cómo cobrar con Pago Móvil en una tienda online"
    }
  },
  {
    slug: "meridiano-net",
    title: "meridiano.net",
    summary: "Portal deportivo de alto tráfico, desarrollado y mantenido durante años.",
    problem: "Los medios de Bloque de Armas necesitaban portales capaces de sostener mucho tráfico y crecer en búsqueda.",
    solution: "Dirección técnica y desarrollo de meridiano.net, el portal deportivo, junto con 2001online.com y Revista Ronda, durante varios años.",
    result: "Esas plataformas superaban el millón de visitas mensuales. El SEO y el rendimiento acompañaron un aumento del 200% en tráfico orgánico.",
    details: "Web de noticias deportivas. Desarrollo y mantenimiento durante varios años como parte de la dirección técnica de los medios de Bloque de Armas. El sitio ya fue actualizado por terceros.",
    tags: ["PHP", "JavaScript", "MySQL", "CMS"],
    link: "https://meridiano.net",
    github: "",
    serviceHref: "/servicios/webs-y-sistemas/",
    serviceLabel: "Ver webs y sistemas a medida"
  },
  {
    slug: "asistente-ia-darwincd",
    title: "Asistente con IA de darwincd.com",
    summary: "Responde con la información de la web, hace las preguntas de un primer contacto y pasa el cliente a WhatsApp con un resumen.",
    problem: "Mucha gente llega con dudas antes de escribir y no siempre sabe explicar qué necesita. Quien escribe por WhatsApp sin contexto alarga la primera conversación.",
    solution: "Un asistente con IA en la propia web. Responde solo con la información del sitio (servicios, casos, preguntas frecuentes y blog), hace las preguntas que haría Darwin en un primer contacto y, cuando entiende el proyecto, prepara un mensaje de WhatsApp con el resumen para que el visitante lo envíe con un toque.",
    result: "Responde en uno o dos segundos, en español o en inglés, sin dar precios ni inventar datos. Los contactos que llegan desde el asistente se miden aparte en Analytics. Puedes probarlo en esta misma página.",
    details: "Endpoint en Vercel que consulta Gemini y devuelve la respuesta en streaming. Las instrucciones se arman con los mismos datos que muestra la web, así que el asistente se actualiza solo cuando cambia el contenido. Reglas para no dar precios ni fechas y para decir que es una IA. Protección contra abuso: solo acepta peticiones del propio dominio, límite de mensajes por visitante y por conversación. Eventos de Analytics para aperturas, mensajes y pasos a WhatsApp.",
    tags: ["IA", "Gemini", "Astro", "Vercel", "WhatsApp"],
    link: "",
    github: "",
    serviceHref: "/servicios/asistentes-ia/",
    serviceLabel: "Ver asistentes con IA para negocios",
    tryAssistant: true
  },
  {
    slug: "estrellitas",
    title: "Estrellitas — juego para niños pequeños",
    summary: "App propia publicada en Google Play para teléfono y Fire TV: figuras que hablan, tres niveles según la edad y sin anuncios ni internet.",
    problem: "Hacía falta un juego para niños de 1 a 3 años que funcionara igual en el teléfono y en la tele, sin anuncios, sin cuenta y sin conexión, y que los padres pudieran adaptar con fotos y voces de la familia.",
    solution: "Una app con tres niveles según la edad (toca y mira, primeras palabras, pregunta y aprende), figuras que dicen su nombre en español, inglés o portugués, fotos y voces que graba un adulto, modo automático y temporizador para la hora de dormir. Se maneja con el dedo en el teléfono y con el mando en el Fire TV.",
    result: "Publicada en Google Play para teléfono y Fire TV. Funciona sin internet y sin recopilar datos: las fotos, las palabras y las voces se quedan en el aparato.",
    details: "Juego educativo para niños pequeños. Ajustes protegidos con pulsación larga y un número escrito en palabras para que el niño no entre solo. Grupos de figuras (números, animales, casa, comida, vehículos, cuerpo y ropa, mar), juego de preguntas con celebración al acertar, pantalla fijada en el teléfono y política de privacidad publicada en esta web.",
    tags: ["Android", "Fire TV", "Google Play", "Sin conexión"],
    link: "https://play.google.com/store/apps/details?id=com.estrellitas.firetv",
    github: "",
    serviceHref: "/servicios/aplicaciones-moviles/",
    serviceLabel: "Ver aplicaciones móviles"
  },
  {
    slug: "gravity-painter",
    title: "The Gravity Painter — juego de pintar inclinando el teléfono",
    summary: "Juego propio publicado en Google Play: inclinas el teléfono para mover una gota de pintura y, al perder, tu dibujo se vuelve una foto.",
    problem: "Un juego casual suele terminar en una pantalla de «perdiste». La idea era que cada partida dejara algo: un dibujo para guardar o compartir, y que se pudiera jugar sin explicaciones, solo inclinando el teléfono.",
    solution: "La gota se mueve con el sensor de inclinación y deja un trazo por donde pasa. Cada puerta sube la racha y la dificultad: más esponjas, algunas en movimiento, y una salida más pequeña. Con la racha se desbloquean pinceles (purpurina, arcoíris y doble). Hay un reto del día igual para todos y, al perder, el dibujo se convierte en una foto con título.",
    result: "Publicado en Google Play. Las obras se guardan en el teléfono, en «Mis obras», sin cuentas ni servidor propio. Los anuncios solo aparecen al perder o al volver a jugar, nunca fijos durante la partida.",
    details: "La primera partida es de práctica: sin esponjas y con la salida grande, para aprender el movimiento. Pausa con un toque. Se guardan como máximo las últimas 40 obras. El sensor de inclinación solo mueve la gota y no se transmite. Anuncios de Google AdMob. Política de privacidad publicada en esta web.",
    tags: ["Android", "Google Play", "Sensor de inclinación", "AdMob"],
    link: "https://play.google.com/store/apps/details?id=com.gamegota.gravitypainter",
    github: "",
    serviceHref: "/servicios/aplicaciones-moviles/",
    serviceLabel: "Ver aplicaciones móviles"
  }
];

export const caseStudyByTitle = new Map(caseStudies.map((item) => [item.title, item]));
