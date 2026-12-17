/**
 * Catálogo de productos recomendados.
 * Reglas: solo especificaciones publicadas por el fabricante (ver `fuente`) y NUNCA precios
 * (Amazon prohíbe mostrar precios estáticos). Si hay `asin` verificado en amazon.es,
 * el enlace va a /dp/ASIN?tag=…; si no, se mantiene la búsqueda con el tag.
 */
export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  tipo: string;
  nivel: 'basico' | 'avanzado';
  resumen: string;
  specs: [string, string][];
  pros: string[];
  contras: string[];
  idealPara: string;
  amazonQuery: string;
  asin?: string;
  fuente: string;
  destacado?: string; // etiqueta corta: "Para empezar", etc.
}

export const PRODUCTOS: Producto[] = [
  // ---------- Estaciones de energía ----------
  {
    id: 'ecoflow-river-2', nombre: 'EcoFlow RIVER 2', marca: 'EcoFlow', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'La más ligera del grupo. Carga completa en enchufe en unos 60 minutos según el fabricante: ideal para recargarla en cuanto vuelve la luz.',
    specs: [['Capacidad', '256 Wh'], ['Salida AC', '300 W (X-Boost 600 W)'], ['Batería', 'LiFePO4'], ['Entrada solar', 'hasta 110 W'], ['Peso', '3,5 kg']],
    pros: ['Carga muy rápida desde la red', 'Química LiFePO4 de larga vida', 'Ligera y compacta'],
    contras: ['300 W no mueven una nevera con arranque exigente', '256 Wh dan para router y móviles, no para cocinar'],
    idealPara: 'Router, móviles, luces LED y un portátil durante un apagón de un día.',
    amazonQuery: 'EcoFlow RIVER 2 256Wh', asin: 'B0BFQC1CNQ', fuente: 'https://www.ecoflow.com/es/river-2-portable-power-station', destacado: 'Para empezar',
  },
  {
    id: 'bluetti-eb3a', nombre: 'BLUETTI EB3A', marca: 'BLUETTI', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'Capacidad parecida a la RIVER 2 pero con el doble de potencia de salida continua y más entrada solar.',
    specs: [['Capacidad', '268 Wh'], ['Salida AC', '600 W'], ['Batería', 'LiFePO4'], ['Entrada solar', 'hasta 200 W'], ['Peso', '4,6 kg']],
    pros: ['600 W continuos: más margen con aparatos de cocina pequeños', 'Admite paneles de 200 W'],
    contras: ['Algo más pesada', 'La capacidad sigue siendo de gama pequeña'],
    idealPara: 'Quien quiere poca capacidad pero algo de potencia (un hervidor pequeño, una batidora, herramientas).',
    amazonQuery: 'BLUETTI EB3A', fuente: 'https://versus.com/es/bluetti-eb3a-vs-ecoflow-river-2', destacado: 'Más potencia en tamaño pequeño',
  },
  {
    id: 'jackery-explorer-300-plus', nombre: 'Jackery Explorer 300 Plus', marca: 'Jackery', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'La de mayor capacidad entre las compactas de 300 W, con batería LiFePO4.',
    specs: [['Capacidad', '288 Wh'], ['Salida AC', '300 W (pico 600 W)'], ['Batería', 'LiFePO4'], ['Entrada solar', 'hasta 100 W'], ['Peso', '3,75 kg']],
    pros: ['Un poco más de capacidad que sus rivales', 'Formato muy compacto'],
    contras: ['Entrada solar limitada a 100 W', 'Solo 300 W continuos'],
    idealPara: 'Mantener comunicaciones y luz el máximo tiempo posible con un solo aparato pequeño.',
    amazonQuery: 'Jackery Explorer 300 Plus', fuente: 'https://wattlong.com/models/',
  },
  {
    id: 'bluetti-elite-30-v2', nombre: 'BLUETTI Elite 30 V2', marca: 'BLUETTI', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'Relevo del EB3A en la gama pequeña de BLUETTI: 288 Wh con 600 W continuos, el doble de potencia que la mayoría de estaciones de su tamaño, y modo SAI para el router.',
    specs: [['Capacidad', '288 Wh'], ['Salida AC', '600 W (Power Lifting 1.500 W)'], ['Batería', 'LiFePO4 (más de 3.000 ciclos)'], ['Recarga', '0-80 % en 45 min en enchufe'], ['SAI', 'conmutación en 10 ms'], ['Peso', '4,3 kg']],
    pros: ['600 W continuos en solo 4,3 kg', 'Modo SAI: el router no se apaga cuando cae la luz', 'Recarga muy rápida en cuanto vuelve la corriente'],
    contras: ['288 Wh siguen siendo gama pequeña', 'Power Lifting solo sirve para resistencias (hervidor, tostadora), con potencia reducida'],
    idealPara: 'Piso en ciudad que quiere algo de potencia: router en modo SAI, portátil y un hervidor pequeño a ratos.',
    amazonQuery: 'BLUETTI Elite 30 V2 288Wh', asin: 'B0F9FN228S', fuente: 'https://www.amazon.es/dp/B0F9FN228S', destacado: 'Más potencia en tamaño pequeño',
  },
  {
    id: 'jackery-explorer-240-v2', nombre: 'Jackery Explorer 240 v2', marca: 'Jackery', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'La más ligera de la comparativa: 256 Wh LiFePO4 en 3,6 kg, con USB-C de 100 W para cargar un portátil sin pasar por el inversor.',
    specs: [['Capacidad', '256 Wh'], ['Salida AC', '300 W (pico 600 W)'], ['Batería', 'LiFePO4 (80 % tras 3.000 ciclos)'], ['USB-C', '100 W bidireccional'], ['Solar', 'paneles de 100 W (carga en unas 3 h)'], ['Peso', '3,6 kg']],
    pros: ['Muy ligera: cabe en el maletero o en un armario', 'USB-C de 100 W, más eficiente que el enchufe para portátiles', 'Carga completa en 1 h con el modo de emergencia de la app'],
    contras: ['Solo 300 W continuos en el enchufe', 'SAI de 20 ms, algo más lento que el de sus rivales'],
    idealPara: 'Coche, caravana o mochila de 72 h: móviles, portátil, luces LED y radio con el menor peso posible.',
    amazonQuery: 'Jackery Explorer 240 v2', asin: 'B0CYLP7M8P', fuente: 'https://www.amazon.es/dp/B0CYLP7M8P', destacado: 'La más ligera',
  },
  {
    id: 'katadyn-micropur-forte', nombre: 'Katadyn Micropur Forte (100 pastillas)', marca: 'Katadyn', tipo: 'Pastillas potabilizadoras', nivel: 'basico',
    resumen: 'El complemento químico del filtro: desinfectan también virus, que los filtros de fibra hueca no retienen. Una pastilla trata un litro de agua clara.',
    specs: [['Dosis', '1 pastilla = 1 L'], ['Tiempo de contacto', '30 min bacterias y virus · 2 h Giardia (agua clara)'], ['Principio activo', 'Iones de plata y cloro'], ['Caducidad', '5 años'], ['Envase', '100 pastillas (100 L)']],
    pros: ['Actúan también contra virus', 'Ligeras y sin mantenimiento: ideales para guardar en el kit', 'Cinco años de caducidad'],
    contras: ['Hay que esperar 30 min (2 h si te preocupa la Giardia)', 'No eliminan turbidez ni químicos: filtra antes si el agua está turbia', 'Dejan algo de sabor a cloro'],
    idealPara: 'Desinfectar agua dudosa tras una DANA o un corte de agua, y complementar el filtro portátil contra virus.',
    amazonQuery: 'Katadyn Micropur Forte pastillas', asin: 'B006QJN2OA', fuente: 'https://www.amazon.es/dp/B006QJN2OA', destacado: 'Contra virus',
  },
  {
    id: 'ledlenser-ml6-warm', nombre: 'Ledlenser ML6 Warm Light', marca: 'Ledlenser', tipo: 'Farol LED recargable', nivel: 'basico',
    resumen: 'Un farol para iluminar una habitación entera sin deslumbrar: luz cálida, hasta 240 horas en modo mínimo y función de powerbank para el móvil.',
    specs: [['Potencia', '750 lm (luz cálida)'], ['Autonomía', 'hasta 240 h en modo mínimo'], ['Batería', 'Li-ion 18650 recargable por USB'], ['Extras', 'Powerbank USB, luz roja, imán y gancho'], ['Peso', '280 g']],
    pros: ['Ilumina toda la estancia sin deslumbrar', 'Imán y gancho: se cuelga de la campana o de una lámpara', 'Hace de powerbank para el móvil'],
    contras: ['No acepta pilas comunes, solo su batería 18650', 'Más caro que un farol de camping genérico'],
    idealPara: 'Luz de ambiente para el salón o la cocina durante un apagón: cenar, jugar con los niños o cuidar de alguien.',
    amazonQuery: 'Ledlenser ML6 Warm Light', asin: 'B07Y3XG9LM', fuente: 'https://www.amazon.es/dp/B07Y3XG9LM', destacado: 'Luz de ambiente',
  },
  {
    id: 'ecoflow-river-2-pro', nombre: 'EcoFlow RIVER 2 Pro', marca: 'EcoFlow', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'El salto de gama: casi tres veces la capacidad de la RIVER 2 sin pasar a equipos de 12 kg.',
    specs: [['Capacidad', '768 Wh'], ['Salida AC', '800 W (X-Boost 1.600 W)'], ['Batería', 'LiFePO4'], ['Entrada solar', 'hasta 220 W'], ['Peso', '8,25 kg']],
    pros: ['Capacidad para un fin de semana de consumos básicos', 'Todavía transportable con una mano'],
    contras: ['Más cara y pesada', 'X-Boost reduce la potencia real del aparato conectado'],
    idealPara: 'Hogares que quieren cubrir nevera a ratos, comunicaciones y luz durante 1-2 días.',
    amazonQuery: 'EcoFlow RIVER 2 Pro 768Wh', asin: 'B0BFQD5RMJ', fuente: 'https://www.ecoflow.com/es/river-2-portable-power-station',
  },
  {
    id: 'jackery-explorer-1000-v2', nombre: 'Jackery Explorer 1000 v2', marca: 'Jackery', tipo: 'Estación de energía portátil', nivel: 'avanzado',
    resumen: 'Clase de 1 kWh con batería LiFePO4: la opción para mantener nevera a ratos, teletrabajo y comunicaciones durante apagones largos. Carga completa en enchufe en unas 1,7 horas (1 hora en modo de carga de emergencia desde la app).',
    specs: [['Capacidad', '1.070 Wh (ficha europea de Jackery)'], ['Salida AC', '1.500 W a 230 V/50 Hz (pico 3.000 W)'], ['Batería', 'LiFePO4 (70 % tras 4.000 ciclos)'], ['Entrada solar', 'hasta 400 W (2 × 200 W)'], ['Peso', '≈ 10,8 kg']],
    pros: ['En torno a 1 kWh de capacidad', '1.500 W de onda senoidal pura: mueve nevera, microondas pequeño o cafetera', 'Carga rápida desde la red (1,7 h; 1 h en modo emergencia)', 'Garantía de hasta 5 años registrándola'],
    contras: ['Pesa casi 11 kg', 'Entrada solar limitada a 400 W', 'Inversión alta: solo compensa si sabes qué vas a alimentar'],
    idealPara: 'Apagones largos con nevera, teletrabajo crítico y hogares con equipos médicos (confirma antes con el fabricante del aparato).',
    amazonQuery: 'Jackery Explorer 1000 v2', asin: 'B0DB1T34X5', fuente: 'https://helpcenter.eu.jackery.com/hc/de/articles/52683026571291-Explorer-1000-V2-Grundlegende-Informationen', destacado: 'Para apagones largos',
  },
  // ---------- Radios ----------
  {
    id: 'midland-er300', nombre: 'Midland ER300', marca: 'Midland', tipo: 'Radio de emergencia', nivel: 'basico',
    resumen: 'Radio AM/FM europea con dinamo, panel solar, USB y opción de pilas AA: cuatro formas de tener energía.',
    specs: [['Bandas', 'AM 531-1629 kHz · FM 87,5-108 MHz'], ['Batería', 'Li-ion 2.200 mAh o 6 pilas AA'], ['Carga', 'Manivela, solar, USB'], ['Extras', 'Linterna LED, SOS, powerbank'], ['Peso', '470 g']],
    pros: ['Funciona con pilas AA normales si todo lo demás falla', 'Pensada para el mercado europeo', 'Puede dar algo de carga al móvil'],
    contras: ['Sin onda corta', 'La manivela da poca carga por minuto (es normal en todas)'],
    idealPara: 'El kit básico de cualquier casa en España.',
    amazonQuery: 'Midland ER300 radio emergencia', asin: 'B00SXA05QI', fuente: 'https://support.midlandeurope.com/media/manual/c/9/d/6/c9d6f5fbf891d741b0e6db652064edcad6ddab15_MANUAL_ER300.pdf', destacado: 'Fácil de encontrar en España',
  },
  {
    id: 'sangean-mmr-88', nombre: 'Sangean MMR-88 DAB', marca: 'Sangean', tipo: 'Radio de emergencia', nivel: 'basico',
    resumen: 'La versión europea con DAB+ y FM: compacta, con manivela, panel solar y linterna SOS.',
    specs: [['Bandas', 'DAB+ · FM'], ['Batería', 'Li-ion integrada de 850 mAh'], ['Carga', 'Manivela, solar y USB'], ['Extras', 'Linterna SOS y salida USB']],
    pros: ['Construcción resistente', 'Recibe DAB+ (útil en España y buena parte de Europa)', 'Linterna y sirena'],
    contras: ['Batería pequeña para cargar el móvil', 'No admite pilas AA'],
    idealPara: 'Mochila de evacuación y quien prioriza tamaño y robustez.',
    amazonQuery: 'Sangean MMR-88 DAB', asin: 'B071R3SGZQ', fuente: 'https://us.sangean.com/es/product/mmr-88-fcc-yellow',
  },
  {
    id: 'kaito-ka500', nombre: 'Kaito KA500 Voyager', marca: 'Kaito', tipo: 'Radio de emergencia', nivel: 'avanzado',
    resumen: 'La más completa: añade dos bandas de onda corta para escuchar emisoras internacionales cuando lo local falla.',
    specs: [['Bandas', 'AM · FM · SW1 3,2-8 MHz · SW2 9-22 MHz · WX'], ['Energía', 'NiMH, manivela, solar, 3 AA, USB'], ['Autonomía', 'unas 30 h'], ['Peso', 'unos 770 g (1,7 lb)']],
    pros: ['Onda corta: información aunque caigan emisoras nacionales', 'Cinco fuentes de energía', 'Gran autonomía'],
    contras: ['Sintonía analógica', 'Grande y pesada para una mochila'],
    idealPara: 'El prepper que quiere escuchar onda corta y tener redundancia total.',
    amazonQuery: 'Kaito KA500 radio', asin: 'B007VTQOZI', fuente: 'https://deal.ai/compare/kaito-ka500-vs-eton-frx3', destacado: 'Para avanzados',
  },
  {
    id: 'eton-frx3', nombre: 'Eton FRX3', marca: 'Eton', tipo: 'Radio de emergencia', nivel: 'basico',
    resumen: 'Clásica radio de emergencia con batería 18650 de 2.600 mAh, suficiente para dar una carga parcial al móvil.',
    specs: [['Bandas', 'AM · FM (y WX, solo útil en EE. UU.)'], ['Batería', '18650 de 2.600 mAh'], ['Autonomía', 'unas 12 h'], ['Carga', 'Manivela, solar, USB']],
    pros: ['Batería mayor para cargar el móvil', 'Pantalla digital con búsqueda automática'],
    contras: ['Sin certificación de resistencia al agua', 'Batería no reemplazable por el usuario'],
    idealPara: 'Quien quiere radio y algo de reserva de carga para el teléfono.',
    amazonQuery: 'Eton FRX3 radio', fuente: 'https://deal.ai/compare/kaito-ka500-vs-eton-frx3',
  },
  // ---------- Frontales ----------
  {
    id: 'petzl-actik-core', nombre: 'Petzl ACTIK CORE', marca: 'Petzl', tipo: 'Linterna frontal', nivel: 'basico',
    resumen: 'Recargable (batería CORE incluida) y compatible con 3 pilas AAA: no te deja tirado si no hay forma de cargar.',
    specs: [['Potencia', '625 lm (450 lm con AAA)'], ['Batería', 'CORE 1.250 mAh o 3 AAA'], ['Autonomía', '100 h a 7 lm · 2 h a máxima'], ['Estanqueidad', 'IPX4'], ['Peso', '88 g']],
    pros: ['Sistema híbrido batería/pilas', 'Luz roja para no deslumbrar', 'Muy buena autonomía en modo bajo'],
    contras: ['Cable de carga no incluido', 'Precio superior a frontales de pilas'],
    idealPara: 'La frontal de casa y de la mochila de evacuación.',
    amazonQuery: 'Petzl Actik Core', asin: 'B09X9PHB9W', fuente: 'https://www.petzl.com/es/es/sport/productos/linternas-frontales-multisport/actik-core/ACTIK-CORE_SPO_a2mTx000000o12YIAQ.html', destacado: 'Buena para casi todo',
  },
  {
    id: 'bd-spot-400', nombre: 'Black Diamond Spot 400', marca: 'Black Diamond', tipo: 'Linterna frontal', nivel: 'basico',
    resumen: 'Frontal de pilas AAA, sumergible (IPX8). Sencilla y fiable para guardar en el kit.',
    specs: [['Potencia', '400 lm'], ['Energía', '3 AAA (o batería BD 1500 aparte)'], ['Estanqueidad', 'IPX8'], ['Luz roja', 'Sí, con bloqueo']],
    pros: ['Resistente al agua de verdad', 'Funciona con pilas comunes', 'Bloqueo para que no se encienda en la mochila'],
    contras: ['Con pilas alcalinas pierde brillo según se gastan'],
    idealPara: 'Kits que se guardan mucho tiempo: pon pilas de litio y olvídate.',
    amazonQuery: 'Black Diamond Spot 400 frontal', asin: 'B09NQL4S1L', fuente: 'https://peakgearguide.com/es/mejor-equipo/linternas-frontales', destacado: 'Buena relación calidad-precio',
  },
  {
    id: 'ledlenser-mh5', nombre: 'Ledlenser MH5', marca: 'Ledlenser', tipo: 'Linterna frontal', nivel: 'basico',
    resumen: 'Cabezal desmontable que también sirve como linterna de mano, con batería 14500 o una pila AA.',
    specs: [['Potencia', '400 lm · alcance 180 m'], ['Autonomía', '4 h alta · 35 h baja'], ['Energía', 'Li-ion 750 mAh o 1 AA'], ['Protección', 'IP54'], ['Peso', '94 g']],
    pros: ['Foco ajustable', 'Usa una sola pila AA si se agota', 'Sirve de linterna de mano'],
    contras: ['Cable magnético propio'],
    idealPara: 'Quien quiere un único aparato para cabeza y mano.',
    amazonQuery: 'Ledlenser MH5', asin: 'B084P89TPL', fuente: 'https://ledlenser.co.uk/products/mh5',
  },
  // ---------- Agua ----------
  {
    id: 'helguefer-bg20', nombre: 'Bidón alimentario 20 L con grifo (Helguefer)', marca: 'Plásticos Helguefer', tipo: 'Almacenaje de agua', nivel: 'basico',
    resumen: 'Bidón de polietileno alimentario, apilable y con grifo: la forma más barata de guardar agua en cantidad.',
    specs: [['Capacidad', '20 L'], ['Material', 'HDPE apto para uso alimentario'], ['Boca', '63 mm'], ['Medidas', '298 × 365 × 255 mm']],
    pros: ['Apilable', 'Grifo para servir sin derramar', 'Fabricación española'],
    contras: ['Lleno pesa más de 20 kg: no es para transportar'],
    idealPara: 'Reserva de agua en casa (agua de grifo rotada cada 6 meses).',
    amazonQuery: 'bidon 20 litros grifo alimentario Helguefer', asin: 'B01M22FS00', fuente: 'https://www.amazon.es/dp/B01M22FS00', destacado: 'Para la reserva de casa',
  },
  {
    id: 'reliance-aqua-tainer', nombre: 'Reliance Aqua-Tainer 26,5 L', marca: 'Reliance', tipo: 'Almacenaje de agua', nivel: 'basico',
    resumen: 'Bidón rígido con grifo y respiradero, un clásico de los kits norteamericanos.',
    specs: [['Capacidad', '26,5 L'], ['Material', 'Libre de BPA'], ['Medidas', '29 × 29 × 40 cm'], ['Apilable', 'Sí']],
    pros: ['Grifo reversible que se guarda dentro', 'Muy robusto'],
    contras: ['Lleno pesa unos 27 kg'],
    idealPara: 'Despensa de agua de 1-2 semanas.',
    amazonQuery: 'Reliance Aqua-Tainer 26 litros', fuente: 'https://ferrehogar.es/p/reliance-aqua-tainer-bidon-26-5-litros-con-llave-para-agua-potable-00941003',
  },
  {
    id: 'datrex-agua', nombre: 'Datrex agua de emergencia (bolsas de 125 ml)', marca: 'Datrex', tipo: 'Agua envasada de larga duración', nivel: 'avanzado',
    resumen: 'Agua purificada en bolsitas selladas de 125 ml con 5 años de vida útil: para mochila y coche, no para la reserva de casa.',
    specs: [['Formato', 'Bolsas de 125 ml'], ['Vida útil', '5 años (fabricante)'], ['Caja', '64 bolsas (DX1000W)']],
    pros: ['No hay que rotarla cada pocos meses', 'Plana y ligera para mochilas'],
    contras: ['Coste por litro muy superior al agua embotellada'],
    idealPara: 'Mochila de evacuación y maletero del coche.',
    amazonQuery: 'Datrex agua emergencia 125 ml', asin: 'B00ANY4EXM', fuente: 'https://tormag.mx/comida-y-agua-de-emergencia',
  },
  // ---------- Filtros ----------
  {
    id: 'sawyer-mini', nombre: 'Sawyer Mini', marca: 'Sawyer', tipo: 'Filtro de agua portátil', nivel: 'avanzado',
    resumen: 'Filtro de membrana de fibra hueca de 0,1 micras, reutilizable mediante retrolavado con la jeringa incluida.',
    specs: [['Poro', '0,1 µm'], ['Vida útil', 'hasta ~378.000 L (fabricante)'], ['Incluye', 'Bolsa, pajita y jeringa de limpieza']],
    pros: ['Ligerísimo', 'Se rosca a botellas comunes', 'Vida útil enorme si se limpia'],
    contras: ['No elimina virus ni químicos', 'Se daña si se congela con agua dentro'],
    idealPara: 'Mochila de evacuación y senderismo.',
    amazonQuery: 'Sawyer Mini filtro agua', asin: 'B000FAGUKO', fuente: 'https://www.sawyer.com.co/sp128.html', destacado: 'Para la mochila',
  },
  {
    id: 'katadyn-befree', nombre: 'Katadyn BeFree AC 1 L', marca: 'Katadyn', tipo: 'Filtro de agua portátil', nivel: 'avanzado',
    resumen: 'Botella blanda de 1 L con membrana de 0,1 micras y filtro de carbón activado; caudal alto y se limpia agitando.',
    specs: [['Poro', '0,1 µm'], ['Vida útil', 'hasta 1.000 L según calidad del agua'], ['Formato', 'Botella plegable de 1 L con carbón activado'], ['Peso', '76 g']],
    pros: ['Caudal rápido', 'Plegada ocupa casi nada', 'El carbón mejora el sabor'],
    contras: ['Vida útil menor que Sawyer', 'No elimina virus'],
    idealPara: 'Beber directamente en ruta durante una evacuación.',
    amazonQuery: 'Katadyn BeFree AC 1L', asin: 'B0DT9J7MBC', fuente: 'https://www.katadyngroup.com/Downloads/katadyn/manuals/filters/current/Manual%20BeFree_EU_es.pdf',
  },
  {
    id: 'lifestraw-personal', nombre: 'LifeStraw Peak Series Personal', marca: 'LifeStraw', tipo: 'Filtro de agua portátil', nivel: 'basico',
    resumen: 'La pajita filtrante de la serie Peak: sin piezas extra, sin bombeo, pensada como plan B en la mochila.',
    specs: [['Formato', 'Pajita (Peak Series)'], ['Vida útil', 'hasta 5 años (fabricante)'], ['Elimina', 'Bacterias, parásitos y microplásticos (fabricante)']],
    pros: ['Imposible de usar mal', 'Barata y ligera', 'Vida útil larga en la mochila'],
    contras: ['Solo para beber en el momento: no llena botellas', 'No elimina virus ni químicos'],
    idealPara: 'Un plan B barato en cada mochila de la familia.',
    amazonQuery: 'LifeStraw Peak Series Personal', asin: 'B09SBPP9R9', fuente: 'https://supervivencia.tienda/blog/lifestraw-vs-sawyer-vs-katadyn.html',
  },
  // ---------- Powerbanks ----------
  {
    id: 'anker-zolo-20000', nombre: 'Anker Zolo Power Bank 20.000 mAh 30 W', marca: 'Anker', tipo: 'Batería externa', nivel: 'basico',
    resumen: 'Con cable USB-C integrado: no dependes de encontrar el cable en plena oscuridad. Es el modelo actual de 30 W (el de 22,5 W ya no aparece como ficha propia en Amazon.es).',
    specs: [['Capacidad', '20.000 mAh'], ['Salida máx.', '30 W'], ['Puertos', 'Cable USB-C integrado'], ['Peso', '365 g']],
    pros: ['Cable integrado', 'Carga varios móviles completos', 'Puede viajar en avión (menos de 100 Wh)'],
    contras: ['Pesada para el bolsillo'],
    idealPara: 'Tener 3-4 cargas de móvil en cualquier apagón.',
    amazonQuery: 'Anker Zolo power bank 20000 30W cable integrado', asin: 'B0CZ9LH53B', fuente: 'https://www.mrmicro.es/tablets-smartphones/baterias-externas/powerbank-anker-20000-mah-22-5w-con-cable-usb-c-integrado_84439/especificaciones/', destacado: 'Buena para casi todo',
  },
  {
    id: 'redmi-20000-18w', nombre: 'Xiaomi Redmi Power Bank 20.000 mAh 18 W', marca: 'Xiaomi', tipo: 'Batería externa', nivel: 'basico',
    resumen: 'Opción económica y muy extendida con la misma energía nominal (74 Wh).',
    specs: [['Capacidad', '20.000 mAh (74 Wh)'], ['Salida máx.', '18 W'], ['Puertos', '2 USB-A · entrada micro-USB y USB-C']],
    pros: ['Precio ajustado', 'Dos salidas USB-A'],
    contras: ['Carga más lenta', 'Sin salida USB-C'],
    idealPara: 'Segunda batería de la familia o la del coche.',
    amazonQuery: 'Xiaomi Redmi power bank 20000 18W', asin: 'B08861XCML', fuente: 'https://www.mi.com/mx/product/20000mah-redmi-fast-charge-power-bank/specs/', destacado: 'Más económica',
  },
  // ---------- Comida ----------
  {
    id: 'datrex-3600', nombre: 'Datrex ración de emergencia 3.600 kcal', marca: 'Datrex', tipo: 'Comida de emergencia', nivel: 'avanzado',
    resumen: 'Barritas compactas pensadas para balsas salvavidas: no dan sed, no necesitan cocinarse y duran 5 años.',
    specs: [['Energía', '3.600 kcal por paquete'], ['Formato', '18 barritas de 200 kcal'], ['Vida útil', '5 años (fabricante)']],
    pros: ['Calorías densas en poco espacio', 'Aguantan calor del maletero'],
    contras: ['Sabor monótono', 'Solo para emergencia real, no para el día a día'],
    idealPara: 'Mochila de evacuación y coche.',
    amazonQuery: 'Datrex 3600 racion emergencia', asin: 'B0014EL48S', fuente: 'https://www.datrex.com/product/datrex-emergency-food-ration-20-pack-case/', destacado: 'Para la mochila',
  },
  {
    id: 'convar-7', nombre: 'NRG-5 (ración de emergencia 500 g)', marca: 'Katadyn', tipo: 'Comida de emergencia', nivel: 'avanzado',
    resumen: 'Ración de emergencia lista para comer: 9 barritas, 2.380 kcal y una conservación anunciada de hasta 20 años. Es la referencia NRG-5 (la misma familia que a menudo se cita como Convar).',
    specs: [['Formato', '9 barritas en paquete de 500 g'], ['Energía', '2.380 kcal'], ['Conservación', 'hasta 20 años (fabricante)'], ['Dieta', 'Vegana y sin lactosa']],
    pros: ['Pensadas para almacenar y olvidar', 'Se pueden comer sólidas o en papilla'],
    contras: ['Sabor funcional, no de ocio', 'Caras por caloría frente a conservas de supermercado'],
    idealPara: 'El fondo de reserva del prepper avanzado.',
    amazonQuery: 'Katadyn NRG-5 ración emergencia', asin: 'B071DMB8NC', fuente: 'https://www.liofilizado.es/12277-racion-energetica-de-emergencia-20-anos.html',
  },
  // ---------- Detectores de monóxido de carbono ----------
  {
    id: 'xsense-xc01-r', nombre: 'X-Sense XC01-R', marca: 'X-Sense', tipo: 'Detector de monóxido de carbono', nivel: 'basico',
    resumen: 'Detector autónomo con pantalla LCD que muestra la concentración de CO en tiempo real y guarda el valor máximo desde el último reinicio. Sensor electroquímico y pilas reemplazables.',
    specs: [['Sensor', 'Electroquímico (Figaro)'], ['Alarma', '85 dB'], ['Alimentación', 'Batería reemplazable (5 años según el fabricante)'], ['Pantalla', 'LCD con memoria de pico'], ['Norma', 'EN 50291 (certificación TÜV)']],
    pros: ['Pantalla con ppm: ves la lectura sin esperar a la alarma', 'Memoria de valor máximo', 'Funciona en la pared o apoyado en una mesa'],
    contras: ['Hay que cambiar la batería pasados unos años', 'Es un modelo ya con sucesor (XC0C-SR)'],
    idealPara: 'Un dormitorio o un salón con estufa, chimenea o caldera de gas.',
    amazonQuery: 'X-Sense XC01-R detector monóxido de carbono', asin: 'B099ZLQX1G', fuente: 'https://www.amazon.es/dp/B099ZLQX1G', destacado: 'Para empezar',
  },
  {
    id: 'xsense-xc0c-sr', nombre: 'X-Sense XC0C-SR', marca: 'X-Sense', tipo: 'Detector de monóxido de carbono', nivel: 'basico',
    resumen: 'La versión más reciente de X-Sense: vida del sensor de 10 años, dos pilas AA incluidas y pantalla con memoria de valor máximo.',
    specs: [['Sensor', 'Vida útil de 10 años (fabricante)'], ['Alimentación', '2 pilas AA (unos 3 años según el fabricante)'], ['Pantalla', 'Digital con memoria de máximo'], ['Medidas', '75 × 142 × 32 mm'], ['Norma', 'EN 50291']],
    pros: ['Pilas AA comunes que puedes tener en el kit', 'Sensor de 10 años', 'Botones grandes y fáciles de usar con prisa'],
    contras: ['Hay que acordarse de cambiar las pilas'],
    idealPara: 'Quien quiere una sola compra duradera y pilas estándar.',
    amazonQuery: 'X-Sense XC0C-SR detector monóxido de carbono', asin: 'B0D66LK5NP', fuente: 'https://www.amazon.es/dp/B0D66LK5NP', destacado: 'Mejor relación para la mayoría',
  },
  {
    id: 'kidde-10lldco', nombre: 'Kidde 10LLDCO', marca: 'Kidde', tipo: 'Detector de monóxido de carbono', nivel: 'basico',
    resumen: 'Detector con batería de litio sellada para toda su vida útil (10 años) y certificación EN 50291-1:2018. Sin pilas que cambiar.',
    specs: [['Alimentación', 'Litio sellado, 10 años'], ['Alarma', '85 dB a 3 m'], ['Pantalla', 'Digital en ppm con lectura de máximo'], ['Medidas', '119 × 72 × 39 mm'], ['Peso', '160 g'], ['Norma', 'EN 50291-1:2018']],
    pros: ['No hay que cambiar pilas jamás', 'Certificación europea declarada'],
    contras: ['Pocas valoraciones en Amazon.es comparado con los X-Sense', 'Si la batería falla, hay que sustituir todo el aparato'],
    idealPara: 'Quien prefiere colocarlo y olvidarse hasta su fecha de caducidad.',
    amazonQuery: 'Kidde 10LLDCO detector monóxido de carbono', asin: 'B00F351Q6O', fuente: 'https://www.amazon.es/dp/B00F351Q6O',
  },
  // ---------- Regalos (guía Navidad y Reyes) ----------
  {
    id: 'esvyit-calendario-aventura', nombre: 'Calendario de aventura al aire libre, 24 días (Esvyit)', marca: 'Esvyit', tipo: 'Calendario de accesorios outdoor', nivel: 'basico',
    resumen: 'Caja con 24 ventanas y un accesorio de senderismo, ciclismo o acampada en cada una. Según la ficha incluye, entre otros, bastones de trekking plegables, una brújula, gafas y guantes de ciclismo y un calentador de cuello, muchos en color naranja de alta visibilidad. Como regalo de Reyes sirve igual: no hace falta abrir una ventana al día.',
    specs: [['Contenido', '24 accesorios outdoor (según la ficha de Amazon)'], ['Peso', '1,48 kg'], ['Uso', 'Senderismo, ciclismo y acampada'], ['Fabricante', 'Esvyit']],
    pros: ['Muchos detalles útiles para el monte en un solo regalo', 'Incluye brújula y bastones plegables', 'Colores llamativos, fáciles de ver en el campo'],
    contras: ['Pocas valoraciones todavía (producto de temporada)', 'Es un surtido de accesorios básicos: no sustituye a equipo de calidad', 'El contenido exacto puede variar según el lote: revisa la ficha antes de comprar'],
    idealPara: 'Quien sale al monte, en bici o de acampada y disfruta con los regalos con sorpresas.',
    amazonQuery: 'Calendario Adviento 2026 kit supervivencia accesorios senderismo', asin: 'B0HJ26287J', fuente: 'https://www.amazon.es/dp/B0HJ26287J', destacado: 'El regalo con 24 sorpresas',
  },
  {
    id: 'light-my-fire-scout', nombre: 'Light My Fire Pedernal de supervivencia Scout', marca: 'Light My Fire', tipo: 'Pedernal de supervivencia', nivel: 'basico',
    resumen: 'Ferrocerio sueco con percutor y silbato de emergencia en el mango. Funciona mojado y, según el fabricante, da hasta 3.000 encendidos.',
    specs: [['Encendidos', 'Hasta 3.000 (fabricante)'], ['Incluye', 'Percutor de acero inoxidable y silbato'], ['Mango', 'Plástico bioderivado sin BPA'], ['Origen', 'Fabricado en Suecia (según la ficha)']],
    pros: ['Funciona con humedad', 'Silbato de emergencia incluido', 'Pequeño, duradero y barato'],
    contras: ['Hay que practicar para encender fuego con él', 'Solo tiene sentido si se usa en el campo, no en el salón'],
    idealPara: 'Un detalle económico para quien va de camping, de monte o de pesca.',
    amazonQuery: 'Light My Fire Swedish FireSteel 2.0 Scout', asin: 'B00B46VQIY', fuente: 'https://www.amazon.es/dp/B00B46VQIY',
  },
  {
    id: 'victorinox-huntsman', nombre: 'Victorinox Huntsman', marca: 'Victorinox', tipo: 'Navaja multiusos', nivel: 'basico',
    resumen: 'La navaja suiza clásica con 15 funciones: hoja grande, sierra para madera, tijeras y sacacorchos. Un regalo seguro que se usa a diario.',
    specs: [['Funciones', '15'], ['Medidas', '91 × 26 × 21 mm'], ['Peso', '97 g'], ['Origen', 'Hecha en Suiza (según la ficha)']],
    pros: ['Marca de confianza y muy bien valorada', 'Sierra y tijeras además de la hoja', 'Ligera para llevar en el bolsillo o en la mochila'],
    contras: ['Hoja sin bloqueo: manéjala con cuidado', 'Hay que revisar dónde está permitido llevar una navaja (ver preguntas frecuentes)'],
    idealPara: 'Casi cualquier persona a la que le guste el campo, el camping o el bricolaje.',
    amazonQuery: 'Victorinox Huntsman navaja suiza 15 funciones', asin: 'B000IAZDEU', fuente: 'https://www.amazon.es/dp/B000IAZDEU',
  },
  {
    id: 'prunus-j369', nombre: 'PRUNUS J-369 radio solar y de manivela', marca: 'PRUNUS', tipo: 'Radio de emergencia', nivel: 'basico',
    resumen: 'Radio AM/FM con batería interna de 3.000 mAh que se carga por USB-C, manivela, panel solar o pilas. Lleva linterna LED, luz de lectura y alarma SOS.',
    specs: [['Batería', '3.000 mAh (no extraíble)'], ['Carga', 'USB-C, manivela, solar y pilas'], ['Bandas', 'AM / FM'], ['Extras', 'Linterna LED, luz de lectura y alarma SOS']],
    pros: ['Cuatro formas de cargarla', 'Linterna y alarma SOS en el mismo aparato', 'Útil en un apagón y también de acampada'],
    contras: ['Batería no extraíble', 'No sustituye a una buena radio digital si quieres calidad de sonido'],
    idealPara: 'Quien ya lo tiene casi todo: es un regalo que ojalá no haga falta, pero que se agradece.',
    amazonQuery: 'PRUNUS J-369 radio solar manivela emergencia', asin: 'B0BMPNPTZR', fuente: 'https://www.amazon.es/dp/B0BMPNPTZR',
  },
  {
    id: 'leatherman-wingman', nombre: 'Leatherman Wingman', marca: 'Leatherman', tipo: 'Multiherramienta', nivel: 'avanzado',
    resumen: 'Multiherramienta de bolsillo con 14 herramientas: alicates de resorte, cortacables y navaja de acero inoxidable 420HC, con clip reemplazable. Para regalar algo que se usa toda la vida.',
    specs: [['Herramientas', '14'], ['Acero', 'Inoxidable 420HC'], ['Acabado', 'Óxido negro antirreflectante'], ['Clip', 'De bolsillo y reemplazable']],
    pros: ['Alicates con muelle: se abren solos', 'Clip de bolsillo reemplazable', 'Marca de referencia en multiherramientas'],
    contras: ['Es el regalo más caro de la lista', 'El acabado negro puede dejar algo de residuo que se limpia con aceite ligero'],
    idealPara: 'El capricho para quien arregla cosas, acampa o conduce mucho.',
    amazonQuery: 'Leatherman Wingman multiherramienta', asin: 'B079ZXQ6RH', fuente: 'https://www.amazon.es/dp/B079ZXQ6RH',
  },
  // ---------- Walkie-talkies ----------
  {
    id: 'midland-xt60', nombre: 'Midland XT60 (pack de 2 walkie-talkies)', marca: 'Midland', tipo: 'Walkie-talkie', nivel: 'basico',
    resumen: 'Pack de dos walkies sin licencia con canales PMR446 y LPD: un buen punto de partida para que la familia se comunique sin móvil a corta distancia.',
    specs: [['Canales', '93 (24 PMR446 + 69 LPD)'], ['Licencia', 'No necesaria (PMR446)'], ['Contenido', '2 equipos']],
    pros: ['Se vende en pack de dos, listo para usar', 'Uso libre en la UE en los canales PMR446', 'Manejo sencillo para niños y mayores'],
    contras: ['Alcance corto: unos pocos km en campo abierto y mucho menos en ciudad', 'Los canales LPD tienen reglas distintas según el país: usa los PMR446'],
    idealPara: 'Familias que quieren coordinarse en un edificio, un barrio o una evacuación sin depender de la red móvil.',
    amazonQuery: 'Midland XT60 walkie talkie PMR446', asin: 'B06WP384DF', fuente: 'https://www.amazon.es/dp/B06WP384DF',
  },
  // ---------- Despensa de larga duración (conservas) ----------
  {
    id: 'fackelmann-soft-abrelatas', nombre: 'Fackelmann Soft abrelatas manual', marca: 'Fackelmann', tipo: 'Abrelatas manual', nivel: 'basico',
    resumen: 'Abrelatas manual de doble mango con filo de acero cromado: no necesita electricidad y funciona con latas de cualquier tamaño.',
    specs: [['Tipo', 'Manual, doble mango'], ['Material', 'Acero cromado, polipropileno y elastómero'], ['Medidas', '19 × 6,5 cm']],
    pros: ['Sin electricidad ni pilas', 'Mango antideslizante', 'Barato: compra uno de repuesto'],
    contras: ['Es un modelo de cocina: con uso intensivo el filo se desgasta', 'Lávalo a mano y sécalo para que no se oxide'],
    idealPara: 'Una despensa con 200 latas: un abrelatas roto es un problema serio. Ten dos.',
    amazonQuery: 'abrelatas manual Fackelmann Soft', asin: 'B0086UDNPU', fuente: 'https://www.amazon.es/dp/B0086UDNPU',
  },
  {
    id: 'fixedbyu-cubo-30l', nombre: 'FixedByU cubo hermético de 30 L (PP, apto alimentos)', marca: 'FixedByU', tipo: 'Cubo de almacenaje alimentario', nivel: 'avanzado',
    resumen: 'Cubo de polipropileno de unos 30 L con tapa hermética y apilable, para guardar arroz, pasta, harina o avena a salvo de humedad y plagas.',
    specs: [['Capacidad', '30 L (31,5 L según el fabricante)'], ['Material', 'Polipropileno (PP) de uso alimentario'], ['Cierre', 'Tapa hermética con sello, apilable']],
    pros: ['Cierre hermético contra humedad y bichos', 'Apilable', 'Caben del orden de 20 kg de arroz (aprox.)'],
    contras: ['Vacío es ligero pero lleno de arroz pesa más de 20 kg', 'Si guardas legumbres o harina, añade antes un sobre secante y no abras a menudo'],
    idealPara: 'Pasar el arroz, la pasta y la harina del saco de papel a un envase que aguante años.',
    amazonQuery: 'cubo hermético 30 litros alimentos FixedByU', asin: 'B0DB2CPB3H', fuente: 'https://www.amazon.es/dp/B0DB2CPB3H',
  },
  {
    id: 'organizador-latas-fifo', nombre: 'Organizador de latas de despensa de 3 niveles (rampa FIFO)', marca: 'Genérico', tipo: 'Organizador de latas', nivel: 'avanzado',
    resumen: 'Bandejas inclinadas y apilables: cargas las latas por detrás y salen por delante, así la más antigua se usa primero (FIFO) sin remover nada.',
    specs: [['Formato', '3 filas × 6 niveles, modular'], ['Latas', 'Estándar, hasta 11,5 cm de alto'], ['Montaje', 'Sin herramientas']],
    pros: ['Rotación FIFO automática', 'Se ve de un vistazo qué queda', 'Modular y apilable'],
    contras: ['No admite latas altas (más de 11,5 cm)', 'Plástico: no es para guardar cientos de latas en un solo módulo'],
    idealPara: 'La cocina o despensa donde guardas la capa de conservas que consumes a diario.',
    amazonQuery: 'organizador latas despensa FIFO', asin: 'B0FJFQVYC1', fuente: 'https://www.amazon.es/dp/B0FJFQVYC1',
  },
  {
    id: 'multicentrum-adultos', nombre: 'Multicentrum Adultos y Adolescentes (90 comprimidos)', marca: 'Multicentrum', tipo: 'Multivitamínico', nivel: 'avanzado',
    resumen: 'Multivitamínico y multimineral con vitaminas A, C, D, B2, B3, B5, B6 y B12 y minerales como calcio, magnesio, hierro y selenio.',
    specs: [['Formato', '90 comprimidos (unos 3 meses con una al día)'], ['Contiene', 'Vitaminas A, B, C y D; calcio, magnesio, hierro, selenio, zinc'], ['Sin', 'Lactosa ni gluten (según el fabricante)']],
    pros: ['Tapa la vitamina C y la D que faltan en una despensa de conservas', 'Pastillas pequeñas y estables en seco'],
    contras: ['No sustituye a una dieta variada', 'Revisa la caducidad y rota los botes; para 6 meses necesitas dos'],
    idealPara: 'Un seguro barato frente a las carencias típicas de una dieta de conservas.',
    amazonQuery: 'Multicentrum adultos 90 comprimidos', asin: 'B00W3RDLMC', fuente: 'https://www.amazon.es/dp/B00W3RDLMC',
  },
  {
    id: 'leche-polvo-entera-1kg', nombre: 'Central Lechera Asturiana leche en polvo entera (1 kg)', marca: 'Central Lechera Asturiana', tipo: 'Leche en polvo', nivel: 'avanzado',
    resumen: 'Leche entera en polvo en bolsa de 1 kg: calcio, proteína y calorías que duran meses sin nevera, para tomar, cocinar o hacer papillas.',
    specs: [['Formato', 'Bolsa de 1 kg'], ['Tipo', 'Leche en polvo entera'], ['Uso', 'Se reconstituye con agua potable']],
    pros: ['Calcio y proteína para meses', 'Ocupa poco espacio', 'Sirve para cocinar y para café o cacao'],
    contras: ['Una vez abierta se humedece: pásala a un bote hermético', 'Necesita agua potable para reconstituirse'],
    idealPara: 'El lácteo de la despensa larga: una persona consume unos 40-45 g al día, unos 8 kg en 6 meses.',
    amazonQuery: 'leche en polvo entera 1 kg Central Lechera Asturiana', asin: 'B00XA5FJ9E', fuente: 'https://www.amazon.es/dp/B00XA5FJ9E',
  },
  // ---------- Calor sin luz (guía calefacción en apagón, 11-dic) ----------
  {
    id: 'cecotec-readywarm-5300-catalytic', nombre: 'Cecotec ReadyWarm 5300 Catalytic', marca: 'Cecotec', tipo: 'Estufa catalítica de gas butano', nivel: 'avanzado',
    resumen: 'Estufa catalítica de interior: quema el gas sin llama abierta sobre una placa y da un calor suave y uniforme. Funciona sin enchufe, así que sigue calentando durante un apagón.',
    specs: [['Potencia', '3.000 W (2 niveles)'], ['Tecnología', 'Catalítica, sin llama abierta'], ['Seguridad', 'Triple sistema de seguridad (fabricante)'], ['Bombona', 'Hasta 13 kg'], ['Peso', '7,8 kg']],
    pros: ['Calor suave y uniforme para una habitación refugio', 'No necesita electricidad', 'Ruedas y asas para moverla'],
    contras: ['Consume oxígeno: ventilación y detector de CO obligatorios', 'El fabricante la indica para uso puntual, no como calefacción principal'],
    idealPara: 'Calentar una habitación refugio de 10–20 m² unas horas al día durante un apagón de invierno.',
    amazonQuery: 'Cecotec ReadyWarm 5300 Catalytic', asin: 'B0G49G941Y', fuente: 'https://www.amazon.es/dp/B0G49G941Y', destacado: 'Calor más suave',
  },
  {
    id: 'orbegozo-hbf-90', nombre: 'Orbegozo HBF 90', marca: 'Orbegozo', tipo: 'Estufa de gas butano (llama azul)', nivel: 'avanzado',
    resumen: 'Estufa de butano clásica de llama azul con analizador de atmósfera que corta el gas si empeora el aire de la estancia. Más potencia que una catalítica para salones más grandes.',
    specs: [['Potencia', '4.200 W'], ['Tecnología', 'Llama azul'], ['Seguridad', 'Triple sistema: fallo de llama y analizador atmosférico (fabricante)'], ['Gas', 'Butano y propano'], ['Peso', '8,2 kg']],
    pros: ['Calienta rápido estancias de 20–30 m²', 'Analizador atmosférico integrado', 'Admite butano y propano'],
    contras: ['Más consumo de gas y de oxígeno que una catalítica', 'Nunca en dormitorios ni baños ni encendida al dormir'],
    idealPara: 'Un salón amplio y ventilado cuando la calefacción de la casa no funciona.',
    amazonQuery: 'Orbegozo HBF 90 estufa butano', asin: 'B00FGX1BUY', fuente: 'https://www.amazon.es/dp/B00FGX1BUY', destacado: 'Más potencia',
  },
  {
    id: 'bessport-saco-invierno', nombre: 'Bessport saco de dormir 3-4 estaciones (forro de franela)', marca: 'Bessport', tipo: 'Saco de dormir de invierno', nivel: 'basico',
    resumen: 'Saco rectangular con forro de franela pensado para frío: en casa sin calefacción permite dormir caliente sin dejar ninguna estufa encendida.',
    specs: [['Temperatura', '-5 a 15 °C (fabricante)'], ['Formato', 'Rectangular, 210 × 75 cm'], ['Relleno', 'Fibra sintética, forro de franela'], ['Peso', '2,1 kg']],
    pros: ['Forma rectangular cómoda para dormir en casa', 'Se abre del todo y sirve de edredón', 'Lavable'],
    contras: ['Voluminoso para una mochila de evacuación', 'Pesa más que un saco de plumón'],
    idealPara: 'Un saco por persona para dormir en la habitación refugio durante un apagón de invierno.',
    amazonQuery: 'Bessport saco de dormir invierno franela', asin: 'B09KC81WRC', fuente: 'https://www.amazon.es/dp/B09KC81WRC',
  },
  {
    id: 'traxenta-mantas-termicas', nombre: 'Traxenta mantas térmicas de supervivencia (pack de 5)', marca: 'Traxenta', tipo: 'Manta térmica de emergencia', nivel: 'basico',
    resumen: 'Mantas de aluminio de 160 × 210 cm: dentro del saco, entre dos mantas o colgadas en la ventana reflejan el calor hacia ti.',
    specs: [['Tamaño', '160 × 210 cm'], ['Unidades', '5'], ['Material', 'Película aluminizada']],
    pros: ['Muy baratas y ocupan casi nada', 'Sirven en casa, en el coche y en la mochila'],
    contras: ['Hacen ruido y se rasgan', 'No sustituyen a una manta ni a un saco'],
    idealPara: 'Capa extra en la cama, aislar una ventana y el kit del coche.',
    amazonQuery: 'mantas térmicas emergencia pack 5', asin: 'B0CZHCXPH4', fuente: 'https://www.amazon.es/dp/B0CZHCXPH4',
  },
  // ---------- Panel solar (guía batería para apagones, 11-dic) ----------
  {
    id: 'allpowers-se100', nombre: 'ALLPOWERS SE100 panel solar plegable 100 W', marca: 'ALLPOWERS', tipo: 'Panel solar plegable', nivel: 'avanzado',
    resumen: 'Panel monocristalino plegable de 100 W para recargar una estación de energía cuando el apagón dura días.',
    specs: [['Potencia', '100 W'], ['Eficiencia', '23–25 % (fabricante)'], ['Conector', 'MC4, con cable a XT60'], ['Protección', 'IP68'], ['Peso', '4 kg']],
    pros: ['Cable XT60 incluido: conecta directo a muchas estaciones', 'Ligero y plegable', 'Resistente al agua'],
    contras: ['En invierno da unos 300–500 Wh en un día despejado: no mueve una nevera', 'Comprueba el conector y el voltaje de entrada de tu estación'],
    idealPara: 'Mantener cargada una estación de 250–1.000 Wh durante un apagón largo.',
    amazonQuery: 'ALLPOWERS SE100 placa solar 100W plegable', asin: 'B0FH24GTBX', fuente: 'https://www.amazon.es/dp/B0FH24GTBX',
  },
  // ---------- Disco de supervivencia offline (guía 11-dic) ----------
  {
    id: 'sandisk-extreme-ssd-2tb', nombre: 'SanDisk Extreme Portable SSD 2 TB (USB-C, IP65)', marca: 'SanDisk', tipo: 'SSD externo resistente', nivel: 'avanzado',
    resumen: 'SSD de bolsillo de 2 TB con carcasa resistente a salpicaduras y polvo (IP65) y caídas de hasta 3 m según el fabricante. Da para el disco principal de la guía con holgura para mapas, copias y un par de modelos de IA.',
    specs: [['Capacidad', '2 TB'], ['Interfaz', 'USB-C'], ['Velocidad', 'Hasta 2.000 MB/s de lectura (fabricante)'], ['Resistencia', 'IP65 y caídas de hasta 3 m (fabricante)'], ['Cifrado', 'AES de 256 bits con contraseña']],
    pros: ['Sin piezas móviles: aguanta golpes y vibraciones', 'Copiar y verificar una biblioteca grande es mucho más rápido que con un disco duro', 'Cifrado por contraseña para tu bóveda personal'],
    contras: ['Un SSD guardado años sin corriente puede perder datos: hay que enchufarlo cada 6–12 meses', 'Más caro por TB que un disco duro'],
    idealPara: 'El disco principal de la biblioteca offline de casa, para usar con el portátil y el móvil.',
    amazonQuery: 'SanDisk Extreme Portable SSD 2TB', asin: 'B0GMX4CN7X', fuente: 'https://www.amazon.es/dp/B0GMX4CN7X', destacado: 'El disco principal',
  },
  {
    id: 'wd-elements-2tb-usbc', nombre: 'WD Elements 2 TB disco duro portátil (USB-C)', marca: 'Western Digital', tipo: 'Disco duro externo', nivel: 'avanzado',
    resumen: 'Disco duro mecánico de 2 TB con conexión USB-C. No es resistente por sí mismo, pero cuesta mucho menos por TB y sirve como segunda copia de la biblioteca que guardas en un cajón.',
    specs: [['Capacidad', '2 TB'], ['Interfaz', 'USB-C (USB 2.0/3.0)'], ['Tipo', 'HDD mecánico de 2,5"'], ['Medidas', '15,2 × 10,4 × 4,1 cm'], ['Peso', '131 g']],
    pros: ['Mucho más barato por TB', 'Un disco duro guardado no depende de la carga de celdas flash, así que aguanta mejor los años parado (si se mueve poco)', 'Buen segundo disco para la copia de seguridad'],
    contras: ['Frágil frente a golpes con el disco girando', 'Necesita más energía que un SSD y es más lento'],
    idealPara: 'La copia de respaldo del SSD: dos discos, dos tecnologías, dos sitios.',
    amazonQuery: 'WD Elements 2TB USB-C disco duro portátil', asin: 'B0H2G6V8KQ', fuente: 'https://www.amazon.es/dp/B0H2G6V8KQ',
  },
  {
    id: 'sandisk-ultra-dual-drive-go-256', nombre: 'SanDisk Ultra Dual Drive Go 256 GB (USB-C y USB-A)', marca: 'SanDisk', tipo: 'Memoria USB doble USB-C/USB-A', nivel: 'basico',
    resumen: 'Pendrive con conector USB-C y USB-A giratorio: enchufa directo al móvil Android o al portátil. Es el soporte del kit esencial de la guía: Wikipedia en español, mapas de tu comunidad y tu documentación en un llavero.',
    specs: [['Capacidad', '256 GB'], ['Conectores', 'USB-C y USB-A'], ['Velocidad', 'Hasta 400 MB/s de lectura (fabricante)'], ['Estándar', 'USB 3.2 Gen 1'], ['Peso', '3,7 g']],
    pros: ['Se conecta al móvil sin adaptador', 'Cabe en un llavero o en la mochila de 72 horas', 'Suficiente para Wikipedia ES, Wikilibros, mapas y documentos'],
    contras: ['256 GB no dan para vídeo ni modelos de IA grandes', 'La memoria flash también pierde carga si se guarda años sin usar'],
    idealPara: 'Una copia ligera que puedes meter en la mochila de evacuación o dar a un familiar.',
    amazonQuery: 'SanDisk Ultra Dual Drive Go 256GB USB-C', asin: 'B07YYJL21Z', fuente: 'https://www.amazon.es/dp/B07YYJL21Z',
  },
  {
    id: 'amazon-basics-funda-disco', nombre: 'Amazon Basics funda para disco duro externo', marca: 'Amazon Basics', tipo: 'Funda para disco duro', nivel: 'basico',
    resumen: 'Funda acolchada con cierre de cremallera, cinta interior para fijar el disco y bolsillo de malla para el cable. Protege de golpes y rozaduras el disco mientras lo llevas.',
    specs: [['Medidas externas', '15,1 × 10,8 × 4,2 cm'], ['Peso', '90 g'], ['Cierre', 'Cremallera con cinta interior y bolsillo de malla']],
    pros: ['Barata y ligera', 'Guarda disco y cable juntos', 'Cabe un disco de 2,5" y un SSD de bolsillo'],
    contras: ['No es estanca: dentro de ella usa una bolsa hermética', 'Protege de golpes leves, no de aplastamientos'],
    idealPara: 'Llevar el disco en la mochila sin que se rompa el conector ni se pierda el cable.',
    amazonQuery: 'Amazon Basics funda disco duro externo', asin: 'B00F5CKWBA', fuente: 'https://www.amazon.es/dp/B00F5CKWBA',
  },
  {
    id: 'peli-1010-microcase', nombre: 'Peli 1010 caja estanca IP67 (0,3 L)', marca: 'Peli', tipo: 'Caja estanca pequeña', nivel: 'avanzado',
    resumen: 'Cajita rígida estanca al agua y al polvo (IP67) donde caben pendrives, tarjetas microSD, lector y el cable OTG. Aguanta de -23 a 93 °C y flota.',
    specs: [['Certificación', 'IP67 (estanca al agua y al polvo)'], ['Volumen interior', '0,3 L'], ['Medidas interiores', '11,1 × 7,3 × 4,3 cm'], ['Temperatura', '-23 a 93 °C'], ['Peso vacía', '180 g']],
    pros: ['Estanca de verdad (junta de goma)', 'Protege memorias y adaptadores de golpes y humedad', 'Flota si se cae al agua'],
    contras: ['Un disco de 2,5" no cabe: sirve para pendrives, microSD y cables', 'Más cara que una funda de tela'],
    idealPara: 'El kit esencial de 256 GB con sus adaptadores, listo en la mochila de evacuación.',
    amazonQuery: 'Peli 1010 caja estanca', asin: 'B000EOQ3GW', fuente: 'https://www.amazon.es/dp/B000EOQ3GW',
  },
  // ---------- Cocinar sin luz: hornillos (guía 17-dic) ----------
  {
    id: 'campingaz-camp-bistro-3', nombre: 'Campingaz Camp Bistro 3', marca: 'Campingaz', tipo: 'Cocina de gas portátil (maletín)', nivel: 'basico',
    resumen: 'La cocina de maletín de toda la vida: un fuego de 2.200 W sobre una base ancha y estable, con encendido piezoeléctrico y maletín rígido. Admite ollas y sartenes de hasta 26 cm, así que sirve para cocinar de verdad, no solo para calentar agua.',
    specs: [['Potencia', '2.200 W'], ['Consumo', '160 g/h'], ['Autonomía', 'Hasta 1 h 20 min por cartucho CP 250'], ['Recipientes', '12–26 cm'], ['Peso', '1,6 kg']],
    pros: ['Base ancha: la olla no vuelca', 'Encendido piezo: no necesita cerillas', 'El cartucho de válvula se puede quitar aunque no esté vacío'],
    contras: ['Solo para exterior: balcón, terraza o patio abiertos', 'Pierde fuerza con frío intenso (por debajo de unos 5 °C)'],
    idealPara: 'La cocina principal de un apagón en casa con balcón o terraza: arroz, pasta, legumbres de bote calientes y agua para la familia.',
    amazonQuery: 'Campingaz Camp Bistro 3', asin: 'B09KNQL782', fuente: 'https://www.amazon.es/dp/B09KNQL782', destacado: 'La más práctica',
  },
  {
    id: 'campingaz-bistro-dlx-stopgaz', nombre: "Campingaz Camp'Bistro DLX Stopgaz", marca: 'Campingaz', tipo: 'Cocina de gas portátil (maletín)', nivel: 'basico',
    resumen: 'La misma idea que la Bistro 3, con acero inoxidable y el sistema Stopgaz, que corta el gas si la llama se apaga (por una corriente de aire, por ejemplo). Es la más segura de esta guía si en casa hay niños o vas a cocinar con viento.',
    specs: [['Potencia', '2.200 W'], ['Seguridad', 'Stopgaz (corte de gas sin llama) y protección contra sobrecalentamiento'], ['Consumo', '160 g/h'], ['Autonomía', '1 h 25 min por cartucho CP 250'], ['Peso', '1,8 kg']],
    pros: ['Corta el gas si se apaga la llama', 'Superficie de acero inoxidable: se limpia en un momento', 'Maletín de transporte incluido'],
    contras: ['Cuesta bastante más que la Bistro 3', 'Igual que todas: no apta para interior'],
    idealPara: 'Familias que quieren el máximo de seguridad en una cocina de cartucho.',
    amazonQuery: "Campingaz Camp'Bistro DLX Stopgaz", asin: 'B07DF2CLML', fuente: 'https://www.amazon.es/dp/B07DF2CLML', destacado: 'La más segura',
  },
  {
    id: 'campingaz-206-s', nombre: 'Campingaz Camping 206 S', marca: 'Campingaz', tipo: 'Hornillo de gas de camping', nivel: 'basico',
    resumen: 'El hornillo clásico que va montado sobre su cartucho: pequeño, ligero (280 g) y barato. Ideal para la mochila de emergencia o como segundo fuego, aunque es menos estable que una cocina de maletín.',
    specs: [['Potencia', '1.250 W'], ['Consumo', '90 g/h'], ['Cartucho', 'C206 GLS perforable (190 g)'], ['Autonomía', 'Más de 2 h por cartucho'], ['Peso', '280 g']],
    pros: ['Muy compacto: cabe en la mochila de 72 horas', 'Gasta poco gas', 'Los cartuchos C206 se encuentran en muchas ferreterías y gasolineras'],
    contras: ['Centro de gravedad alto: ojo con ollas grandes', 'Encendido con mechero o cerillas', 'El butano del C206 rinde mal con frío'],
    idealPara: 'Calentar agua y comida para 1–2 personas, en la mochila de evacuación o de reserva en casa.',
    amazonQuery: 'Campingaz Camping 206 S hornillo', asin: 'B0001P08WY', fuente: 'https://www.amazon.es/dp/B0001P08WY', destacado: 'Para la mochila',
  },
  {
    id: 'campingaz-cp250-pack4', nombre: 'Campingaz CP 250 (pack de 4 cartuchos)', marca: 'Campingaz', tipo: 'Cartucho de gas', nivel: 'basico',
    resumen: 'Cartuchos de válvula de 220 g con mezcla de butano e isobutano para las cocinas Camp Bistro. Se pueden desconectar a medias y volver a conectar, así que no hace falta gastar uno entero de golpe.',
    specs: [['Contenido', '220 g de butano/isobutano'], ['Tipo', 'Válvula (se puede desconectar)'], ['Medidas', 'Ø 6,9 × 18 cm'], ['Compatible', 'Cocinas Camp Bistro y Festivo (fabricante)'], ['Unidades', '4']],
    pros: ['La mezcla con isobutano aguanta mejor el frío que el butano puro', 'Válvula autosellante: se guarda a medio usar', 'Cuatro cartuchos: unos 3–4 días de cocina sencilla para una familia'],
    contras: ['No sirve para el hornillo 206 S (usa C206)', 'Guárdalos lejos de fuentes de calor y del sol'],
    idealPara: 'La reserva de combustible para la cocina de maletín: cuenta un cartucho por día y familia.',
    amazonQuery: 'Campingaz CP250 pack 4 cartuchos', asin: 'B00OLPWHTC', fuente: 'https://www.amazon.es/dp/B00OLPWHTC',
  },
  {
    id: 'campingaz-c206-gls-pack3', nombre: 'Campingaz C206 GLS (pack de 3 cartuchos)', marca: 'Campingaz', tipo: 'Cartucho de gas', nivel: 'basico',
    resumen: 'Cartuchos perforables de 190 g de butano para el hornillo 206 S. El sistema GLS (Gas Lock System) permite desmontarlos con gas dentro de forma segura.',
    specs: [['Contenido', '190 g de butano'], ['Tipo', 'Perforable con cierre GLS'], ['Compatible', 'Hornillos Campingaz 206 y similares'], ['Unidades', '3']],
    pros: ['El combustible de camping más fácil de encontrar en España', 'Barato por gramo de gas'],
    contras: ['Butano puro: por debajo de unos 5 °C pierde mucha presión', 'Solo para hornillos de cartucho perforable'],
    idealPara: 'La reserva para el hornillo 206 S: con 3 cartuchos tienes unas 6 horas de fuego.',
    amazonQuery: 'Campingaz C206 GLS pack 3', asin: 'B0F3TX39XW', fuente: 'https://www.amazon.es/dp/B0F3TX39XW',
  },
  {
    id: 'esbit-hornillo-bolsillo-cortavientos', nombre: 'Esbit hornillo de bolsillo con cortavientos', marca: 'Esbit', tipo: 'Hornillo de combustible sólido', nivel: 'basico',
    resumen: 'Un hornillo plegable de acero que funciona con pastillas de combustible sólido: ni gas, ni válvulas, ni nada que se estropee. Cada pastilla de 27 g arde unos 15 minutos. Es el plan B que cabe en un bolsillo.',
    specs: [['Combustible', 'Pastillas sólidas Esbit (incluye 2 × 27 g)'], ['Combustión', 'Unos 15 min por pastilla de 27 g'], ['Alturas de olla', '2'], ['Material', 'Acero galvanizado'], ['Peso', '170 g']],
    pros: ['Las pastillas se guardan años y no tienen fugas', 'Cabe en la mochila, en la guantera o en el kit del coche', 'Cortavientos incluido'],
    contras: ['Calienta despacio: para agua y latas, no para cocinar de verdad', 'Deja olor y algo de hollín en la olla'],
    idealPara: 'El respaldo de emergencia en la mochila de 72 horas o en el coche, y el plan B si se acaba el gas.',
    amazonQuery: 'Esbit hornillo bolsillo cortavientos', asin: 'B082YMQHL6', fuente: 'https://www.amazon.es/dp/B082YMQHL6', destacado: 'Plan B',
  },
  // ---------- Ola 5 (17/12/2026): powerbanks, agua, comida y CO ----------
  {
    id: 'anker-nano-10000-45w', nombre: 'Anker Nano Power Bank 10.000 mAh 45 W (InstaCord)', marca: 'Anker', tipo: 'Batería externa', nivel: 'basico',
    resumen: 'La pequeña para el bolsillo y la mochila: 10.000 mAh con cable USB-C retráctil integrado, pantalla de carga y 45 W de salida.',
    specs: [['Capacidad', '10.000 mAh (≈ 37 Wh)'], ['Salida máx.', '45 W por USB-C'], ['Entrada', '30 W (recarga completa en unas 2 h)'], ['Cable', 'USB-C retráctil integrado'], ['Extras', 'Pantalla y carga pass-through']],
    pros: ['Cabe en cualquier bolsillo o riñonera', 'El cable no se pierde: va recogido dentro', 'Se recarga rápido en cuanto vuelve la luz'],
    contras: ['Con 37 Wh da para 1,5–2 cargas de móvil, no más', 'No sirve para portátiles exigentes'],
    idealPara: 'Mochila 72 h, bolso diario y niños o mayores que solo necesitan cargar el móvil.',
    amazonQuery: 'Anker Nano Power Bank 10000 45W InstaCord', asin: 'B0DGKWTQQC', fuente: 'https://www.amazon.es/dp/B0DGKWTQQC', destacado: 'Para el bolsillo',
  },
  {
    id: 'iniu-20000-45w', nombre: 'INIU Power Bank 20.000 mAh 45 W', marca: 'INIU', tipo: 'Batería externa', nivel: 'basico',
    resumen: '20.000 mAh en formato compacto, con cable USB-C integrado, pantalla digital y 45 W de carga rápida. Garantía de 3 años del fabricante.',
    specs: [['Capacidad', '20.000 mAh (≈ 74 Wh)'], ['Salida máx.', '45 W'], ['Salidas', 'Cable USB-C integrado + puertos USB-C y USB-A'], ['Extras', 'Pantalla digital'], ['Garantía', '3 años (INIU Care)']],
    pros: ['Más rápida que la mayoría de 20.000 mAh', 'Cable integrado y puerto USB-A para radios y frontales', 'Garantía larga'],
    contras: ['45 W se quedan cortos para portátiles grandes'],
    idealPara: 'La batería principal de un adulto en casa: móvil, frontal, radio y tablet durante 2–3 días.',
    amazonQuery: 'INIU Power Bank 20000mAh 45W cable integrado', asin: 'B0DCYR5VNR', fuente: 'https://www.amazon.es/dp/B0DCYR5VNR',
  },
  {
    id: 'anker-zolo-25000-165w', nombre: 'Anker Zolo Power Bank 25.000 mAh 165 W', marca: 'Anker', tipo: 'Batería externa', nivel: 'avanzado',
    resumen: 'La que carga un portátil: 25.000 mAh, tres USB-C de hasta 100 W cada uno, dos cables USB-C integrados y recarga de 100 W.',
    specs: [['Capacidad', '25.000 mAh (≈ 90 Wh, por debajo del límite de 100 Wh en avión)'], ['Salida máx.', '165 W en total · hasta 100 W por puerto USB-C'], ['Cables', '2 USB-C integrados (uno retráctil de 70 cm)'], ['Recarga', '100 W: 30 % en unos 20 min'], ['Puertos', 'Hasta 4 dispositivos a la vez']],
    pros: ['Mueve un portátil de teletrabajo a 100 W', 'Cuatro aparatos a la vez: ideal para familia', 'Se recarga muy rápido con un cargador potente'],
    contras: ['Más pesada y cara que una de 20.000 mAh', 'Para aprovechar la recarga de 100 W necesitas un cargador de 100 W'],
    idealPara: 'Teletrabajo durante un apagón, familias que cargan varios móviles a la vez y router con cable USB-C a 12 V.',
    amazonQuery: 'Anker Zolo Power Bank 25000mAh 165W', asin: 'B0DCBB2YTR', fuente: 'https://www.amazon.es/dp/B0DCBB2YTR', destacado: 'Para portátil',
  },
  {
    id: 'tayg-bidon-10l', nombre: 'Tayg bidón 10 L con grifo', marca: 'Tayg', tipo: 'Almacenaje de agua', nivel: 'basico',
    resumen: 'Bidón de 10 litros apto para uso alimentario, con grifo, boca ancha y toma de aire para un vertido uniforme. Fabricado en España.',
    specs: [['Capacidad', '10 L'], ['Uso', 'Apto para uso alimentario'], ['Grifo', 'Sí, con toma de aire'], ['Medidas', '265 × 200 × 307 mm'], ['Origen', 'España']],
    pros: ['Lleno pesa unos 10 kg: lo mueve cualquiera, también una persona mayor', 'Cabe bajo el fregadero o en un armario', 'Grifo cómodo para encimera'],
    contras: ['Por litro ocupa algo más que uno de 20 L'],
    idealPara: 'Pisos pequeños, personas mayores y la reserva de cocina que se usa para cocinar y beber.',
    amazonQuery: 'Tayg bidon 10 litros grifo', asin: 'B00CFNKX6G', fuente: 'https://www.amazon.es/dp/B00CFNKX6G', destacado: 'Para piso pequeño',
  },
  {
    id: 'mre9-24x500', nombre: 'MRE-9 ración de emergencia (24 × 500 g)', marca: 'MRE-9', tipo: 'Comida de emergencia', nivel: 'avanzado',
    resumen: 'Caja de 24 paquetes de 500 g con 2.430 kcal cada uno y vitaminas añadidas. Vegana y sin lactosa, con caducidad de 20 años según el fabricante.',
    specs: [['Formato', '24 paquetes de 500 g (12 kg)'], ['Energía', '2.430 kcal por paquete · 58.320 kcal la caja'], ['Conservación', '20 años (fabricante)'], ['Dieta', 'Vegana y sin lactosa · contiene gluten y soja']],
    pros: ['La reserva más duradera: se compra y se olvida', 'No necesita agua ni fuego', 'Un paquete ≈ un día de calorías de un adulto'],
    contras: ['Comer solo barritas cansa a los dos días', 'No apta para celíacos'],
    idealPara: 'Reserva de fondo en el trastero para varias personas o para no revisar fechas en años.',
    amazonQuery: 'MRE-9 comida supervivencia 24x500g', asin: 'B0CKJ1G7GD', fuente: 'https://www.amazon.es/dp/B0CKJ1G7GD',
  },
  {
    id: 'trekneat-macarrones', nombre: "Trek'n Eat macarrones con queso (liofilizado)", marca: "Trek'n Eat", tipo: 'Comida liofilizada', nivel: 'avanzado',
    resumen: 'Plato caliente de verdad en 10 minutos: se añade agua hirviendo al sobre, se remueve y se come del propio envase. Vegetariano y sin conservantes.',
    specs: [['Peso', '140 g'], ['Energía', '≈ 670 kcal por comida'], ['Preparación', 'Agua hirviendo + 10 min en el sobre'], ['Conservación', '3–4 años (fabricante)']],
    pros: ['Una comida caliente sube mucho la moral en un apagón de invierno', 'Pesa muy poco: ideal para mochila', 'No ensucia: se come del sobre'],
    contras: ['Necesita agua y un hornillo', 'Contiene leche (queso)'],
    idealPara: 'Mochila 72 h y despensa de apagón para quien tiene hornillo de camping.',
    amazonQuery: "Trek'n Eat macarrones con queso", asin: 'B0CJ2S3N7N', fuente: 'https://www.amazon.es/dp/B0CJ2S3N7N',
  },
  {
    id: 'readywise-60', nombre: 'ReadyWise kit de 60 raciones', marca: 'ReadyWise', tipo: 'Comida liofilizada', nivel: 'avanzado',
    resumen: 'Cubo con 60 raciones de 7 recetas distintas de desayuno, comida y cena que solo necesitan agua. Hasta 25 años de conservación según el fabricante.',
    specs: [['Formato', '60 raciones, 7 recetas'], ['Preparación', 'Solo añadir agua (mejor caliente)'], ['Conservación', 'Hasta 25 años (fabricante)'], ['Modelo', 'RW01-641']],
    pros: ['Variedad: desayunos y platos principales', 'Reserva larga para toda la familia en un solo envase'],
    contras: ['Necesita agua: suma litros a tu reserva', 'Raciones pequeñas para un adulto con actividad'],
    idealPara: 'Despensa de fondo para familias que quieren comidas calientes además de conservas.',
    amazonQuery: 'ReadyWise 60 raciones', asin: 'B08C9JZYPG', fuente: 'https://www.amazon.es/dp/B08C9JZYPG',
  },
  {
    id: 'fireangel-fa6813', nombre: 'FireAngel FA6813', marca: 'FireAngel', tipo: 'Detector de monóxido de carbono', nivel: 'basico',
    resumen: 'Detector de CO sencillo de marca británica con sensor de 10 años, dos pilas AA reemplazables y alarma de 85 dB. Sin pantalla: avisa con sonido y LED.',
    specs: [['Sensor', 'Electroquímico, vida útil de 10 años (fabricante)'], ['Alarma', '85 dB(A) a 3 m + LED rojo'], ['Alimentación', '2 pilas AA reemplazables (incluidas)'], ['Medidas', '120 × 73 × 35,5 mm'], ['Extras', 'Silencio de aviso de pila baja 8 h']],
    pros: ['Sensor de 10 años con pilas AA comunes', 'Compacto: sirve también para caravana o viaje', 'Muy vendido y valorado en Amazon.es'],
    contras: ['Sin pantalla de ppm ni memoria de pico', 'Comprueba en la caja el marcado EN 50291'],
    idealPara: 'Segundo detector para el pasillo de los dormitorios o para la caravana.',
    amazonQuery: 'FireAngel FA6813 detector monoxido carbono', asin: 'B0CKWGSX22', fuente: 'https://www.amazon.es/dp/B0CKWGSX22', destacado: 'Segundo detector',
  },
];

