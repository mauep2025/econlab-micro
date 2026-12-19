/**
 * EconLab Micro — Original Graduate Study Content (Topics 3 & 4)
 * Topic 3: Optimización del Consumidor (UMP & KT) | Topic 4: Demandas Marshalliana/Hicksiana y Dualidad
 */

export const OPTIMIZATION_STUDY = {
  optimizacion: {
    summary:
      'El Problema de Maximización de Utilidad (UMP) selecciona la canasta óptima $x^M(p, m)$ dentro del conjunto presupuestario $B(p,m)$. El marco de Kuhn-Tucker unifica soluciones interiores, soluciones de esquina y análisis de sensibilidad vía el Teorema de la Envolvente.',
    blocks: [
      {
        kind: 'formula',
        badge: 'Formulación UMP',
        title: 'Problema del consumidor y Lagrangiano de Kuhn-Tucker',
        body: 'Dados precios $p = (p_1, p_2) \\gg 0$ e ingreso monetario $m > 0$, el consumidor resuelve:',
        formula: '\\max_{x_1, x_2} u(x_1, x_2) \\quad \\text{s.a.} \\quad m \\ge p_1 x_1 + p_2 x_2, \\;\\; x_1 \\ge 0, \\;\\; x_2 \\ge 0',
        bullets: [
          'Lagrangiano: $\\mathcal{L} = u(x_1, x_2) + \\mu_{rp}(m - p_1 x_1 - p_2 x_2) + \\mu_1 x_1 + \\mu_2 x_2$.',
          'Condiciones de primer orden (CPO): $u_i - \\mu_{rp} p_i + \\mu_i = 0$, holgura complementaria $\\mu_i x_i = 0$ con $\\mu_i \\ge 0, x_i \\ge 0$, y $\\mu_{rp}(m - p \\cdot x) = 0$.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Condiciones de Óptimo',
        title: 'Equimarginalidad, soluciones de esquina y condiciones de Inada',
        body: 'Bajo monotonía (que fuerza $m = p_1 x_1 + p_2 x_2$ con $\\mu_{rp} > 0$) y cuasiconcavidad estricta, las condiciones de Kuhn-Tucker caracterizan tres regímenes:',
        bullets: [
          '<strong>Solución interior ($x_1 > 0, x_2 > 0$):</strong> $\\mu_1 = \\mu_2 = 0 \\implies \\text{TMS} = \\frac{p_1}{p_2} \\iff \\frac{UMg_{x_1}}{p_1} = \\frac{UMg_{x_2}}{p_2}$ (igualdad de utilidad marginal por peso gastado).',
          '<strong>Esquina en $x_1$ ($x_1 = m/p_1, x_2 = 0$):</strong> $\\mu_1 = 0, \\mu_2 \\ge 0 \\implies \\text{TMS} \\ge \\frac{p_1}{p_2}$.',
          '<strong>Esquina en $x_2$ ($x_1 = 0, x_2 = m/p_2$):</strong> $\\mu_2 = 0, \\mu_1 \\ge 0 \\implies \\text{TMS} \\le \\frac{p_1}{p_2}$.',
          '<strong>Condiciones de Inada:</strong> Si $\\lim_{x_1 \\to 0} \\text{TMS} = \\infty$ (para todo $x_2 > 0$), necesariamente $x_1^M > 0$; si $\\lim_{x_2 \\to 0} \\text{TMS} = 0$, necesariamente $x_2^M > 0$.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Teoremas Generales',
        title: 'Unicidad, Ley de Walras y Teorema de la Envolvente',
        body: 'Las propiedades globales de $u$ garantizan estructura sobre la solución y la función de valor $V(p, m) = u(x^M(p, m))$:',
        bullets: [
          '<strong>Unicidad:</strong> Si $u$ es estrictamente cuasicóncava y el conjunto presupuestario es convexo, $x^M(p, m)$ es <strong>única</strong> (función univaluada).',
          '<strong>Ley de Walras:</strong> Si $u$ satisface no saciabilidad local (o monotonía), el presupuesto se agota: $p \\cdot x^M(p, m) = m$.',
          '<strong>Teorema de la Envolvente:</strong> $\\frac{\\partial V(p,m)}{\\partial \\theta} = \\left.\\frac{\\partial \\mathcal{L}}{\\partial \\theta}\\right|_{*}$. En el UMP implica $\\frac{\\partial V}{\\partial m} = \\mu_{rp}^* \\ge 0$ (utilidad marginal del ingreso) y $\\frac{\\partial V}{\\partial p_i} = -\\mu_{rp}^* x_i^M \\le 0$.',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Caso Clásico',
        title: '¿Cuándo ocurre solución de esquina en la utilidad cuasilineal?',
        body: 'Para $u(x_1, x_2) = \\alpha\\sqrt{x_1} + x_2$, la condición de Inada se cumple en $x_1$ ($\\lim_{x_1 \\to 0} \\text{TMS} = \\infty$), pero <em>no</em> en $x_2$. Por ello $x_1^M$ siempre es positivo, mientras que $x_2^M > 0$ solo si el ingreso supera el umbral crítico $m > p_1 x_1^{\\text{int}} = \\frac{\\alpha^2 p_2^2}{4 p_1}$. Debajo de ese umbral, Kuhn-Tucker impone $x_2^M = 0$ y $x_1^M = m/p_1$.',
      },
    ],
    flashcards: [
      {
        id: 'opt-1',
        front: '¿Qué condición de Kuhn-Tucker caracteriza una solución de esquina con $x_1^M > 0$ y $x_2^M = 0$?',
        back: '$\\mu_1 = 0$ y $\\mu_2 \\ge 0$, lo que produce $\\frac{UMg_{x_1}}{p_1} \\ge \\frac{UMg_{x_2}}{p_2}$, es decir, $\\text{TMS} \\ge \\frac{p_1}{p_2}$ evaluada en $(m/p_1, 0)$.',
      },
      {
        id: 'opt-2',
        front: '¿Qué garantizan las condiciones de Inada en el UMP?',
        back: 'Descartan soluciones de esquina. Si $\\lim_{x_1 \\to 0} \\text{TMS} = \\infty$, entonces $x_1^M > 0$; si $\\lim_{x_2 \\to 0} \\text{TMS} = 0$, entonces $x_2^M > 0$. La Cobb-Douglas cumple ambas; la cuasilineal $\\alpha\\sqrt{x_1}+x_2$ solo cumple la de $x_1$.',
      },
      {
        id: 'opt-3',
        front: '¿Qué significa económicamente el multiplicador de Lagrange $\\mu_{rp}^*$ (o $\\lambda^*$) de la restricción presupuestaria?',
        back: 'Por el Teorema de la Envolvente, $\\mu_{rp}^*(p, m) = \\frac{\\partial V(p,m)}{\\partial m}$: mide la <strong>utilidad marginal del ingreso</strong> (cuánto aumenta la máxima utilidad alcanzable ante un peso adicional de ingreso).',
      },
      {
        id: 'opt-4',
        front: '¿Basta la cuasiconcavidad estricta para garantizar que $x^M(p, m)$ sea única si la restricción presupuestaria no es convexa (p. ej., con descuentos por volumen)?',
        back: '<strong>No.</strong> La prueba de unicidad requiere tanto cuasiconcavidad estricta de $u$ como <strong>convexidad del conjunto presupuestario</strong> $B$. Con descuentos por volumen, el conjunto factible puede ser no convexo y admitir dos tangencias óptimas.',
      },
      {
        id: 'opt-5',
        front: '¿El cumplimiento de la Ley de Walras ($p \\cdot x^M = m$) implica que las preferencias son monótonas?',
        back: '<strong>No.</strong> Monotonía $\\implies$ Ley de Walras, pero el recíproco es falso: un consumidor con un bien ($x_1$) y un mal ($x_2$) no tiene preferencias monótonas, pero agota todo su ingreso comprando únicamente el bien $x_1$.',
      },
      {
        id: 'opt-6',
        front: 'En $u(x_1, x_2) = \\alpha\\sqrt{x_1} + x_2$, ¿para qué rango de ingreso $m$ se obtiene una solución interior ($x_2^M > 0$)?',
        back: 'El candidato interior es $x_1^{\\text{int}} = \\left(\\frac{\\alpha p_2}{2 p_1}\\right)^2$, cuyo costo es $p_1 x_1^{\\text{int}} = \\frac{\\alpha^2 p_2^2}{4 p_1}$. La solución es interior si y solo si $m > \\frac{\\alpha^2 p_2^2}{4 p_1}$.',
      },
      {
        id: 'opt-7',
        front: 'Si $p_1, p_2$ y $m$ se multiplican simultáneamente por un factor $t > 0$, ¿cómo cambia el conjunto presupuestario?',
        back: 'Permanece <strong>exactamente idéntico</strong> ($tp \\cdot x \\le tm \\iff p \\cdot x \\le m$). De ahí se sigue inmediatamente la homogeneidad de grado 0 de $x^M(p,m)$ y $V(p,m)$ (ausencia de ilusión monetaria).',
      },
    ],
  },

  demandas: {
    summary:
      'La dualidad vincula el problema primal (UMP: maximizar utilidad dado ingreso $m$) con el problema dual (EMP: minimizar gasto dada utilidad $u_0$). A partir de $V(p,m)$ y $e(p,u)$ se recuperan las demandas vía la Identidad de Roy y el Lema de Shephard.',
    blocks: [
      {
        kind: 'formula',
        badge: 'Primal (UMP)',
        title: 'Utilidad indirecta $V(p,m)$, Identidad de Roy y leyes de agregación',
        body: 'La función de utilidad indirecta $V(p,m) = u(x^M(p,m))$ es no creciente en $p$, no decreciente en $m$, homogénea de grado 0 en $(p,m)$ y <strong>cuasiconvexa</strong> en $(p,m)$.',
        formula: 'x_i^M(p, m) = -\\frac{\\partial V(p, m) / \\partial p_i}{\\partial V(p, m) / \\partial m} \\qquad \\text{(Identidad de Roy)}',
        bullets: [
          '<strong>Agregación de Engel:</strong> $\\sum_{i=1}^n \\varepsilon_{x_i, m} S_i = 1$ (promedio ponderado por participación del gasto $S_i = p_i x_i / m$).',
          '<strong>Agregación de Cournot:</strong> $\\sum_{i=1}^n \\varepsilon_{x_i, p_j} S_i = -S_j$.',
          '<strong>Agregación de Euler (homogeneidad grado 0):</strong> $\\sum_{i=1}^n \\varepsilon_{x_j, p_i} + \\varepsilon_{x_j, m} = 0$.',
        ],
      },
      {
        kind: 'formula',
        badge: 'Dual (EMP)',
        title: 'Problema de Minimización del Gasto (EMP) y Lema de Shephard',
        body: 'El EMP resuelve $\\min_{h \\ge 0} p \\cdot h$ s.a. $u(h) \\ge u_0$. Su solución es la <strong>demanda hicksiana (compensada)</strong> $h(p, u_0)$ y su función de valor es la <strong>función de gasto</strong> $e(p, u_0) = p \\cdot h(p, u_0)$.',
        formula: '\\frac{\\partial e(p, u)}{\\partial p_i} = h_i(p, u) \\ge 0 \\qquad \\text{(Lema de Shephard)}',
        bullets: [
          '<strong>Propiedades de $e(p, u)$:</strong> no decreciente en $p$ y en $u$, homogénea de grado 1 en $p$, y <strong>cóncava en $p$</strong>.',
          '<strong>Propiedades de $h(p, u)$:</strong> homogénea de grado 0 en $p$; su matriz jacobiana $[\\partial h_i / \\partial p_j] = [\\partial^2 e / \\partial p_i \\partial p_j]$ es simétrica y semidefinida negativa.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Dualidad',
        title: 'Las 6 proposiciones de dualidad (UMP ↔ EMP)',
        body: 'Bajo continuidad y monotonía de $u$, los problemas primal y dual satisfacen seis identidades fundamentales:',
        formula: '\\begin{aligned} &\\text{(1) } h(p, V(p,m)) = x^M(p,m) && \\text{(4) } x^M(p, e(p,u)) = h(p,u) \\\\ &\\text{(2) } e(p, V(p,m)) = m && \\text{(5) } V(p, e(p,u)) = u \\\\ &\\text{(3) } \\mu_u(p, V(p,m)) = \\frac{1}{\\mu_{rp}(p,m)} && \\text{(6) } \\mu_{rp}(p, e(p,u)) = \\frac{1}{\\mu_u(p,u)} \\end{aligned}',
      },
      {
        kind: 'intuition',
        badge: 'Intuición Económica',
        title: '¿Por qué es cóncava en precios la función de gasto $e(p, u)$?',
        body: 'Si un precio sube manteniendo fija la canasta inicial $h^0$, el gasto crecería linealmente ($p \\cdot h^0$). Sin embargo, un consumidor racional puede <em>reoptimizar</em> sustituyendo el bien encarecido por otros más baratos para seguir alcanzando $u_0$, logrando un gasto mínimo siempre menor o igual a esa cota lineal. Geométricamente, el mínimo de funciones lineales es siempre cóncavo.',
      },
    ],
    flashcards: [
      {
        id: 'dem-1',
        front: 'Enuncia la Identidad de Roy y explica de dónde proviene.',
        back: '$x_i^M(p, m) = -\\frac{\\partial V/\\partial p_i}{\\partial V/\\partial m}$. Se deriva directamente del Teorema de la Envolvente aplicado al UMP: $\\partial V/\\partial p_i = -\\mu_{rp}^* x_i^M$ y $\\partial V/\\partial m = \\mu_{rp}^*$.',
      },
      {
        id: 'dem-2',
        front: '¿Qué propiedad de curvatura tiene $V(p, m)$ en $(p, m)$ y cuál es su intuición?',
        back: '$V(p, m)$ es <strong>cuasiconvexa</strong> en $(p, m)$: el consumidor prefiere (o es indiferente a) precios e ingresos extremos frente a su combinación promedio, porque puede reajustar su consumo aprovechando precios relativos favorables.',
      },
      {
        id: 'dem-3',
        front: '¿Cambian $x^M(p,m)$, $V(p,m)$, $h(p,u)$ y $e(p,u)$ bajo una transformación monótona creciente de $u$?',
        back: '$x^M(p,m)$ es <strong>invariante</strong>; en cambio, $V(p,m)$, $h(p,u)$ y $e(p,u)$ <strong>sí cambian</strong> como funciones de $u$ (pues cambia la etiqueta numérica del nivel de utilidad $u_0$).',
      },
      {
        id: 'dem-4',
        front: 'Escribe las leyes de agregación de Engel, Cournot y Euler en términos de elasticidades.',
        back: '<strong>Engel:</strong> $\\sum_i \\varepsilon_{x_i,m} S_i = 1$. <strong>Cournot:</strong> $\\sum_i \\varepsilon_{x_i,p_j} S_i = -S_j$. <strong>Euler:</strong> $\\sum_i \\varepsilon_{x_j,p_i} + \\varepsilon_{x_j,m} = 0$.',
      },
      {
        id: 'dem-5',
        front: '¿Qué implica la concavidad en precios de $e(p, u)$ sobre su Hessiano $[\\partial^2 e / \\partial p_i \\partial p_j]$?',
        back: 'Implica que el Hessiano de precios (que por Lema de Shephard coincide con $[\\partial h_i/\\partial p_j]$) es <strong>semidefinido negativo</strong>. En particular, los efectos sustitución propios satisfacen $\\partial h_i/\\partial p_i \\le 0$ (Ley de la Demanda Compensada).',
      },
      {
        id: 'dem-6',
        front: '¿Cómo se relacionan los multiplicadores de Lagrange del UMP ($\\mu_{rp}$) y del EMP ($\\mu_u$)?',
        back: 'Son recíprocos en el equilibrio dual: $\\mu_u(p, V(p,m)) = \\frac{1}{\\mu_{rp}(p,m)}$ (se prueba diferenciando $e(p, V(p,m)) = m$ respecto a $m$: $\\frac{\\partial e}{\\partial u} \\frac{\\partial V}{\\partial m} = 1$).',
      },
      {
        id: 'dem-7',
        front: '¿De qué grado son homogéneas $x^M(p,m)$, $V(p,m)$, $h(p,u)$ y $e(p,u)$?',
        back: '$x^M$ y $V$ son homogéneas de grado <strong>0</strong> en $(p,m)$; $h$ es homogénea de grado <strong>0</strong> en $p$; y $e(p,u)$ es homogénea de grado <strong>1</strong> en $p$.',
      },
    ],
  },
};
