import type { ImageMetadata } from 'astro';
import credits from './photo-credits.json';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
const map: Record<string, ImageMetadata> = {};
for (const [p, mod] of Object.entries(files)) {
  const key = p.split('/').pop()!.replace(/\.(jpe?g|png|webp)$/, '');
  map[key] = mod.default;
}
/** Clave interna (la que usan contenidos y créditos) -> nombre de archivo descriptivo en español (SEO de imágenes). */
export const PHOTO_FILES: Record<string, string> = {
  "hero": "excursionista-mochila-atardecer",
  "apagon": "apagon-linterna-noche",
  "dana": "coche-danado-inundacion-dana",
  "terremoto": "terremoto-edificio-danado",
  "incendio": "incendio-forestal-bosque",
  "calor": "ola-de-calor-sol-ciudad",
  "frio": "ola-de-frio-calle-nevada",
  "internet": "movil-caida-internet",
  "ciber": "portatil-ciberataque",
  "agua": "botellas-agua-emergencia",
  "agua2": "grifo-corte-de-agua",
  "alimentos": "latas-conserva-despensa",
  "energia": "placas-solares-tejado",
  "energia2": "mochila-farol-camping",
  "radio": "radio-emergencia-mesa",
  "salud": "botiquin-material-sanitario",
  "refugio": "manta-taza-casa-frio",
  "higiene": "lavarse-manos-jabon",
  "documentos": "pasaporte-documentos-importantes",
  "dinero": "billetes-euro-efectivo",
  "seguridad": "extintor-casa",
  "mochila": "mochila-emergencia-bosque",
  "mascotas": "perro-mascota-emergencia",
  "familia": "familia-cocina-plan-emergencia",
  "pandemia": "mascarilla-pandemia",
  "abastecimiento": "supermercado-estanterias-vacias",
  "disturbios": "multitud-calle-disturbios",
  "evacuacion": "atasco-evacuacion-coches",
  "nuclear": "central-nuclear-torres-refrigeracion",
  "ia": "pantalla-codigo-inteligencia-artificial",
  "solar": "aurora-tormenta-solar",
  "quimico": "planta-quimica-chimeneas",
  "home": "familia-apagon-piso-kit-emergencia",
  "prod-estacion": "producto-estacion-energia-portatil",
  "prod-radio": "producto-radio-manivela",
  "prod-linterna": "producto-linterna-frontal",
  "prod-bidon": "producto-bidon-agua-grifo",
  "prod-agua": "producto-agua-envasada-emergencia",
  "prod-filtro": "producto-filtro-agua-portatil",
  "prod-powerbank": "producto-bateria-externa-powerbank",
  "prod-comida": "producto-racion-comida-emergencia",
  "prod-co": "producto-detector-monoxido",
  "prod-generico": "producto-caja-generica",
  "prod-feuerstahl": "producto-pedernal-supervivencia",
  "prod-navaja": "producto-navaja-multiusos",
  "prod-multitool": "producto-multiherramienta",
  "prod-kalender": "producto-calendario-adviento",
  "prod-walkie": "producto-walkie-talkie",
  "prod-cocina-gas": "producto-cocina-gas-portatil",
  "prod-hornillo-gas": "producto-hornillo-gas-camping",
  "prod-cartucho-gas": "producto-cartucho-gas",
  "prod-hornillo-solido": "producto-hornillo-combustible-solido"
};
for (const [k, f] of Object.entries(PHOTO_FILES)) if (map[f] && !map[k]) map[k] = map[f];
export interface Credit { autor: string; autorUrl?: string; fuente: string; url: string; licencia: string; licenciaUrl?: string; alt: string }
const CR = credits as Record<string, Credit>;
export function photo(key: string): { src: ImageMetadata; alt: string; credit?: Credit } {
  const src = map[key] ?? map['hero'] ?? Object.values(map)[0];
  if (!src) throw new Error('No hay fotos en src/assets/photos');
  const credit = CR[key] ?? CR['hero'];
  return { src, alt: credit?.alt ?? '', credit };
}
export const allCredits = () => Object.entries(CR).filter(([k]) => map[k]);