export const prodById = (id: string) => {
  const p = PRODUCTOS.find((x) => x.id === id);
  if (!p) throw new Error(`Producto desconocido: ${id}`);
  return p;
};


/** Foto genérica del TIPO de producto (no de un modelo concreto).
 *  Cada `tipo` nuevo necesita una entrada aquí y, si no existe, una ilustración
 *  `src/assets/photos/prod-*.jpg`. Un tipo sin entrada usa `prod-generico`
 *  (caja neutra), nunca la foto de otro producto.
 *  Guía: /workspace/README-ilustraciones.md
 *  TODO: cuando la cuenta de Amazon Afiliados tenga 3 ventas y acceso a PA-API o SiteStripe,
 *  sustituir estas imágenes por las oficiales del fabricante/Amazon.
 *  No copiar ni hacer hotlink de fotos de Amazon hasta entonces (política de Amazon). */
export const TIPO_PHOTO: Record<string, { key: string; alt: string }> = {
  'Estación de energía portátil': { key: 'prod-estacion', alt: 'Estación de energía portátil genérica, sin marca' },
  'Radio de emergencia': { key: 'prod-radio', alt: 'Radio de emergencia de manivela genérica, sin marca' },
  'Linterna frontal': { key: 'prod-linterna', alt: 'Linterna frontal genérica, sin marca' },
  'Almacenaje de agua': { key: 'prod-bidon', alt: 'Bidón de agua de uso alimentario con grifo, genérico' },
  'Agua envasada de larga duración': { key: 'prod-agua', alt: 'Agua envasada de emergencia, envases genéricos' },
  'Filtro de agua portátil': { key: 'prod-filtro', alt: 'Filtro de agua portátil genérico, sin marca' },
  'Batería externa': { key: 'prod-powerbank', alt: 'Batería externa o powerbank genérica, sin marca' },
  'Detector de monóxido de carbono': { key: 'prod-co', alt: 'Detector de monóxido de carbono genérico, sin marca' },
  'Calendario de herramientas': { key: 'prod-kalender', alt: 'Calendario de Adviento o de herramientas genérico, sin marca' },
  'Pedernal de supervivencia': { key: 'prod-feuerstahl', alt: 'Pedernal de supervivencia genérico, sin marca' },
  'Navaja multiusos': { key: 'prod-navaja', alt: 'Navaja multiusos genérica, sin marca' },
  'Multiherramienta': { key: 'prod-multitool', alt: 'Multiherramienta genérica, sin marca' },
  'Walkie-talkie': { key: 'prod-walkie', alt: 'Dos walkie-talkies genéricos, sin marca' },
  'Comida de emergencia': { key: 'prod-comida', alt: 'Raciones de comida de emergencia en envase genérico' },
};
// Tipos de la despensa de conservas: sin ilustración propia todavía; usan la caja genérica con un texto alternativo propio.
Object.assign(TIPO_PHOTO, {
  'Abrelatas manual': { key: 'prod-generico', alt: 'Abrelatas manual genérico, ilustración sin marca' },
  'Cubo de almacenaje alimentario': { key: 'prod-generico', alt: 'Cubo hermético para alimentos, ilustración sin marca' },
  'Organizador de latas': { key: 'prod-generico', alt: 'Organizador de latas de despensa, ilustración sin marca' },
  'Multivitamínico': { key: 'prod-generico', alt: 'Multivitamínico en comprimidos, ilustración sin marca' },
  'Leche en polvo': { key: 'prod-generico', alt: 'Leche en polvo en bolsa, ilustración sin marca' },
  'Estufa catalítica de gas butano': { key: 'prod-generico', alt: 'Estufa de gas catalítica, ilustración sin marca' },
  'Estufa de gas butano (llama azul)': { key: 'prod-generico', alt: 'Estufa de gas butano, ilustración sin marca' },
  'Saco de dormir de invierno': { key: 'prod-generico', alt: 'Saco de dormir de invierno, ilustración sin marca' },
  'Manta térmica de emergencia': { key: 'prod-generico', alt: 'Mantas térmicas de emergencia, ilustración sin marca' },
  'Panel solar plegable': { key: 'prod-generico', alt: 'Panel solar plegable, ilustración sin marca' },
});
Object.assign(TIPO_PHOTO, {
  'SSD externo resistente': { key: 'prod-generico', alt: 'SSD externo portátil resistente, ilustración sin marca' },
  'Disco duro externo': { key: 'prod-generico', alt: 'Disco duro externo portátil, ilustración sin marca' },
  'Memoria USB doble USB-C/USB-A': { key: 'prod-generico', alt: 'Memoria USB con conector USB-C y USB-A, ilustración sin marca' },
  'Funda para disco duro': { key: 'prod-generico', alt: 'Funda acolchada para disco duro, ilustración sin marca' },
  'Caja estanca pequeña': { key: 'prod-generico', alt: 'Caja estanca pequeña, ilustración sin marca' },
});
Object.assign(TIPO_PHOTO, {
  'Cocina de gas portátil (maletín)': { key: 'prod-cocina-gas', alt: 'Cocina de gas portátil tipo maletín con un fuego, ilustración sin marca' },
  'Hornillo de gas de camping': { key: 'prod-hornillo-gas', alt: 'Hornillo de gas de camping montado sobre su cartucho, ilustración sin marca' },
  'Cartucho de gas': { key: 'prod-cartucho-gas', alt: 'Cartuchos de gas para hornillo, ilustración sin marca' },
  'Hornillo de combustible sólido': { key: 'prod-hornillo-solido', alt: 'Hornillo plegable de pastillas de combustible sólido, ilustración sin marca' },
});
const GENERIC_PHOTO = { key: 'prod-generico', alt: 'Producto genérico, ilustración sin marca' };
const tiposSinFoto = [...new Set(PRODUCTOS.map((p) => p.tipo))].filter((t) => !TIPO_PHOTO[t]);
if (tiposSinFoto.length) {
  console.warn(`[tipoPhoto] tipos sin ilustración propia (fallback prod-generico): ${tiposSinFoto.join(', ')}. Véase /workspace/README-ilustraciones.md`);
}
export function tipoPhoto(tipo: string) {
  const mapped = TIPO_PHOTO[tipo];
  if (mapped) return mapped;
  console.warn(`[tipoPhoto] falta ilustración para tipo="${tipo}" — se usa la caja genérica. Añade una entrada en TIPO_PHOTO (véase /workspace/README-ilustraciones.md).`);
  return GENERIC_PHOTO;
}
