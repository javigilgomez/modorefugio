/**
 * Calculadora de reserva de emergencia: modelo de datos y render
 * (se ejecuta en el build y en el navegador).
 * Cantidades: kit de 72 h de Protección Civil / Comisión Europea,
 * escaladas al hogar, a los días y al nivel (72 h, 14 días, Prepper).
 * Amazon: enlaces de búsqueda (/s?k=…) o ASIN ya verificados en esta web. Nunca se inventan ASIN.
 */
import { amazonSearchUrl, amazonAsinUrl, AFFILIATE } from '../data/site';

export type Level = 1 | 2 | 3;
export const LEVELS: { id: Level; name: string; short: string; days: number; desc: string }[] = [
  { id: 1, name: '72 horas', short: 'Básico', days: 3, desc: 'El mínimo que recomiendan Protección Civil y la UE: agua, comida, luz, radio y botiquín para 3 días.' },
  { id: 2, name: 'Avanzado', short: '14 días', days: 14, desc: 'Dos semanas de autonomía: mochila de evacuación, cocinar sin luz, potabilizar agua y una reserva de energía.' },
  { id: 3, name: 'Prepper', short: '28 días o más', days: 28, desc: 'Para cortes largos: redundancia, estación de energía con placa solar, radio, comida de larga duración y autosuficiencia.' },
];

export interface State { A: number; K: number; B: number; H: number; C: number; D: number; lv: Level }
export const DEFAULT_STATE: State = { A: 2, K: 1, B: 0, H: 0, C: 0, D: 14, lv: 2 };

export const CATS: { id: string; name: string; icon: string; blurb: string }[] = [
  { id: 'wasser', name: 'Agua', icon: 'droplets', blurb: 'Protección Civil y la UE: al menos 2 litros por persona y día (1,5 L para beber, 0,5 L para cocinar).' },
  { id: 'essen', name: 'Alimentos', icon: 'wheat', blurb: 'Despensa que no necesita nevera, o casi no necesita fuego. Unas 2.200 kcal por adulto y día, con productos habituales del súper español.' },
  { id: 'baby', name: 'Bebé', icon: 'baby', blurb: 'Los lactantes necesitan su propia reserva. Consulta leche y medicación con el pediatra o la pediatra.' },
  { id: 'hygiene', name: 'Higiene y saneamiento', icon: 'hand-heart', blurb: 'Si no sale agua del grifo, lo urgente es lavarse las manos, la basura y un WC de emergencia.' },
  { id: 'gesundheit', name: 'Botiquín y primeros auxilios', icon: 'heart-pulse', blurb: 'Botiquín de casa, fiebre, diarrea y la medicación crónica de cada uno.' },
  { id: 'licht', name: 'Luz', icon: 'flashlight', blurb: 'Mejor frontales que velas: manos libres y sin riesgo de incendio.' },
  { id: 'strom', name: 'Energía y electricidad', icon: 'battery-charging', blurb: 'Mantener el móvil, el router y la luz. Un kit solar de balcón enchufado a la red no funciona si hay apagón, salvo que tenga batería con toma de emergencia.' },
  { id: 'info', name: 'Radio y comunicación', icon: 'radio', blurb: 'Radio de pilas o dinamo (FM), ES-Alert en el móvil y un plan por si cae la red.' },
  { id: 'kochen', name: 'Cocina', icon: 'flame', blurb: 'Cocinar sin luz: solo en el exterior o con muy buena ventilación. Nunca un hornillo de gas en un cuarto cerrado.' },
  { id: 'wohnen', name: 'Hogar, calor y frío', icon: 'house', blurb: 'Caldera, aerotermia y muchas calefacciones necesitan luz. Abrigo y un plan para olas de calor.' },
  { id: 'sicherheit', name: 'Seguridad y herramientas', icon: 'shield-check', blurb: 'Incendio, monóxido de carbono, herramientas básicas.' },
  { id: 'dokumente', name: 'Documentos y efectivo', icon: 'file-lock-2', blurb: 'Copias del DNI, efectivo en billetes pequeños y una copia de seguridad de tus datos.' },
  { id: 'rucksack', name: 'Mochila de evacuación', icon: 'backpack', blurb: 'Por si tienes que salir de casa en 10 minutos (DANA, incendio, aviso de evacuación).' },
  { id: 'kinder', name: 'Niños', icon: 'users', blurb: 'Ocupación y material propio, sin pantallas.' },
  { id: 'tiere', name: 'Mascotas', icon: 'paw-print', blurb: 'Comida, agua, transportín y papeles.' },
  { id: 'aufgaben', name: 'Tareas sin compra', icon: 'list-checks', blurb: 'Nada que comprar, pero importante: se hacen en una tarde y no cuestan dinero.' },
];

interface Ctx extends State { P: number; F: number; T: number }
export interface Item {
  id: string; cat: string; lv: Level; name: string;
  u?: [string, string];
  q: (x: Ctx) => number;
  note?: string; query?: string; asin?: string; href?: string; hrefLabel?: string;
  kg?: number; l?: number;
  eur?: boolean;
  fixed?: number;
  show?: (x: Ctx) => boolean;
}
function food(id: string, name: string, kgPerPerson10: number, packKg: number, u: [string, string], query: string, note?: string): Item {
  return { id, cat: 'essen', lv: 1, name, u, q: (x) => (x.F * x.D / 10) * kgPerPerson10 / packKg, kg: packKg, note, query };
}
const task = (id: string, lv: Level, name: string, note: string, href?: string, hrefLabel?: string): Item =>
  ({ id, cat: 'aufgaben', lv, name, q: () => 1, note, href, hrefLabel, fixed: 1 });

