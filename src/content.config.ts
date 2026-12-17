import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const fuente = z.object({ nombre: z.string(), url: z.string().url() });
const paso = z.union([
  z.string(),
  z.object({ t: z.string(), d: z.string().optional(), critico: z.boolean().optional() }),
]);

const playbooks = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/playbooks' }),
  schema: z.object({
    title: z.string(), // H1 / SEO title
    nombre: z.string(), // nombre corto (H1 / tarjetas / nav): "Apagón"
    subtitle: z.string(), // gancho de 4–6 palabras bajo el H1
    description: z.string(),
    icon: z.string(),
    photo: z.string(),
    grupo: z.enum(['suministros', 'naturaleza', 'sociedad']),
    orden: z.number(),
    resumen: z.string(), // 1 frase: qué hacer en lo esencial
    escena: z.object({ lugar: z.string(), hora: z.string(), texto: z.string(), gancho: z.string() }).optional(), // entradilla narrativa (thriller)
    senales: z.array(z.string()), // cómo saber que está pasando / cuándo activar
    primero: z.array(z.string()).min(3).max(5), // "Lo primero" (3-5 acciones clave en grande)
    fases: z.array(z.object({ titulo: z.string(), cuando: z.string(), pasos: z.array(paso) })),
    noHagas: z.array(z.string()),
    despues: z.array(z.string()).optional(),
    prepara: z.object({ basico: z.array(z.string()), avanzado: z.array(z.string()) }),
    categorias: z.array(z.string()),
    comparativas: z.array(z.string()).default([]),
    latam: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    fuentes: z.array(fuente),
    actualizado: z.coerce.date(),
  }),
});

const preparate = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/preparate' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    categoria: z.string(),
    nivel: z.enum(['basico', 'avanzado', 'prepper']),
    resumen: z.string(),
    checklist: z.array(z.object({ item: z.string(), cantidad: z.string().optional(), nota: z.string().optional() })),
    productos: z.array(z.string()).default([]),
    comparativas: z.array(z.string()).default([]),
    playbooks: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    actualizado: z.coerce.date(),
  }),
});

const equipo = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/equipo' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    photo: z.string(),
    nivel: z.enum(['basico', 'avanzado', 'ambos']),
    categoria: z.string(),
    intro: z.string(),
    seoTitle: z.string().optional(), // <title> SEO si difiere del H1 (el H1 sigue siendo el nombre del producto)
    productos: z.array(z.string()),
    rapida: z.array(z.object({ perfil: z.string(), prod: z.string(), motivo: z.string() })).default([]), // "Nuestra recomendación rápida" (solo productos con ASIN verificado)
    tabla: z.array(z.object({ prod: z.string(), datos: z.string(), mejorPara: z.string() })).default([]), // tabla "De un vistazo" con datos clave verificados y "Mejor para..."
    criterios: z.array(z.object({ nombre: z.string(), detalle: z.string() })),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    actualizado: z.coerce.date(),
  }),
});

// Guías a fondo dentro de una categoría de Prepárate: /preparate/<categoria>/<slug>/
const guias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(), // <title> SEO
    h1: z.string(),
    description: z.string(),
    categoria: z.string(),
    photo: z.string().optional(),
    nivel: z.enum(['basico', 'avanzado', 'prepper']).optional(), // si se indica, la guía muestra la insignia de nivel junto al título
    nivelNota: z.string().optional(), // frase bajo la entradilla que explica el nivel (HTML permitido)
    resumen: z.string(), // entradilla bajo el H1
    clave: z.array(z.string()).min(3).max(6), // "Lo esencial" (3-6 puntos)
    kit: z.array(z.object({ rol: z.string(), prod: z.string(), motivo: z.string() })).default([]), // caja "Kit mínimo recomendado" arriba
    kitExtra: z.array(z.string()).default([]),
    productos: z.array(z.string()).default([]),
    playbooks: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    publicado: z.coerce.date(),
    actualizado: z.coerce.date(),
  }),
});

// Contenido ampliado de las paginas "Preparate por riesgo": /preparate/riesgo/<slug>/ (el id coincide con el del playbook)
const riesgos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/riesgos' }),
  schema: z.object({
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    actualizado: z.coerce.date(),
  }),
});

export const collections = { playbooks, preparate, equipo, guias, riesgos };
