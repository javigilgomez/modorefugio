/**
 * Huecos para fotos REALES (hechas con el movil) de kits basicos en las paginas de Imprescindibles.
 * Mientras una lista este vacia, la pagina no muestra nada.
 * Para activarlo: copia las fotos en public/fotos-reales/ y anade entradas, por ejemplo:
 *   'almacenar-agua': [{ src: '/fotos-reales/agua-garrafas.jpg', alt: 'Garrafas de agua de 8 L en un armario', pie: 'Nuestra reserva de agua' }],
 * La clave '*' se usa en todas las paginas que no tengan entrada propia. Maximo 5 fotos por pagina.
 */
export interface FotoReal { src: string; alt: string; pie?: string; w?: number; h?: number }
export const FOTOS_REALES: Record<string, FotoReal[]> = {
  // '*': [], // agua, botiquin, linterna, radio...
};
