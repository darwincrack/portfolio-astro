export interface ProductVariation {
  sku: string;
  label: string;
  priceUsd: number;
  imageUrl?: string;
}

export interface TechnicalSheet {
  summary: string;
  advantages: string[];
  applicationSteps: string[];
  storageAndSafety: string;
}

export interface DemoProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  unit: string;
  priceUsd: number;
  badge?: string;
  imageUrl: string;
  productUrl: string;
  description: string;
  specs: { label: string; value: string }[];
  technicalSheet?: TechnicalSheet;
  variations?: ProductVariation[];
}

export interface BrandLogo {
  name: string;
  logoUrl?: string;
}

export interface PromoItem {
  sku: string;
  name: string;
  priceUsd: number;
  qty: number;
}

export interface DemoPromo {
  id: string;
  kicker: string;
  title: string;
  priceLabel: string;
  validUntil: string;
  format: 'imagen' | 'video';
  theme: 'yellow' | 'dark' | 'green' | 'white';
  imageUrls: string[];
  items: PromoItem[];
}

export interface CalcProduct {
  id: string;
  name: string;
  brand: string;
  sku: string;
  unitLabel: string;
  coverageSqmPerUnit: number;
  priceUsd: number;
  imageUrl: string;
  note: string;
}

export interface DemoReel {
  id: string;
  title: string;
  views: string;
  imageUrl: string;
  href: string;
}

export const BCV_RATE = 928.54;
export const BCV_DATE = '30/11/2026';

export const COMPANY = {
  name: 'Estruktura 1242',
  legal: 'Construcciones y Suministros Estruktura C.A.',
  tagline: 'Materiales para la construcción de alta resistencia con asesoría técnica en Caracas.',
  address: 'C.C. Paseo El Hatillo, Torre de Oficinas, Piso 8, Of. 8-12, El Hatillo, Caracas',
  whatsappMain: '584125525038',
  whatsappDisplay: '0412-5525038',
  whatsappAlt: '0414-2171339',
  phones: '0212-9619671 / 0212-9619480',
  email: 'estructura1242@gmail.com',
  instagram: '@estruktura1242',
  instagramUrl: 'https://www.instagram.com/estruktura1242/reels/',
  followers: '+94.200',
  catalogCount: '+1.400',
  logoUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/logoweb-e1643985954535-1.png',
  logoWhiteUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/logowebheaderwhite-1.png',
};

export const BRAND_LOGOS: BrandLogo[] = [
  { name: 'Sika' },
  { name: 'Mapei' },
  { name: 'Bituplast' },
  { name: 'Manpica' },
  {
    name: '3M',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/3m-300x150-1-1-qdfpnpghflju5b1af9k36m9onkyr9i2jzvjy6t0zj0.jpg',
  },
  {
    name: 'Bosch',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/bosh-300x150-1-1-qdfpnqebmfl4gwzx9rypr4158yu4h76ac07fo2zlcs.jpg',
  },
  {
    name: 'DeWalt',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/dewalt-300x150-1-1-qdfpnqebmfl4gwzx9rypr4158yu4h76ac07fo2zlcs.jpg',
  },
  {
    name: 'Pintuco',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/pintuco-300x150-1-1-qdfpnqebmfl4gwzx9rypr4158yu4h76ac07fo2zlcs.jpg',
  },
  {
    name: 'Pinturas Montana',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/pinturas_montana-300x150-1-1-qdfpnqebmfl4gwzx9rypr4158yu4h76ac07fo2zlcs.jpg',
  },
  {
    name: 'CISA',
    logoUrl: 'https://estruktura1242.net/wp-content/uploads/elementor/thumbs/cisa-300x150-1-1-qdfpnqebmfl4gwzx9rypr4158yu4h76ac07fo2zlcs.jpg',
  },
];

export const BRANDS = ['Sika', 'Mapei', 'Bituplast', 'Manpica', 'Pintuco', 'DeWalt', 'Bosch', '3M'];

