/**
 * EconLab Micro — Master Topic Registry (8 Core Graduate Consumer Theory Topics)
 * Designed to allow seamless expansion to additional microeconomics topics or EconLab tracks.
 */

export const TRACK_INFO = {
  id: 'micro',
  platform: 'EconLab',
  name: 'EconLab Micro',
  slogan: 'Learn. Practice. Explore.',
  level: 'Posgrado · Teoría del Consumidor',
};

export const TOPICS = [
  {
    id: 'preferencias',
    order: 1,
    shortTitle: 'Preferencias',
    title: 'Preferencias y Axiomas de Racionalidad',
    subtitle: 'Conjunto de consumo, relaciones ≽, ≻, ∼, completitud, transitividad, continuidad, monotonía y convexidad.',
    simulatorLink: 'optimal',
  },
  {
    id: 'utilidad',
    order: 2,
    shortTitle: 'Funciones de Utilidad',
    title: 'Funciones de Utilidad, TMS y Cuasiconcavidad',
    subtitle: 'Teorema de representación, ordinalidad, curvas de indiferencia, TMS, los 4 criterios de cuasiconcavidad y homoteticidad.',
    simulatorLink: 'optimal',
  },
  {
    id: 'optimizacion',
    order: 3,
    shortTitle: 'Optimización',
    title: 'Optimización del Consumidor (UMP y Kuhn-Tucker)',
    subtitle: 'Restricción presupuestaria, Kuhn-Tucker, equimarginalidad, soluciones de esquina, Inada, unicidad y Teorema de la Envolvente.',
    simulatorLink: 'optimal',
  },
  {
    id: 'demandas',
    order: 4,
    shortTitle: 'Demandas y Dualidad',
    title: 'Demanda Marshalliana, Hicksiana y Dualidad',
    subtitle: 'Utilidad indirecta V(p,m), Identidad de Roy, EMP, función de gasto e(p,u), Lema de Shephard, 6 proposiciones de dualidad y agregación.',
    simulatorLink: 'slutsky',
  },
  {
    id: 'slutsky',
    order: 5,
    shortTitle: 'Ecuación de Slutsky',
    title: 'Ecuación de Slutsky y Matriz de Sustitución',
    subtitle: 'Efectos sustitución e ingreso (derivadas y elasticidades), simetría hicksiana, semidefinidez negativa y bienes Giffen.',
    simulatorLink: 'slutsky',
  },
  {
    id: 'bienestar',
    order: 6,
    shortTitle: 'Bienestar',
    title: 'Cambios en el Bienestar (VC, VE y ΔEC)',
    subtitle: 'Dependencia de trayectoria, variación compensatoria, variación equivalente, excedente del consumidor y cotas de Laspeyres y Paasche.',
    simulatorLink: 'slutsky',
  },
  {
    id: 'preferencias-reveladas',
    order: 7,
    shortTitle: 'Pref. Reveladas',
    title: 'Preferencias Reveladas (WARP, SARP y GARP)',
    subtitle: 'Relaciones R^D, P^D y R, axiomas WARP/SARP/GARP, integrabilidad, Teorema de Afriat y el índice CCEI.',
    simulatorLink: 'revealed',
  },
  {
    id: 'cobb-douglas-ces',
    order: 8,
    shortTitle: 'Cobb-Douglas y CES',
    title: 'Funciones de Utilidad Cobb-Douglas y CES',
    subtitle: 'Elasticidad de sustitución σ = 1/(1−ρ), demandas exactas, funciones de gasto y convergencia a los casos límite.',
    simulatorLink: 'optimal',
  },
];

export function getTopicById(id) {
  return TOPICS.find((t) => t.id === id) || TOPICS[0];
}
