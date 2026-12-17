/**
 * Configuración central de Modo Refugio.
 * Todo lo que el dueño tiene que cambiar al crear cuentas está aquí.
 */
export const SITE = {
  name: 'Modo Refugio',
  url: 'https://modorefugio.com',
  tagline: 'Prepárate sin miedo. Actúa con un plan.',
  description:
    'La guía en español para prepararte ante apagones, DANAs, olas de calor, ciberataques y cualquier emergencia. Listas básicas, nivel avanzado y playbooks descargables para el momento en que pasa.',
  locale: 'es_ES',
  lang: 'es',
  social: {
    x: 'https://x.com/modorefugio',
    instagram: 'https://www.instagram.com/modorefugio',
    youtube: 'https://www.youtube.com/@modorefugio',
    pinterest: 'https://www.pinterest.es/modorefugio',
    tiktok: 'https://www.tiktok.com/@modorefugio',
  },
  /** Fecha de la última revisión editorial general */
  revisado: '2026-11-22',
};

/** Amazon Afiliados. Cambia el tag cuando Amazon apruebe la cuenta. */
export const AFFILIATE = {
  enabled: true,
  amazonTag: 'modorefugio-21',
  amazonDomain: 'www.amazon.es',
  rel: 'sponsored nofollow noopener',
  /** Texto obligatorio del Acuerdo Operativo de Amazon Afiliados (versión ES). */
  amazonDisclosure:
    'En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.',
};

/** Google AdSense: desactivado hasta que la cuenta esté aprobada. */
export const ADS = {
  enabled: false,
  client: 'ca-pub-0000000000000000',
  slots: { inArticle: '0000000000', sidebar: '0000000000', footer: '0000000000' },
};

/** Google Analytics 4. El script gtag se carga en todas las páginas con Consent Mode (por defecto denegado). Las cookies solo se usan si el visitante acepta la medición. */
export const ANALYTICS = {
  enabled: true,
  measurementId: 'G-PB2ZFNC5SW',
};

/** Newsletter: proveedor pendiente (MailerLite o Brevo). */
export const NEWSLETTER = {
  enabled: false, // cuando haya proveedor, poner true y rellenar action
  provider: 'PENDIENTE',
  action: '#',
  leadMagnet: '/pdf/kit-basico-apagon.pdf',
};

/** Datos del titular (LSSI). */
export const OWNER = {
  // TODO: rellenar nombre, NIF, domicilio y (si aplica) datos registrales antes de publicar.
  nombre: '',
  nif: '',
  direccion: '',
  email: 'hola@modorefugio.com',
  registro: '',
};

export function amazonSearchUrl(query: string) {
  const u = new URL(`https://${AFFILIATE.amazonDomain}/s`);
  u.searchParams.set('k', query);
  u.searchParams.set('tag', AFFILIATE.amazonTag);
  return u.toString();
}
export function amazonAsinUrl(asin: string) {
  return `https://${AFFILIATE.amazonDomain}/dp/${asin}?tag=${AFFILIATE.amazonTag}`;
}

/** Campaña Navidad y Reyes 2026-27. Se oculta sola en el navegador tras `hastaMs` (fin del 6 de enero en Madrid, UTC+1),
 *  sin necesidad de reconstruir la web. Para retirarla antes, pon `activa: false`. */
export const PROMO = {
  activa: true,
  clave: 'mr-promo-reyes-2026',
  hastaMs: Date.parse('2027-01-07T00:00:00+01:00'),
  guia: '/imprescindibles/regalos-supervivencia-prepper-navidad-reyes/',
  asin: 'B0HJ26287J', // verificado en amazon.es 17-dic (calendario de aventura 24 días, Esvyit); B0HF8JS5XR ya no disponible
  query: 'calendario de adviento herramientas supervivencia',
};