export const CATEGORIES = [
  {
    id: 'all',
    name: 'Todos',
    count: 1436,
    desc: 'Catálogo completo',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
  },
  {
    id: 'Impermeabilización',
    name: 'Impermeabilización',
    count: 382,
    desc: 'SikaFill, Acril Techo, Sika-1 y Bituplast',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
  },
  {
    id: 'Pinturas',
    name: 'Pinturas',
    count: 318,
    desc: 'Barnices, caucho, esmaltes y acabados',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Barniz-Brillante-Manpica-300x300.png',
  },
  {
    id: 'Termofusión',
    name: 'Plomería y Termofusión',
    count: 286,
    desc: 'Conexiones, sobrepasos y tuberías PPR',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TEE-CON-ROSCA-HEMBRA-TERMOFUSION-300x300.png',
  },
  {
    id: 'Tanques',
    name: 'Tanques Plásticos',
    count: 64,
    desc: 'Tanques cónicos y cilíndricos',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-CONICO-1200-LT-MARCA-Q´TANQUE-COLOR-AZUL-300x300.png',
  },
  {
    id: 'Ferretería',
    name: 'Ferretería y Herramientas',
    count: 245,
    desc: 'Herramientas de obra y accesorios',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Cortapernos-Surtek-300x300.png',
  },
];