export const ITEMS: Item[] = [
  // ───────── Agua
  { id: 'w-fl', cat: 'wasser', lv: 1, name: 'Agua mineral 1,5 L (pack de 6)', u: ['botella', 'botellas'], q: (x) => (x.P * 2 * x.D) / 1.5, l: 1.5, kg: 1.5, query: 'agua mineral 1,5 litros pack 6', note: 'Beber (1,5 L) y cocinar (0,5 L) por persona y día. En Mercadona, Dia, Lidl o Carrefour un pack de 6 es lo habitual.' },
  { id: 'w-tier', cat: 'wasser', lv: 1, name: 'Agua extra para mascotas', u: ['botella', 'botellas'], q: (x) => (x.H * 1 + x.C * 0.25) * x.D / 1.5, l: 1.5, kg: 1.5, show: (x) => x.H + x.C > 0, query: 'agua mineral 1,5 litros pack 6', note: 'Orientativo: perro unos 1 L, gato unos 0,25 L al día. Ajusta según tamaño y veterinario.' },
  { id: 'w-brauch', cat: 'wasser', lv: 2, name: 'Agua de uso (manos, platos, WC): bidón de 20 L con grifo', u: ['bidón', 'bidones'], q: (x) => (x.P * 1 * x.D) / 20, l: 20, kg: 20, query: 'bidón agua 20 litros alimentario con grifo', asin: 'B01M22FS00', note: '1 litro extra por persona y día. Si vives de alquiler: llena la bañera si anuncian un corte.' },
  { id: 'w-filter', cat: 'wasser', lv: 2, name: 'Filtro de agua (fibra hueca, 0,1 µm)', u: ['filtro', 'filtros'], q: (x) => Math.max(1, x.P / 2), query: 'filtro de agua outdoor Sawyer Katadyn', asin: 'B000FAGUKO', note: 'Elimina bacterias y parásitos. Para virus: hierve o usa dióxido de cloro.' },
  { id: 'w-tabs', cat: 'wasser', lv: 2, name: 'Pastillas potabilizadoras (dióxido de cloro)', u: ['caja', 'cajas'], q: () => 1, query: 'pastillas potabilizadoras agua Micropur', note: 'Reserva para agua dudosa. Sigue las instrucciones del envase.' },
  { id: 'w-datrex', cat: 'wasser', lv: 3, name: 'Agua de emergencia en bolsa, 125 ml (larga duración)', u: ['bolsa', 'bolsas'], q: (x) => x.P * 6, l: 0.125, kg: 0.13, query: 'agua de emergencia 125 ml 5 años Datrex', asin: 'B00ANY4EXM', note: 'Para la mochila y el coche. No sustituye la reserva principal.' },
  { id: 'w-fass', cat: 'wasser', lv: 3, name: 'Reserva: bidón plegable de 10 L', u: ['bidón', 'bidones'], q: (x) => Math.max(2, x.P / 2), l: 10, kg: 10, query: 'bidón plegable agua 10 litros alimentario', note: 'Para llenar si avisan de un corte de agua (p. ej. tras una DANA o una avería).' },
  // ───────── Alimentos (despensa española, ~2.200 kcal/adulto/día)
  food('f-nudeln', 'Pasta (espaguetis, macarrones, 500 g)', 1.0, 0.5, ['paquete', 'paquetes'], 'espaguetis macarrones 500g pack'),
  food('f-reis', 'Arroz, 1 kg (redondo o largo)', 0.8, 1.0, ['paquete', 'paquetes'], 'arroz 1 kg redondo'),
  food('f-haferfl', 'Copos de avena, 500 g', 0.5, 0.5, ['paquete', 'paquetes'], 'copos de avena 500g'),
  food('f-knaecke', 'Pan tostado o colines, 270 g', 0.5, 0.27, ['paquete', 'paquetes'], 'pan tostado integral 270g', 'Sirve también el pan de molde de larga duración o las galletas saladas.'),
  food('f-zwieback', 'Galletas tipo María o crackers, 800 g', 0.5, 0.8, ['paquete', 'paquetes'], 'galletas María 800g pack'),
  food('f-gemuese', 'Conservas de verdura (maíz, judías verdes, pisto), 400 g', 2.0, 0.4, ['lata', 'latas'], 'conservas verduras maíz judías 400g'),
  food('f-huelsen', 'Legumbres en conserva (garbanzos, lentejas, alubias), 400 g', 1.0, 0.4, ['lata', 'latas'], 'garbanzos lentejas alubias lata 400g'),
  food('f-tomaten', 'Tomate frito o triturado, 400 g', 1.0, 0.4, ['bote', 'botes'], 'tomate frito triturado 400g'),
  food('f-obst', 'Conservas de fruta (melocotón, piña, pera), 400 g', 1.2, 0.4, ['lata', 'latas'], 'conserva de fruta melocotón 400g'),
  food('f-trocken', 'Fruta seca (pasas, dátiles, orejones), 500 g', 0.5, 0.5, ['paquete', 'paquetes'], 'fruta seca mezcla 500g'),
  food('f-nuesse', 'Frutos secos sin sal, 500 g', 0.4, 0.5, ['paquete', 'paquetes'], 'frutos secos mezcla sin sal 500g'),
  food('f-apfelmus', 'Compota de manzana o fruta en tarro, 700 g', 0.4, 0.7, ['tarro', 'tarros'], 'compota de manzana tarro 700g'),
  food('f-hmilch', 'Leche UHT, 1 litro', 1.5, 1.0, ['brick', 'bricks'], 'leche UHT 1L semidesnatada pack', 'Vale también una bebida de avena o soja UHT.'),
  food('f-kaese', 'Queso curado o en porciones de larga duración, 250 g', 0.5, 0.25, ['pieza', 'piezas'], 'queso curado lonchas larga duración 250g'),
  food('f-milchpulver', 'Leche en polvo o leche condensada', 0.5, 0.5, ['bote', 'botes'], 'leche en polvo 500g'),
  food('f-fisch', 'Conservas de pescado (atún, sardinas, caballa), 80–150 g', 0.5, 0.12, ['lata', 'latas'], 'atún en lata pack sardinas'),
  food('f-fleisch', 'Conservas de carne, fabada o cocido en lata', 0.4, 0.4, ['lata', 'latas'], 'fabada cocido conserva carne lata'),
  food('f-wurst', 'Embutido curado (chorizo, salchichón, lomo)', 0.3, 0.25, ['pieza', 'piezas'], 'chorizo sarta salchichón curado'),
  food('f-oel', 'Aceite de oliva, 1 litro', 0.2, 1.0, ['botella', 'botellas'], 'aceite de oliva 1L'),
  food('f-erdnuss', 'Crema de cacahuete o tahini, 340 g', 0.13, 0.34, ['bote', 'botes'], 'crema de cacahuete 340g'),
  { id: 'f-salz', cat: 'essen', lv: 1, name: 'Sal, azúcar y especias (básico)', u: ['set', 'sets'], q: () => 1, query: 'sal azúcar pimentón ajo en polvo', note: 'La marca blanca de Mercadona, Dia o Lidl basta de sobra.' },
  { id: 'f-honig', cat: 'essen', lv: 1, name: 'Miel o mermelada en tarro', u: ['tarro', 'tarros'], q: (x) => Math.max(1, x.F * x.D / 20), query: 'miel tarro 500g', kg: 0.5 },
  { id: 'f-bruehe', cat: 'essen', lv: 1, name: 'Caldo en pastillas o polvo', u: ['caja', 'cajas'], q: (x) => Math.max(1, x.F * x.D / 30), query: 'caldo de verduras pastillas' },
  { id: 'f-kaffee', cat: 'essen', lv: 1, name: 'Café, infusiones y cacao (ánimo y rutina)', u: ['paquete', 'paquetes'], q: (x) => Math.max(1, x.A * x.D / 15), query: 'café soluble infusiones cacao pack' },
  { id: 'f-schoko', cat: 'essen', lv: 1, name: 'Chocolate, galletas y barritas', u: ['paquete', 'paquetes'], q: (x) => x.P * x.D / 6, query: 'barritas cereales chocolate pack', note: 'Energía rápida y consuelo, sobre todo si hay niños.' },
  { id: 'f-fertig', cat: 'essen', lv: 2, name: 'Platos listos en lata (lentejas, fabada, guisos), 400–800 g', u: ['lata', 'latas'], q: (x) => x.F * x.D / 6, kg: 0.6, query: 'lentejas fabada guiso lata 800g', note: 'Se pueden comer fríos o calientes. Ahorran gas y tiempo.' },
  { id: 'f-vitamin', cat: 'essen', lv: 2, name: 'Multivitamínicos efervescentes', u: ['tubo', 'tubos'], q: (x) => Math.max(1, x.P / 2), query: 'multivitamínico efervescente magnesio', note: 'Complemento si la dieta es monótona; no sustituye la comida.' },
  { id: 'f-notration', cat: 'essen', lv: 2, name: 'Ración de emergencia 3.600 kcal (para la mochila)', u: ['paquete', 'paquetes'], q: (x) => x.A + x.K, query: 'ración de emergencia 3600 kcal NRG-5 Datrex', note: 'Ligera, larga duración, sin preparar. Un día por persona.' },
  { id: 'f-gefroren', cat: 'essen', lv: 3, name: 'Comidas liofilizadas (outdoor / larga duración)', u: ['sobre', 'sobres'], q: (x) => x.F * x.D / 3, query: 'comida liofilizada outdoor trekking', note: 'Suelen durar muchos años; basta con agua caliente.' },
  { id: 'f-langzeit', cat: 'essen', lv: 3, name: 'Cubos o bidones de arroz, lentejas y avena (larga duración)', u: ['bidón', 'bidones'], q: (x) => Math.max(1, x.F * x.D / 14), query: 'cubo hermético alimentos 10 litros con tapa', note: 'Envases de uso alimentario y, si puedes, absorbedores de oxígeno.' },
  { id: 'f-vakuum', cat: 'essen', lv: 3, name: 'Envasadora al vacío, bolsas y absorbedores de oxígeno', u: ['set', 'sets'], q: () => 1, query: 'envasadora al vacío bolsas absorbedor oxígeno alimentos' },
  // ───────── Bebé
  { id: 'b-milch', cat: 'baby', lv: 1, name: 'Leche de inicio (tipo 1), 800 g', u: ['bote', 'botes'], q: (x) => (x.B * x.D * 0.1) / 0.8, show: (x) => x.B > 0, kg: 0.8, query: 'leche de inicio 1 800g', note: 'Orientativo: unos 100 g de polvo por bebé y día. Es la que ya usas.' },
  { id: 'b-brei', cat: 'baby', lv: 1, name: 'Potitos o papillas (si ya toma sólidos)', u: ['ud.', 'ud.'], q: (x) => x.B * x.D / 2, show: (x) => x.B > 0, query: 'potitos bebé fruta verdura', note: 'Solo si tu hijo o hija ya come complementarios.' },
  { id: 'b-wind', cat: 'baby', lv: 1, name: 'Pañales', u: ['ud.', 'ud.'], q: (x) => x.B * x.D * 6, show: (x) => x.B > 0, query: 'pañales talla pack', note: 'Unos 6 al día. Elige talla con un poco de margen.' },
  { id: 'b-tuecher', cat: 'baby', lv: 1, name: 'Toallitas húmedas para bebé, pack de 64', u: ['pack', 'packs'], q: (x) => x.B * x.D * 4 / 64, show: (x) => x.B > 0, query: 'toallitas bebé 64 unidades' },
  { id: 'b-flasche', cat: 'baby', lv: 1, name: 'Biberones, tetinas y esterilización', u: ['set', 'sets'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'biberón esterilizador líquido Milton', note: 'Sin luz: hierve o usa líquido esterilizante.' },
  { id: 'b-creme', cat: 'baby', lv: 1, name: 'Crema para rozaduras', u: ['tubo', 'tubos'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'crema rozaduras bebé' },
  { id: 'b-thermo', cat: 'baby', lv: 2, name: 'Termo para agua caliente (preparar el biberón)', u: ['ud.', 'ud.'], q: () => 1, show: (x) => x.B > 0, query: 'termo 1 L acero inoxidable', note: 'Hierve el agua antes y guárdala en el termo.' },
  // ───────── Higiene
  { id: 'h-klo', cat: 'hygiene', lv: 1, name: 'Papel higiénico', u: ['rollo', 'rollos'], q: (x) => x.P * x.D * 0.3, query: 'papel higiénico 12 rollos' },
  { id: 'h-tuecher', cat: 'hygiene', lv: 1, name: 'Toallitas húmedas (manos y cuerpo), pack de 80', u: ['pack', 'packs'], q: (x) => x.P * x.D / 8, query: 'toallitas húmedas 80 unidades adultos', note: 'Para aseo sin agua corriente.' },
  { id: 'h-seife', cat: 'hygiene', lv: 1, name: 'Jabón (pastilla o dosificador)', u: ['ud.', 'ud.'], q: (x) => Math.max(1, x.P / 2), query: 'jabón de manos recambio' },
  { id: 'h-desinf', cat: 'hygiene', lv: 1, name: 'Gel hidroalcohólico, 500 ml', u: ['botella', 'botellas'], q: (x) => Math.max(1, x.P / 4), query: 'gel hidroalcohólico 500ml' },
  { id: 'h-zahn', cat: 'hygiene', lv: 1, name: 'Pasta de dientes y cepillos (reserva)', u: ['set', 'sets'], q: (x) => Math.max(1, x.P / 2), query: 'pasta de dientes cepillo viaje set' },
  { id: 'h-damen', cat: 'hygiene', lv: 1, name: 'Productos de higiene menstrual', u: ['paquete', 'paquetes'], q: (x) => Math.max(1, x.A * x.D / 12), query: 'compresas tampones pack', note: 'Ajusta la cantidad a quien viva en casa.' },
  { id: 'h-muell', cat: 'hygiene', lv: 1, name: 'Bolsas de basura 30–50 L (resistentes)', u: ['rollo', 'rollos'], q: (x) => Math.max(1, x.P * x.D / 40), query: 'bolsas basura 50 litros resistentes' },
  { id: 'h-notklo', cat: 'hygiene', lv: 1, name: 'Bolsas WC de emergencia con gel', u: ['bolsa', 'bolsas'], q: (x) => x.P * x.D * 2, query: 'bolsas WC emergencia gel camping', note: 'Unas 2 por persona y día; valen en cualquier taza o en un cubo.' },
  { id: 'h-eimer', cat: 'hygiene', lv: 2, name: 'Cubo con tapa o WC de camping', u: ['ud.', 'ud.'], q: () => 1, query: 'WC camping cubo con tapa' },
  { id: 'h-handsch', cat: 'hygiene', lv: 2, name: 'Guantes de nitrilo desechables, 100 ud.', u: ['caja', 'cajas'], q: () => 1, query: 'guantes nitrilo 100 unidades' },
  { id: 'h-reiniger', cat: 'hygiene', lv: 2, name: 'Desinfectante de superficies y lavavajillas', u: ['set', 'sets'], q: () => 1, query: 'desinfectante superficies lavavajillas' },
  { id: 'h-waschmittel', cat: 'hygiene', lv: 3, name: 'Detergente de viaje y tendedero de cuerda', u: ['set', 'sets'], q: () => 1, query: 'detergente viaje tendedero cuerda camping' },
  { id: 'h-schuessel', cat: 'hygiene', lv: 3, name: 'Barreño plegable para lavar', u: ['ud.', 'ud.'], q: () => 1, query: 'barreño plegable camping' },
  // ───────── Botiquín
  { id: 'g-kasten', cat: 'gesundheit', lv: 1, name: 'Botiquín de primeros auxilios para casa', u: ['ud.', 'ud.'], q: () => 1, query: 'botiquín primeros auxilios casa completo', note: 'Revisa caducidades una vez al año. En España no hay una norma DIN de uso doméstico; elige uno completo para el hogar.' },
  { id: 'g-thermo', cat: 'gesundheit', lv: 1, name: 'Termómetro digital', u: ['ud.', 'ud.'], q: () => 1, query: 'termómetro digital fiebre' },
  { id: 'g-schmerz', cat: 'gesundheit', lv: 1, name: 'Analgésico y antipirético (paracetamol / ibuprofeno)', u: ['caja', 'cajas'], q: () => 1, note: 'En la farmacia, con la dosis del prospecto. Para niños, presentaciones pediátricas.', query: undefined },
  { id: 'g-elektro', cat: 'gesundheit', lv: 1, name: 'Suero oral o sales de rehidratación', u: ['caja', 'cajas'], q: (x) => Math.max(1, x.P / 2), query: 'sueroral sales rehidratación' },
  { id: 'g-wunde', cat: 'gesundheit', lv: 1, name: 'Antiséptico y surtido de tiritas', u: ['set', 'sets'], q: () => 1, query: 'clorhexidina tiritas surtido' },
  { id: 'g-decke', cat: 'gesundheit', lv: 1, name: 'Manta térmica (oro/plata)', u: ['ud.', 'ud.'], q: (x) => x.P, query: 'manta térmica supervivencia pack' },
  { id: 'g-medis', cat: 'gesundheit', lv: 1, name: 'Medicación crónica personal (reserva de 14 días)', u: ['reserva', 'reserva'], q: () => 1, note: 'Habla con tu centro de salud o la farmacia. No se compra en Amazon.', query: undefined },
  { id: 'g-ffp2', cat: 'gesundheit', lv: 2, name: 'Mascarillas FFP2, pack de 10', u: ['pack', 'packs'], q: (x) => Math.max(1, x.P / 2), query: 'mascarillas FFP2 10 unidades UNE' },
  { id: 'g-auto', cat: 'gesundheit', lv: 2, name: 'Botiquín para el coche', u: ['ud.', 'ud.'], q: () => 1, query: 'botiquín coche primeros auxilios' },
  { id: 'g-zecke', cat: 'gesundheit', lv: 2, name: 'Pinza para garrapatas, repelente y protector solar FPS 50', u: ['set', 'sets'], q: () => 1, query: 'pinza garrapatas repelente protector solar FPS 50', note: 'En España el calor y las garrapatas importan tanto como el frío.' },
  { id: 'g-aug', cat: 'gesundheit', lv: 2, name: 'Lavado ocular y gel para quemaduras', u: ['set', 'sets'], q: () => 1, query: 'lavado ocular gel quemaduras' },
  { id: 'g-kurs', cat: 'gesundheit', lv: 2, name: 'Manual de primeros auxilios en papel', u: ['ud.', 'ud.'], q: () => 1, query: 'manual primeros auxilios Cruz Roja', note: 'El papel funciona sin batería.' },
  { id: 'g-tourni', cat: 'gesundheit', lv: 3, name: 'Vendaje de presión / torniquete táctico', u: ['set', 'sets'], q: (x) => Math.max(1, x.A / 2), query: 'vendaje israelí torniquete primeros auxilios', note: 'Solo si has recibido formación para usarlo.' },
  { id: 'g-jod', cat: 'gesundheit', lv: 3, name: 'Yoduro potásico (solo si lo indica Protección Civil)', u: ['caja', 'cajas'], q: () => 1, note: 'Farmacia. Tómalo únicamente si las autoridades lo indican tras un accidente nuclear.', query: undefined },
  { id: 'g-nahtstr', cat: 'gesundheit', lv: 3, name: 'Tiras de sutura, tijeras y material de cura (reserva)', u: ['set', 'sets'], q: () => 1, query: 'tiras de sutura tijeras vendaje set' },
  // ───────── Luz
  { id: 'l-stirn', cat: 'licht', lv: 1, name: 'Linterna frontal (LED)', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, query: 'linterna frontal LED Petzl Black Diamond Ledlenser', note: 'Manos libres para cocinar, subir escaleras y curar.' },
  { id: 'l-laterne', cat: 'licht', lv: 1, name: 'Lámpara LED de camping (luz de ambiente)', u: ['ud.', 'ud.'], q: (x) => Math.max(1, x.P / 3), query: 'lámpara camping LED pilas' },
  { id: 'l-aa', cat: 'licht', lv: 1, name: 'Pilas AA, pack de 24', u: ['pack', 'packs'], q: (x) => x.P * x.D / 16, query: 'pilas AA 24 unidades alcalinas' },
  { id: 'l-aaa', cat: 'licht', lv: 1, name: 'Pilas AAA, pack de 24', u: ['pack', 'packs'], q: () => 1, query: 'pilas AAA 24 unidades alcalinas' },
  { id: 'l-streich', cat: 'licht', lv: 1, name: 'Cerillas de tormenta o mechero recargable', u: ['pack', 'packs'], q: () => 1, query: 'cerillas tormenta mechero recargable', note: 'Las velas, solo en un candelero estable. La frontal es más segura.' },
  { id: 'l-akku', cat: 'licht', lv: 2, name: 'Pilas recargables AA (pack de 8) con cargador', u: ['set', 'sets'], q: (x) => Math.max(1, x.P / 4), query: 'pilas recargables AA 8 unidades cargador Eneloop' },
  { id: 'l-kurbel', cat: 'licht', lv: 2, name: 'Lámpara LED con dinamo o solar', u: ['ud.', 'ud.'], q: (x) => Math.max(1, x.P / 4), query: 'lámpara LED solar dinamo powerbank' },
  { id: 'l-knick', cat: 'licht', lv: 2, name: 'Barras luminosas, pack de 12', u: ['pack', 'packs'], q: () => 1, query: 'barras luminosas 12 unidades', note: 'Útiles con niños y para marcar un camino.' },
  { id: 'l-reserve', cat: 'licht', lv: 3, name: 'Frontales de reserva (segunda fuente de luz)', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, query: 'linterna frontal LED recargable' },
  { id: 'l-solar', cat: 'licht', lv: 3, name: 'Guirnalda o lámparas solares (balcón / patio)', u: ['ud.', 'ud.'], q: () => 2, query: 'lámpara solar LED balcón con batería' },
  // ───────── Energía
  { id: 's-pb', cat: 'strom', lv: 1, name: 'Powerbank 20.000 mAh (USB-C PD)', u: ['ud.', 'ud.'], q: (x) => Math.max(1, (x.A + x.K) / 2), query: 'powerbank 20000mAh USB-C PD Anker', asin: 'B0CZ9LH53B', note: 'Recárgala cada mes. Comprueba que tienes el cable de tu móvil.' },
  { id: 's-kabel', cat: 'strom', lv: 1, name: 'Juego de cables (USB-C, Lightning, Micro-USB)', u: ['set', 'sets'], q: () => 1, query: 'pack cables USB-C Lightning Micro-USB' },
  { id: 's-auto', cat: 'strom', lv: 2, name: 'Cargador de 12 V para el coche (USB-C)', u: ['ud.', 'ud.'], q: () => 1, query: 'cargador coche USB-C PD 12V' },
  { id: 's-ps', cat: 'strom', lv: 2, name: 'Estación de energía (~300 Wh, LiFePO4)', u: ['ud.', 'ud.'], q: () => 1, query: 'estación de energía 300Wh LiFePO4 EcoFlow Jackery Bluetti', asin: 'B0BFQC1CNQ', note: 'Para el router, un portátil y la luz. Un kit solar de balcón solo la carga si tiene entrada solar propia.' },
  { id: 's-usv', cat: 'strom', lv: 2, name: 'Mini SAI / UPS para el router (12 V)', u: ['ud.', 'ud.'], q: () => 1, query: 'mini SAI UPS router 12V', note: 'Mantiene el router unas horas. La red en sí puede caer (como en el apagón del 28 de abril de 2025).' },
  { id: 's-ps2', cat: 'strom', lv: 3, name: 'Estación grande (~1 kWh) para nevera o un equipo médico', u: ['ud.', 'ud.'], q: () => 1, query: 'estación de energía 1000Wh LiFePO4 Anker EcoFlow', note: 'Independiente de la red solo con una placa solar.' },
  { id: 's-solar', cat: 'strom', lv: 3, name: 'Placa solar plegable (100–200 W)', u: ['ud.', 'ud.'], q: () => 1, query: 'placa solar plegable 200W estación energía', note: 'Comprueba el conector (MC4 / XT60 / DC).' },
  { id: 's-gen', cat: 'strom', lv: 3, name: 'Generador inverter (solo al aire libre, lejos de ventanas)', u: ['ud.', 'ud.'], q: () => 1, query: 'generador inverter 2 kW silencioso', note: 'Riesgo de monóxido de carbono: nunca en casa, trastero ni garaje. No lo conectes al cuadro de la vivienda sin un electricista y un conmutador.' },
  { id: 's-kanister', cat: 'strom', lv: 3, name: 'Bidón de gasolina homologado (5 L) para generador y coche', u: ['bidón', 'bidones'], q: () => 1, query: 'bidón gasolina 5 litros homologado UN', note: 'No lo guardes en el piso. Garaje o trastero exterior, y poca cantidad.' },
  // ───────── Radio
  { id: 'i-radio', cat: 'info', lv: 1, name: 'Radio de pilas o dinamo (FM)', u: ['ud.', 'ud.'], q: () => 1, query: 'radio emergencia manivela FM pilas', note: 'En España lo útil es la FM (RNE, emisoras autonómicas). El DAB+ apenas está implantado. ES-Alert llega solo al móvil, y el móvil se queda sin batería.' },
  { id: 'i-kontakt', cat: 'info', lv: 1, name: 'Contactos de emergencia en papel (tarjeta)', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, fixed: 0, href: '/descargas/', hrefLabel: 'Ver descargas en PDF', note: 'El móvil puede apagarse o perderse.' },
  { id: 'i-karte', cat: 'info', lv: 2, name: 'Mapa de carreteras de tu provincia o plano de la ciudad', u: ['ud.', 'ud.'], q: () => 1, query: 'mapa de carreteras España provincia' },
  { id: 'i-pmr', cat: 'info', lv: 2, name: 'Walkie-talkies PMR446 (sin licencia), pareja', u: ['par', 'pares'], q: () => 1, query: 'walkie talkie PMR446 sin licencia pareja', note: 'Alcance de unos cientos de metros en ciudad; más en campo abierto.' },
  { id: 'i-welt', cat: 'info', lv: 3, name: 'Receptor de onda corta (SSB)', u: ['ud.', 'ud.'], q: () => 1, query: 'receptor onda corta SSB Tecsun' },
  { id: 'i-antenne', cat: 'info', lv: 3, name: 'Radio de reserva (segundo aparato con su propia energía)', u: ['ud.', 'ud.'], q: () => 1, query: 'radio de bolsillo FM pilas' },
  // ───────── Cocina
  { id: 'k-gas', cat: 'kochen', lv: 1, name: 'Hornillo de gas con cartucho de rosca (EN 417)', u: ['ud.', 'ud.'], q: () => 1, query: 'hornillo camping cartucho rosca EN 417', note: 'Solo en el exterior o muy ventilado, nunca en un cuarto cerrado.' },
  { id: 'k-kartusche', cat: 'kochen', lv: 1, name: 'Cartucho de gas 230 g (EN 417)', u: ['cartucho', 'cartuchos'], q: (x) => (x.P * x.D * 0.04) / 0.23, kg: 0.37, query: 'cartucho gas 230g EN 417 válvula rosca', note: 'Unos 40 g de gas por persona y día.' },
  { id: 'k-dose', cat: 'kochen', lv: 1, name: 'Abrelatas manual', u: ['ud.', 'ud.'], q: () => 1, query: 'abrelatas manual', note: 'Imprescindible si no hay luz.' },
  { id: 'k-thermo', cat: 'kochen', lv: 1, name: 'Termo de 1 litro', u: ['ud.', 'ud.'], q: (x) => Math.max(1, x.P / 3), query: 'termo 1 litro acero inoxidable', note: 'Guarda agua caliente de una sola cocción durante horas.' },
  { id: 'k-geschirr', cat: 'kochen', lv: 1, name: 'Vajilla y cubiertos de un solo uso (reserva)', u: ['set', 'sets'], q: (x) => Math.max(1, x.P * x.D / 20), query: 'vajilla cubiertos desechables compostables', note: 'Ahorra agua de fregar.' },
  { id: 'k-topf', cat: 'kochen', lv: 2, name: 'Juego de cazuelas de camping con tapa', u: ['set', 'sets'], q: () => 1, query: 'cazuelas camping acero tapa' },
  { id: 'k-spiritus', cat: 'kochen', lv: 2, name: 'Hornillo de alcohol (tipo Trangia) y alcohol de quemar', u: ['set', 'sets'], q: () => 1, query: 'hornillo alcohol Trangia alcohol de quemar', note: 'Segunda forma de cocinar, con otro combustible.' },
  { id: 'k-alu', cat: 'kochen', lv: 2, name: 'Papel de aluminio y rollo de cocina', u: ['set', 'sets'], q: () => 1, query: 'papel aluminio rollo de cocina' },
  { id: 'k-esbit', cat: 'kochen', lv: 3, name: 'Pastillas de combustible sólido (para la mochila)', u: ['caja', 'cajas'], q: () => 1, query: 'pastillas combustible sólido Esbit 20' },
  { id: 'k-holz', cat: 'kochen', lv: 3, name: 'Hornillo de leña / gasificador (solo al aire libre)', u: ['ud.', 'ud.'], q: () => 1, query: 'hornillo leña gasificador outdoor' },
  // ───────── Hogar
  { id: 'wo-decke', cat: 'wohnen', lv: 1, name: 'Mantas de lana o sacos de dormir', u: ['ud.', 'ud.'], q: (x) => x.P, query: 'manta lana saco de dormir confort 0 grados' },
  { id: 'wo-thermo', cat: 'wohnen', lv: 2, name: 'Bolsas de agua caliente', u: ['ud.', 'ud.'], q: (x) => x.P, query: 'bolsa de agua caliente 2 litros' },
  { id: 'wo-hand', cat: 'wohnen', lv: 2, name: 'Calentadores de manos y ropa térmica', u: ['set', 'sets'], q: (x) => x.A, query: 'calentadores de manos ropa térmica' },
  { id: 'wo-ventil', cat: 'wohnen', lv: 2, name: 'Ventilador a batería (ola de calor)', u: ['ud.', 'ud.'], q: () => 1, query: 'ventilador batería USB silencioso', note: 'En España el calor mata más que el frío. Priorízalo en verano.' },
  { id: 'wo-fenster', cat: 'wohnen', lv: 2, name: 'Lámina aislante o cortina térmica para ventanas', u: ['set', 'sets'], q: () => 1, query: 'lámina aislante ventanas cortina térmica', note: 'Ayuda a no perder el fresco o el calor de una habitación.' },
  { id: 'wo-schlaf', cat: 'wohnen', lv: 2, name: 'Esterillas (aislar del suelo)', u: ['ud.', 'ud.'], q: (x) => Math.max(1, x.A + x.K), query: 'esterilla autohinchable camping' },
  { id: 'wo-zelt', cat: 'wohnen', lv: 3, name: 'Tienda de campaña como habitación de emergencia (más calor en menos espacio)', u: ['ud.', 'ud.'], q: () => 1, query: 'tienda camping 3 personas' },
  // ───────── Seguridad
  { id: 'si-co', cat: 'sicherheit', lv: 1, name: 'Detector de monóxido de carbono (EN 50291)', u: ['ud.', 'ud.'], q: () => 1, query: 'detector monóxido de carbono EN 50291', note: 'Muy recomendable si tienes caldera de gas, estufa o chimenea. En la mayoría de viviendas particulares no es obligatorio, pero sí una buena idea.' },
  { id: 'si-rauch', cat: 'sicherheit', lv: 1, name: 'Detector de humo (pila de 10 años)', u: ['ud.', 'ud.'], q: () => 1, query: 'detector de humo pila 10 años', note: 'En España no es obligatorio de forma general en pisos particulares (sí en algunos edificios nuevos o normas autonómicas). Sigue siendo una de las mejores inversiones de la casa.' },
  { id: 'si-feuer', cat: 'sicherheit', lv: 1, name: 'Extintor o spray extintor (espuma / ABC)', u: ['ud.', 'ud.'], q: () => 1, query: 'extintor 2 kg ABC spray extintor casa' },
  { id: 'si-loesch', cat: 'sicherheit', lv: 1, name: 'Manta ignífuga', u: ['ud.', 'ud.'], q: () => 1, query: 'manta ignífuga cocina EN 1869' },
  { id: 'si-multi', cat: 'sicherheit', lv: 1, name: 'Navaja o multiherramienta', u: ['ud.', 'ud.'], q: () => 1, query: 'navaja multiherramienta Victorinox' },
  { id: 'si-handsch', cat: 'sicherheit', lv: 2, name: 'Guantes de trabajo', u: ['par', 'pares'], q: (x) => x.A, query: 'guantes de trabajo anticorte' },
  { id: 'si-pfeife', cat: 'sicherheit', lv: 2, name: 'Silbato de emergencia', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, query: 'silbato emergencia supervivencia' },
  { id: 'si-tape', cat: 'sicherheit', lv: 2, name: 'Cinta americana y bridas', u: ['set', 'sets'], q: () => 1, query: 'cinta americana bridas pack' },
  { id: 'si-schutz', cat: 'sicherheit', lv: 3, name: 'Gafas de protección y mascarilla FFP3', u: ['set', 'sets'], q: (x) => x.A, query: 'gafas protección laboral mascarilla FFP3' },
  { id: 'si-cord', cat: 'sicherheit', lv: 3, name: 'Paracord y lona', u: ['set', 'sets'], q: () => 1, query: 'cuerda paracord lona impermeable' },
  // ───────── Documentos
  { id: 'd-mappe', cat: 'dokumente', lv: 1, name: 'Fundas o carpeta estanca para documentos', u: ['ud.', 'ud.'], q: () => 1, query: 'carpeta estanca documentos impermeable', note: 'Copias de DNI, pasaporte, libro de familia, tarjeta sanitaria, pólizas y cartilla de vacunación.' },
  { id: 'd-bar', cat: 'dokumente', lv: 1, name: 'Efectivo en billetes pequeños (orientativo)', u: ['€', '€'], q: (x) => x.P * 50, eur: true, fixed: 0, note: 'Por si fallan el datáfono y el cajero, como en el apagón de 2025. Orientativo: 50 € por persona en el nivel básico. Guárdalo en casa con seguridad. Es una estimación, no una cifra oficial.' },
  { id: 'd-tresor', cat: 'dokumente', lv: 2, name: 'Caja ignífuga para documentos', u: ['ud.', 'ud.'], q: () => 1, query: 'caja ignífuga documentos estanca', note: 'Comprueba el nivel de protección al fuego y al agua que declara el fabricante.' },
  { id: 'd-usb', cat: 'dokumente', lv: 2, name: 'Pendrive o SSD para copias cifradas', u: ['ud.', 'ud.'], q: () => 1, query: 'pendrive 128GB cifrado SSD', note: 'Escaneos, lista de contraseñas, fotos. Cifrado (VeraCrypt o el del sistema).' },
  { id: 'd-bar2', cat: 'dokumente', lv: 2, name: 'Efectivo en billetes pequeños (ampliado)', u: ['€', '€'], q: (x) => x.P * 150, eur: true, fixed: 0, note: 'Orientativo para el nivel avanzado: 150 € por persona. Sustituye la cifra del nivel básico. Es una estimación propia.' },
  { id: 'd-tresor2', cat: 'dokumente', lv: 3, name: 'Caja fuerte (más de 20 kg, anclada)', u: ['ud.', 'ud.'], q: () => 1, query: 'caja fuerte oversize anclaje', note: 'En un piso de alquiler, consulta al propietario antes de anclarla.' },
  { id: 'd-bar3', cat: 'dokumente', lv: 3, name: 'Efectivo en billetes pequeños (Prepper)', u: ['€', '€'], q: (x) => x.P * 300, eur: true, fixed: 0, note: 'Orientativo: 300 € por persona. Sustituye las cifras inferiores. Es una estimación, no una recomendación oficial.' },
  // ───────── Mochila
  { id: 'r-ruck', cat: 'rucksack', lv: 2, name: 'Mochila de evacuación 30–40 L (adultos)', u: ['ud.', 'ud.'], q: (x) => x.A, query: 'mochila trekking 35L', note: 'Lista junto a la puerta. Detalles en la guía de la mochila 72 h.', href: '/preparate/mochila-72h/', hrefLabel: 'Guía de la mochila 72 h' },
  { id: 'r-kind', cat: 'rucksack', lv: 2, name: 'Mochila infantil 15–20 L', u: ['ud.', 'ud.'], q: (x) => x.K, show: (x) => x.K > 0, query: 'mochila niños 18L' },
  { id: 'r-flasche', cat: 'rucksack', lv: 2, name: 'Botella de 1 L (sin BPA)', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, query: 'botella 1 litro acero sin BPA' },
  { id: 'r-poncho', cat: 'rucksack', lv: 2, name: 'Poncho o chubasquero', u: ['ud.', 'ud.'], q: (x) => x.A + x.K, query: 'poncho lluvia impermeable' },
  { id: 'r-kompass', cat: 'rucksack', lv: 2, name: 'Brújula, bloc y bolígrafo', u: ['set', 'sets'], q: () => 1, query: 'brújula de bolsillo bloc impermeable' },
  { id: 'r-schuhe', cat: 'rucksack', lv: 2, name: 'Calzado cómodo y ropa de cambio (en la mochila)', u: ['set', 'sets'], q: (x) => x.A + x.K, fixed: 0, note: 'Ropa de recambio, calcetines, gorro, ropa interior para 3 días. En casa, deja un par de zapatos junto a la cama.' },
  { id: 'r-filterrs', cat: 'rucksack', lv: 3, name: 'Segunda mochila de reserva (filtro y ración)', u: ['set', 'sets'], q: (x) => x.A, query: 'mochila 40L trekking', note: 'Por si una se estropea o os separáis.' },
  // ───────── Niños
  { id: 'ki-spiel', cat: 'kinder', lv: 1, name: 'Ocio sin luz (cartas, libros, lápices, cuadernos)', u: ['set', 'sets'], q: (x) => Math.max(1, x.K), show: (x) => x.K > 0, query: 'cartas infantiles cuaderno colorear lápices', note: 'Muchas horas sin pantalla se hacen largas para un niño.' },
  { id: 'ki-med', cat: 'kinder', lv: 1, name: 'Analgésico y antipirético infantil (según edad)', u: ['caja', 'cajas'], q: () => 1, show: (x) => x.K > 0, note: 'En la farmacia; dosis según prospecto y consejo médico.', query: undefined },
  { id: 'ki-kuschel', cat: 'kinder', lv: 2, name: 'Peluche favorito a mano y frontal infantil', u: ['set', 'sets'], q: (x) => x.K, show: (x) => x.K > 0, query: 'linterna frontal niños LED', note: 'Lo conocido tranquiliza, también si hay que salir.' },
  // ───────── Mascotas
  { id: 't-hund', cat: 'tiere', lv: 1, name: 'Pienso o latas para perro', u: ['kg', 'kg'], q: (x) => x.H * x.D * 0.3, kg: 1, show: (x) => x.H > 0, query: 'pienso perro 10kg', note: 'Orientativo: 300 g por perro y día, según tamaño. Es una estimación; confirma la ración con tu veterinario.' },
  { id: 't-katze', cat: 'tiere', lv: 1, name: 'Pienso y latas para gato', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.1, kg: 1, show: (x) => x.C > 0, query: 'pienso gato latas reserva', note: 'Orientativo: 100 g por gato y día.' },
  { id: 't-streu', cat: 'tiere', lv: 1, name: 'Arena para gato', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.15, kg: 1, show: (x) => x.C > 0, query: 'arena gato 10kg' },
  { id: 't-kot', cat: 'tiere', lv: 1, name: 'Bolsas para excrementos', u: ['rollo', 'rollos'], q: (x) => x.H * x.D * 2 / 15, show: (x) => x.H > 0, query: 'bolsas excrementos perro rollos' },
  { id: 't-box', cat: 'tiere', lv: 1, name: 'Transportín y correa / arnés', u: ['ud.', 'ud.'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'transportín perro gato IATA' },
  { id: 't-napf', cat: 'tiere', lv: 2, name: 'Comedero plegable (agua y comida)', u: ['ud.', 'ud.'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'comedero plegable perro viaje' },
  { id: 't-apo', cat: 'tiere', lv: 2, name: 'Botiquín veterinario básico', u: ['ud.', 'ud.'], q: () => 1, show: (x) => x.H + x.C > 0, query: 'botiquín primeros auxilios perro gato' },
  { id: 't-medis', cat: 'tiere', lv: 2, name: 'Medicación y cartilla de la mascota (copia)', u: ['reserva', 'reserva'], q: () => 1, show: (x) => x.H + x.C > 0, note: 'Pregunta al veterinario por una reserva de 14 días.', query: undefined },
  { id: 't-chip', cat: 'tiere', lv: 2, name: 'Chapa con teléfono y microchip al día (REIAC / registro autonómico)', u: ['ud.', 'ud.'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'chapa identificativa perro gato acero', note: 'En España el microchip es obligatorio. Comprueba que el registro (REIAC o el de tu comunidad) tiene tu teléfono actualizado.' },
  // ───────── Tareas
  task('a-nina', 1, 'Activa ES-Alert y descarga AEMET; revisa avisos de Protección Civil', 'ES-Alert (Cell Broadcast) llega solo a los móviles en España si está activo. En Ajustes, notificaciones de emergencia / alertas de Protección Civil. AEMET avisa de DANA, calor y frío.', '/preparate/comunicaciones/', 'Guía de comunicaciones'),
  task('a-nr', 1, 'Anota los teléfonos de emergencia (112 y los de tu comunidad)', 'También en papel: el móvil puede fallar. 112 en toda España y la UE.', '/telefonos-de-emergencia/', 'Teléfonos de emergencia'),
  task('a-absperr', 1, 'Localiza llaves y cuadros: agua, gas y luz', 'Saber dónde están y cómo se cortan. Si alquilas, pregunta a la administración de fincas.'),
  task('a-doks', 1, 'Copia y escanea DNI, pólizas, contratos y cartilla de vacunación', 'Copias en la carpeta estanca; escaneos cifrados.', '/preparate/documentos-y-dinero/', 'Guía de documentos y dinero'),
  task('a-apotheke', 1, 'Revisa el botiquín: caducidades', 'Una vez al año, por ejemplo al cambiar la hora en octubre.'),
  task('a-kuehl', 1, 'Plan para nevera y congelador si hay apagón', 'Mantén las puertas cerradas; come primero lo que se estropea. Ver el playbook de apagón.', '/playbook/apagon/', 'Playbook de apagón'),
  task('a-treff', 2, 'Acuerda un punto de encuentro y un plan familiar', '¿Dónde nos vemos si no hay cobertura? Incluye un segundo punto fuera del barrio.', '/empieza-aqui/kit-72-horas/', 'El kit de 72 horas'),
  task('a-nachbarn', 2, 'Conoce a tus vecinos y acuerda ayuda mutua', 'Sobre todo con mayores y personas dependientes. Los vecinos son tu primera ayuda.'),
  task('a-kurs', 2, 'Haz un curso de primeros auxilios (Cruz Roja, DYA, SAMUR)', 'Repite cada 2 años. Hay cursos presenciales en casi todas las ciudades.'),
  task('a-rot', 2, 'Rota la reserva: lo más antiguo, primero (FIFO)', 'Consume lo que caduca antes y coloca lo nuevo detrás. Un recordatorio en el calendario cada 6 meses.'),
  task('a-versich', 2, 'Revisa el seguro de hogar (agua, inundación, DANA)', 'Muchas pólizas no cubren inundación o lo hacen con límites. Léelo antes de que llueva.', '/playbook/dana-inundacion/', 'Playbook DANA e inundación'),
  task('a-heiz', 2, 'Calefacción sin luz: qué funciona y qué no', 'Calderas de gas, gasóleo y aerotermia suelen necesitar electricidad. Busca una alternativa de calor.', '/playbook/ola-de-frio/', 'Playbook de ola de frío'),
  task('a-balkon', 2, 'Si tienes placas o un kit de balcón: ¿funciona en isla?', 'Sin red, la mayoría de inversores se apagan. Solo hay luz con batería y toma de emergencia.', '/preparate/energia-y-luz/', 'Guía de energía y luz'),
  task('a-flucht', 2, 'Ensaya una vez la salida y la mochila', 'Prueba de 10 minutos: mochila, papeles, mascotas, cierra el piso.'),
  task('a-medis14', 2, 'Medicación crónica: habla de una reserva de 14 días', 'Con tu centro de salud o la farmacia; no todos los fármacos se pueden acumular.'),
  task('a-gemein', 3, 'Crea red en el vecindario (reservas y plan común)', 'Un acuerdo entre vecinos aguanta más que una estantería llena.'),
  task('a-jahr', 3, 'Plan anual de rotación, pruebas y mantenimiento', 'Cada trimestre: radios, pilas, cargar la estación, probar el hornillo, limpiar el filtro.'),
  task('a-funk', 3, 'Practica PMR446 con tu pareja; valora la licencia de radioaficionado', 'Mide el alcance y fija un canal.'),
  task('a-verteilt', 3, 'Reparte la reserva en varios sitios (casa, trastero, coche, familia)', 'Una gotera o un incendio no pueden llevárselo todo.'),
  task('a-solar', 3, 'Prueba la carga solar: estación + placa', 'Antes de que haga falta: orientación, tiempo de carga y conectores.'),
];

/**
 * Auditoría de calidad (17/12/2026): sin enlaces de afiliado a búsquedas de súper, droguería o farmacia
 * (agua embotellada, alimentos básicos, higiene, bebé, pienso, medicamentos): se compran en la tienda de siempre.
 * Y donde ya hay un ASIN verificado en amazon.es en esta web, se enlaza la ficha (/dp/) en lugar de la búsqueda.
 */
const SIN_AFILIADO = new Set([
  'w-fl', 'w-tier',
  'f-nudeln', 'f-reis', 'f-haferfl', 'f-knaecke', 'f-zwieback', 'f-gemuese', 'f-huelsen', 'f-tomaten', 'f-obst', 'f-trocken', 'f-nuesse', 'f-apfelmus',
  'f-hmilch', 'f-kaese', 'f-milchpulver', 'f-fisch', 'f-fleisch', 'f-wurst', 'f-oel', 'f-erdnuss', 'f-salz', 'f-honig', 'f-bruehe', 'f-kaffee', 'f-schoko', 'f-fertig', 'f-vitamin',
  'b-milch', 'b-brei', 'b-wind', 'b-tuecher', 'b-creme',
  'h-klo', 'h-tuecher', 'h-seife', 'h-desinf', 'h-zahn', 'h-damen', 'h-muell', 'h-reiniger', 'h-waschmittel',
  'g-elektro', 'g-wunde', 'g-zecke',
  'k-alu', 'k-geschirr',
  't-hund', 't-katze', 't-streu', 't-kot',
  // Ola 4 (17/12): sin afiliado en genéricos sin ficha verificada (ropa, papelería, farmacia, mascota, bricolaje genérico)
  'f-gefroren', 'f-langzeit', 'f-vakuum', 'b-flasche', 'h-notklo', 'h-schuessel', 'g-aug', 'g-kurs', 'g-tourni', 'g-nahtstr',
  'l-solar', 's-gen', 's-kanister', 'i-karte', 'i-antenne', 'k-holz', 'wo-thermo', 'wo-hand', 'wo-fenster', 'wo-zelt',
  'si-cord', 'd-mappe', 'd-tresor2', 'r-filterrs', 'ki-spiel', 't-box', 't-napf', 't-apo', 't-chip',
]);
const ASIN_VERIFICADO: Record<string, string> = {
  'l-stirn': 'B09X9PHB9W', 'l-aa': 'B093C9B1HK', 'si-co': 'B0D66LK5NP', 'si-multi': 'B000IAZDEU', 'si-loesch': 'B0CBKBSJLL', 'si-pfeife': 'B00FOJRF64', 'si-tape': 'B002ZXV57C',
  'i-radio': 'B0BMPNPTZR', 'i-pmr': 'B06WP384DF', 'k-gas': 'B08P2WXGZL', 'k-kartusche': 'B09J7Y4PPW', 'k-dose': 'B0086UDNPU',
  'g-kasten': 'B0BDGCLB3C', 'g-thermo': 'B003X5WLVU', 'g-ffp2': 'B09HZNPXFX', 'g-decke': 'B0CZHCXPH4', 'h-handsch': 'B07TG89CCW',
  's-auto': 'B0CZ7BL16W', 'd-tresor': 'B0DPHT6M99',
  // Ola 4 (17/12): fichas comprobadas hoy en amazon.es
  'w-tabs': 'B006QJN2OA', 'w-fass': 'B0FJVXYFHJ', 'f-notration': 'B0014EL48S', 'b-thermo': 'B0GGDQ6PWS', 'h-eimer': 'B01L1WXZVQ', 'g-auto': 'B0BDGCLB3C',
  'l-laterne': 'B07Y3XG9LM', 'l-aaa': 'B094YMYM5G', 'l-streich': 'B0DY7ZBYX7', 'l-akku': 'B00KQ2L9NY', 'l-kurbel': 'B0BMPNPTZR', 'l-knick': 'B07SJ7H6Q5', 'l-reserve': 'B084P89TPL',
  's-kabel': 'B09LPXJ3RX', 's-usv': 'B081TJ3X7Q', 's-ps2': 'B0BFQD5RMJ', 's-solar': 'B0FH24GTBX', 'i-welt': 'B077Z2P28F',
  'k-thermo': 'B0GGDQ6PWS', 'k-topf': 'B0DRYQZ85N', 'k-spiritus': 'B000LN7HUC', 'k-esbit': 'B082YMQHL6',
  'wo-decke': 'B0G6JRFK3G', 'wo-ventil': 'B0992KV5SK', 'wo-schlaf': 'B0BTP9MKMK', 'si-rauch': 'B008YU1BDS', 'si-feuer': 'B0D2RLGQL4', 'si-handsch': 'B09NF2DPXM', 'si-schutz': 'B013KOHPVE',
  'd-usb': 'B07L9KWG5V', 'r-ruck': 'B0CQ5FYZY3', 'r-kind': 'B0F99GF4L8', 'r-flasche': 'B08PG3GMQ8', 'r-poncho': 'B07SRJ2VSQ', 'r-kompass': 'B00F1CW1U4', 'ki-kuschel': 'B08VHPXZPJ',
};
for (const it of ITEMS) {
  if (SIN_AFILIADO.has(it.id)) { delete it.query; delete it.asin; }
  else if (ASIN_VERIFICADO[it.id] && !it.asin) it.asin = ASIN_VERIFICADO[it.id];
}

export function ctxOf(s: State): Ctx {
  const P = s.A + s.K + s.B;
  return { ...s, P, F: s.A + 0.7 * s.K, T: s.D };
}
export interface Row { item: Item; n: number; label: string }
function fmtN(n: number) { return n.toLocaleString('es-ES'); }
export function rows(s: State): Row[] {
  const x = ctxOf(s);
  const out: Row[] = [];
  const hasBar3 = s.lv >= 3, hasBar2 = s.lv >= 2;
  for (const it of ITEMS) {
    if (it.lv > s.lv) continue;
    if (it.show && !it.show(x)) continue;
    if (it.id === 'd-bar' && hasBar2) continue;
    if (it.id === 'd-bar2' && hasBar3) continue;
    if (it.id === 'i-kontakt') { out.push({ item: it, n: x.A + x.K, label: `${x.A + x.K} tarjetas` }); continue; }
    if (it.fixed === 1) { out.push({ item: it, n: 1, label: '' }); continue; }
    if (it.fixed === 0 && !it.eur) { out.push({ item: it, n: 1, label: 'por persona' }); continue; }
    if (x.P === 0 && !it.eur) { /* sin personas: solo mascotas o fijos */ }
    let n = it.q(x);
    if (!(n > 0)) continue;
    if (it.eur) { out.push({ item: it, n, label: `${fmtN(Math.round(n))} €` }); continue; }
    n = Math.ceil(n - 1e-9);
    const u = it.u ?? ['ud.', 'ud.'];
    const extra = it.id === 'w-fl' ? ` (≈ ${Math.ceil(n / 6)} packs de 6)` : '';
    out.push({ item: it, n, label: `${fmtN(n)} ${n === 1 ? u[0] : u[1]}${extra}` });
  }
  return out;
}

export interface Summary { water: number; kcal: number; kg: number; items: number; dayLabel: string }
export function summarize(s: State, rs: Row[]): Summary {
  let water = 0, kg = 0, items = 0;
  for (const r of rs) {
    if (r.item.cat !== 'aufgaben' && !r.item.eur) items++;
    if (r.item.l) water += r.item.l * r.n;
    if (r.item.kg) kg += r.item.kg * r.n;
  }
  const kcal = Math.round((s.A * 2200 + s.K * 1540) * s.D);
  return { water: Math.round(water), kcal, kg: Math.round(kg), items, dayLabel: `${s.D} día${s.D === 1 ? '' : 's'}` };
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** HTML de una categoría (build y navegador). */
export function renderRows(rs: Row[], cat: string, checked: Record<string, boolean> = {}): string {
  return rs.filter((r) => r.item.cat === cat).map((r) => {
    const it = r.item;
    const on = !!checked[it.id];
    const href = it.asin ? amazonAsinUrl(it.asin) : it.query ? amazonSearchUrl(it.query) : '';
    const link = href
      ? `<a class="rz-buy" href="${esc(href)}" target="_blank" rel="${AFFILIATE.rel}">Ver en Amazon<span class="rz-ad">Afiliado*</span></a>`
      : it.href ? `<a class="rz-buy rz-buy--int" href="${esc(it.href)}">${esc(it.hrefLabel ?? 'Saber más')}</a>` : '';
    const qty = r.label ? `<span class="rz-qty">${esc(r.label)}</span>` : '';
    return `<li class="rz-row${on ? ' is-done' : ''}" data-id="${it.id}"><label class="rz-chk"><input type="checkbox" data-chk="${it.id}"${on ? ' checked' : ''}><span class="rz-box" aria-hidden="true"></span><span class="rz-txt"><span class="rz-name">${esc(it.name)}</span>${it.note ? `<span class="rz-note">${esc(it.note)}</span>` : ''}</span></label><div class="rz-side">${qty}${link}</div></li>`;
  }).join('');
}

/** Texto para copiar o imprimir. */
export function toText(s: State, rs: Row[], checked: Record<string, boolean>): string {
  const lv = LEVELS.find((l) => l.id === s.lv)!;
  const head = [`Lista de la compra · reserva de emergencia (Modo Refugio)`, `${s.A} adultos, ${s.K} niños, ${s.B} bebés, ${s.H} perros, ${s.C} gatos · ${s.D} días · Nivel: ${lv.name}`, ''];
  const body: string[] = [];
  for (const cat of CATS) {
    const list = rs.filter((r) => r.item.cat === cat.id);
    if (!list.length) continue;
    body.push(cat.name.toUpperCase());
    for (const r of list) body.push(`${checked[r.item.id] ? '[x]' : '[ ]'} ${r.label ? r.label + ' · ' : ''}${r.item.name}`);
    body.push('');
  }
  body.push('modorefugio.com/calculadora/');
  return head.concat(body).join('\n');
}