export const SLIDER_CATEGORIES = [
  {
    filterId: 'Impermeabilización',
    name: 'Impermeabilización',
    count: 214,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
  },
  {
    filterId: 'Impermeabilización',
    name: 'Productos Sika',
    count: 168,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-ACRIL-TECHO-3-300x300.png',
  },
  {
    filterId: 'Pinturas',
    name: 'Pinturas y Barnices',
    count: 318,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Barniz-Brillante-Manpica-300x300.png',
  },
  {
    filterId: 'Termofusión',
    name: 'Plomería y Termofusión',
    count: 286,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TEE-CON-ROSCA-HEMBRA-TERMOFUSION-300x300.png',
  },
  {
    filterId: 'Tanques',
    name: 'Tanques Plásticos',
    count: 64,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-CONICO-1200-LT-MARCA-Q´TANQUE-COLOR-AZUL-300x300.png',
  },
  {
    filterId: 'Ferretería',
    name: 'Herramientas de Obra',
    count: 142,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Cortapernos-Surtek-300x300.png',
  },
  {
    filterId: 'Impermeabilización',
    name: 'Asfaltos y Mantos',
    count: 96,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-Cunete-300x300.png',
  },
  {
    filterId: 'Impermeabilización',
    name: 'Aditivos y Morteros',
    count: 124,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-1-M-300x300.png',
  },
  {
    filterId: 'Ferretería',
    name: 'Albañilería',
    count: 103,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Cepillo-plastico-de-albanil-300x300.png',
  },
  {
    filterId: 'Termofusión',
    name: 'Conexiones PP-R',
    count: 118,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SOBREPASO-LARGO-300x300.png',
  },
];

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 'sikafill-5',
    sku: 'SIK-F5-4GL',
    name: 'Pintura Impermeabilizante SikaFill 5 Blanco (4 GL)',
    brand: 'Sika',
    category: 'Impermeabilización',
    unit: 'Cuñete 4 GL',
    priceUsd: 220.29,
    badge: 'Más cotizado',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/pintura-impermeabilizante-sikafill-5-blanco/',
    description:
      'Recubrimiento elástico impermeable con fibras incorporadas para techos, terrazas y platabandas. Alta resistencia a la intemperie, rayos UV y puenteo de microfisuras.',
    specs: [
      { label: 'Marca', value: 'Sika' },
      { label: 'Presentación', value: 'Cuñete de 4 Galones (20 kg aprox.)' },
      { label: 'Color', value: 'Blanco (reflectivo solar)' },
      { label: 'Rendimiento aprox.', value: '16 m² por cuñete (sistema completo)' },
      { label: 'Aplicación', value: 'Brocha, rodillo o equipo airless' },
    ],
  },
  {
    id: 'sika-acril-techo-3',
    sku: 'SIK-AT3-4GL',
    name: 'Pintura Impermeabilizante Sika Acril Techo Hogar 3 Blanco (4 GL)',
    brand: 'Sika',
    category: 'Impermeabilización',
    unit: 'Cuñete 4 GL',
    priceUsd: 125.0,
    badge: 'Destacado',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-ACRIL-TECHO-3-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/pintura-impermeabilizante-acril-techo-hogar-3-blanco/',
    description:
      'Impermeabilizante acrílico elastomérico base agua para cubiertas y techos residenciales. Forma una membrana continua flexible sin juntas.',
    specs: [
      { label: 'Marca', value: 'Sika' },
      { label: 'Presentación', value: 'Cuñete 4 Galones' },
      { label: 'Color', value: 'Blanco' },
      { label: 'Rendimiento aprox.', value: '20 m² por cuñete a 2 manos' },
      { label: 'Uso recomendado', value: 'Techos y platabandas de concreto' },
    ],
  },
  {
    id: 'asfalto-liquido-bituplast',
    sku: 'BIT-ASP-4GL',
    name: 'Asfalto Líquido Bituplast',
    brand: 'Bituplast',
    category: 'Impermeabilización',
    unit: 'Cuñete 4 GL / Galón',
    priceUsd: 45.74,
    badge: 'Variaciones',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-Cunete-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/asfalto-liquido-4-gl-bituplast/',
    description:
      'Asfalto líquido de secado rápido para imprimación de superficies, sellado de juntas, solapes de mantos asfálticos y reparación de filtraciones en cubiertas.',
    specs: [
      { label: 'Marca', value: 'Bituplast' },
      { label: 'Presentaciones', value: 'Cuñete 4 GL y Galón 1 GL' },
      { label: 'Rendimiento aprox.', value: '24 m² por cuñete de 4 GL' },
      { label: 'Base', value: 'Asfáltica de secado rápido' },
    ],
    variations: [
      {
        sku: 'BIT-ASP-4GL',
        label: 'Cuñete 4 GL',
        priceUsd: 45.74,
        imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-Cunete-300x300.png',
      },
      {
        sku: 'BIT-ASP-1GL',
        label: 'Galón 1 GL',
        priceUsd: 16.35,
        imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-galon-300x300.png',
      },
    ],
  },
  {
    id: 'sika-1-cunete',
    sku: 'SIK-1-CUN',
    name: 'Sika®-1 Aditivo Impermeabilizante (Cuñete)',
    brand: 'Sika',
    category: 'Impermeabilización',
    unit: 'Cuñete',
    priceUsd: 110.97,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-1-M-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/sika-1-paila/',
    description:
      'Aditivo líquido impermeabilizante de fraguado normal para morteros y frisos en tanques, sótanos, piscinas, muros de contención y fachadas.',
    specs: [
      { label: 'Marca', value: 'Sika' },
      { label: 'Presentación', value: 'Cuñete' },
      { label: 'Dilución típica', value: '1 parte Sika-1 por 10 partes de agua' },
      { label: 'Uso', value: 'Morteros impermeables en obra gris' },
    ],
  },
  {
    id: 'barniz-manpica-gl',
    sku: 'MAN-BAR-1GL',
    name: 'Barniz Brillante Manpica (1 Galón)',
    brand: 'Manpica',
    category: 'Pinturas',
    unit: 'Galón',
    priceUsd: 31.0,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Barniz-Brillante-Manpica-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/barniz-manpica-gl/',
    description:
      'Barniz transparente brillante de alta durabilidad para protección y embellecimiento de superficies de madera en interiores y exteriores techados.',
    specs: [
      { label: 'Marca', value: 'Manpica' },
      { label: 'Presentación', value: '1 Galón' },
      { label: 'Acabado', value: 'Brillante transparente' },
      { label: 'Rendimiento aprox.', value: '35 m² por galón por mano' },
    ],
  },
  {
    id: 'tee-rosca-hembra-termofusion',
    sku: 'TER-TRH-2012',
    name: 'Tee con Rosca Hembra Termofusión',
    brand: 'Termofusión',
    category: 'Termofusión',
    unit: 'Unidad',
    priceUsd: 2.2,
    badge: 'Variaciones',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TEE-CON-ROSCA-HEMBRA-TERMOFUSION-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/tee-con-rosca-hembra-20x1-2/',
    description:
      'Conexión Tee en polipropileno copolímero random (PP-R) con inserto metálico rosca hembra para instalaciones de agua fría y caliente por termofusión.',
    specs: [
      { label: 'Material', value: 'PP-R con inserto metálico' },
      { label: 'Medidas disponibles', value: '20×1/2" y 25×3/4"' },
      { label: 'Presión nominal', value: 'PN20 — Agua fría y caliente' },
      { label: 'Unión', value: 'Termofusión molecular sin fugas' },
    ],
    variations: [
      { sku: 'TER-TRH-2012', label: '20×1/2"', priceUsd: 2.2 },
      { sku: 'TER-TRH-2534', label: '25×3/4"', priceUsd: 3.15 },
    ],
  },
  {
    id: 'tanque-conico-1200',
    sku: 'QTQ-CON-1200',
    name: "Tanque de Agua Marca Q'Tanque Color Azul",
    brand: "Q'Tanque",
    category: 'Tanques',
    unit: 'Unidad',
    priceUsd: 207.0,
    badge: 'Variaciones',
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-CONICO-1200-LT-MARCA-Q´TANQUE-COLOR-AZUL-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/tanque-conico-1200-lt-marca-qtanque-color-azul/',
    description:
      'Tanque de polietileno de alta densidad con protección UV para almacenamiento seguro de agua potable en viviendas, edificios y comercios.',
    specs: [
      { label: 'Marca', value: "Q'Tanque" },
      { label: 'Modelos', value: 'Cónico 1200 L y Cilíndrico 1000 L' },
      { label: 'Color', value: 'Azul con protección UV' },
      { label: 'Uso', value: 'Almacenamiento de agua potable' },
    ],
    variations: [
      {
        sku: 'QTQ-CON-1200',
        label: 'Cónico 1200 L',
        priceUsd: 207.0,
        imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-CONICO-1200-LT-MARCA-Q´TANQUE-COLOR-AZUL-300x300.png',
      },
      {
        sku: 'TNQ-CIL-1000',
        label: 'Cilíndrico 1000 L',
        priceUsd: 156.0,
        imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-DE-AGUA-CILINDRICO-1000-LTS-AZUL-300x300.png',
      },
    ],
  },
  {
    id: 'cortapernos-surtek-18',
    sku: 'SUR-CP-18',
    name: 'Cortapernos de 18″ Marca Surtek',
    brand: 'Surtek',
    category: 'Ferretería',
    unit: 'Unidad',
    priceUsd: 46.96,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Cortapernos-Surtek-300x300.png',
    productUrl: 'https://estruktura1242.net/producto/cortapernos-de-18-marca-surtek/',
    description:
      'Cizalla cortapernos profesional de 18 pulgadas con mordazas de acero cromo-molibdeno y mangos ergonómicos de alta palanca para corte de cabillas, cadenas y pernos.',
    specs: [
      { label: 'Marca', value: 'Surtek' },
      { label: 'Longitud', value: '18 pulgadas' },
      { label: 'Mordazas', value: 'Acero templado de alta resistencia' },
      { label: 'Uso', value: 'Obra civil, herrería y ferretería industrial' },
    ],
  },
];

export const CALC_PRODUCTS: CalcProduct[] = [
  {
    id: 'calc-sikafill-5',
    name: 'SikaFill 5 Blanco (Cuñete 4 GL)',
    brand: 'Sika',
    sku: 'SIK-F5-4GL',
    unitLabel: 'cuñetes',
    coverageSqmPerUnit: 16,
    priceUsd: 220.29,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
    note: 'Rendimiento estimado: 16 m² por cuñete de 4 GL en sistema completo a 2 manos.',
  },
  {
    id: 'calc-acril-techo',
    name: 'Sika Acril Techo Hogar 3 Blanco (4 GL)',
    brand: 'Sika',
    sku: 'SIK-AT3-4GL',
    unitLabel: 'cuñetes',
    coverageSqmPerUnit: 20,
    priceUsd: 125.0,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-ACRIL-TECHO-3-300x300.png',
    note: 'Rendimiento estimado: 20 m² por cuñete de 4 GL sobre platabanda imprimada.',
  },
  {
    id: 'calc-asfalto',
    name: 'Asfalto Líquido Bituplast (Cuñete 4 GL)',
    brand: 'Bituplast',
    sku: 'BIT-ASP-4GL',
    unitLabel: 'cuñetes',
    coverageSqmPerUnit: 24,
    priceUsd: 45.74,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-Cunete-300x300.png',
    note: 'Rendimiento estimado: 24 m² por cuñete de 4 GL como capa de imprimación.',
  },
  {
    id: 'calc-barniz',
    name: 'Barniz Brillante Manpica (Galón)',
    brand: 'Manpica',
    sku: 'MAN-BAR-1GL',
    unitLabel: 'galones',
    coverageSqmPerUnit: 35,
    priceUsd: 31.0,
    imageUrl: 'https://estruktura1242.net/wp-content/uploads/2022/11/Barniz-Brillante-Manpica-300x300.png',
    note: 'Rendimiento estimado: 35 m² por galón por mano sobre madera sellada.',
  },
];

export const DEMO_REELS: DemoReel[] = [
  {
    id: 'reel-1',
    title: 'Aniversario Cámara Venezolana de la Construcción',
    views: '828',
    imageUrl: '/propuestas/estruktura/reel-1.jpg',
    href: 'https://www.instagram.com/estruktura1242/reels/',
  },
  {
    id: 'reel-2',
    title: 'Despacho y suministro de cableado eléctrico',
    views: '1.078',
    imageUrl: '/propuestas/estruktura/reel-2.jpg',
    href: 'https://www.instagram.com/estruktura1242/reels/',
  },
  {
    id: 'reel-3',
    title: 'Asesoría y ejecución de asfaltado en obra',
    views: '1.277',
    imageUrl: '/propuestas/estruktura/reel-3.jpg',
    href: 'https://www.instagram.com/estruktura1242/reels/',
  },
  {
    id: 'reel-4',
    title: 'Sika Acril Techo Hogar 3 disponible en tienda',
    views: '3.190',
    imageUrl: '/propuestas/estruktura/reel-4.jpg',
    href: 'https://www.instagram.com/estruktura1242/reels/',
  },
];

export const PROMOS: DemoPromo[] = [
  {
    id: 'promo-techo-seco',
    kicker: 'Combo techo seco',
    title: 'SikaFill 5 + Asfalto Líquido Bituplast',
    priceLabel: '$266,03',
    validUntil: '07/12/2026',
    format: 'imagen',
    theme: 'yellow',
    imageUrls: [
      'https://estruktura1242.net/wp-content/uploads/2022/11/SIKAFILL-20KG-300x300.png',
      'https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-Cunete-300x300.png',
    ],
    items: [
      { sku: 'SIK-F5-4GL', name: 'Pintura Impermeabilizante SikaFill 5 Blanco (4 GL)', priceUsd: 220.29, qty: 1 },
      { sku: 'BIT-ASP-4GL', name: 'Asfalto Líquido Bituplast (Cuñete 4 GL)', priceUsd: 45.74, qty: 1 },
    ],
  },
  {
    id: 'promo-acril-video',
    kicker: 'Llegó a tienda',
    title: 'Sika Acril Techo Hogar 3 Blanco',
    priceLabel: '$125,00',
    validUntil: '10/12/2026',
    format: 'video',
    theme: 'dark',
    imageUrls: ['https://estruktura1242.net/wp-content/uploads/2022/11/SIKA-ACRIL-TECHO-3-300x300.png'],
    items: [
      { sku: 'SIK-AT3-4GL', name: 'Pintura Impermeabilizante Sika Acril Techo Hogar 3 Blanco (4 GL)', priceUsd: 125, qty: 1 },
    ],
  },
  {
    id: 'promo-asfalto-galon',
    kicker: 'Oferta de la semana',
    title: 'Asfalto Líquido Bituplast en galón',
    priceLabel: 'Desde $16,35',
    validUntil: '07/12/2026',
    format: 'imagen',
    theme: 'green',
    imageUrls: ['https://estruktura1242.net/wp-content/uploads/2022/11/Asfalto-liquido-bituplast-galon-300x300.png'],
    items: [{ sku: 'BIT-ASP-1GL', name: 'Asfalto Líquido Bituplast (Galón 1 GL)', priceUsd: 16.35, qty: 1 }],
  },
  {
    id: 'promo-tanques-volumen',
    kicker: 'Constructoras y condominios',
    title: "Tanques Q'Tanque con precio por volumen",
    priceLabel: 'Desde $156,00',
    validUntil: '14/12/2026',
    format: 'imagen',
    theme: 'white',
    imageUrls: [
      'https://estruktura1242.net/wp-content/uploads/2022/11/TANQUE-DE-AGUA-CILINDRICO-1000-LTS-AZUL-300x300.png',
    ],
    items: [{ sku: 'TNQ-CIL-1000', name: "Tanque de Agua Q'Tanque (Cilíndrico 1000 L)", priceUsd: 156, qty: 1 }],
  },
];

export function promoTotal(promo: DemoPromo): number {
  return promo.items.reduce((acc, it) => acc + it.priceUsd * it.qty, 0);
}

const MONEY = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

export function formatBs(usd: number): string {
  return (usd * BCV_RATE).toLocaleString('es-VE', MONEY);
}

export function formatUsd(usd: number): string {
  return usd.toLocaleString('es-VE', MONEY);
}

export function formatRate(): string {
  return BCV_RATE.toLocaleString('es-VE', MONEY);
}
