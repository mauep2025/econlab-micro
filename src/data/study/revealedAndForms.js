/**
 * EconLab Micro — Original Graduate Study Content (Topics 7 & 8)
 * Topic 7: Preferencias Reveladas (WARP, SARP, GARP, Afriat, CCEI)
 * Topic 8: Funciones Cobb-Douglas y CES
 */

export const REVEALED_AND_FORMS_STUDY = {
  'preferencias-reveladas': {
    summary:
      'La teoría de preferencias reveladas abandona el supuesto de una función de utilidad observable y pregunta directamente: dado un conjunto finito de precios y elecciones observadas $\\{(p^t, x^t)\\}_{t=1}^T$, ¿es el comportamiento consistente con la maximización de alguna función de utilidad?',
    blocks: [
      {
        kind: 'definition',
        badge: 'Relaciones Binarias',
        title: 'Preferencia revelada directa ($R^D$), estricta ($P^D$) e indirecta ($R$)',
        body: 'Dadas observaciones $(p^s, x^s)$ y $(p^t, x^t)$ con gasto observado $p^s \\cdot x^s = m^s$:',
        bullets: [
          '<strong>Directamente revelada preferida ($x^s R^D x^t$):</strong> $p^s \\cdot x^s \\ge p^s \\cdot x^t$ (cuando el consumidor eligió $x^s$, la canasta $x^t$ era asequible).',
          '<strong>Estrictamente directamente revelada preferida ($x^s P^D x^t$):</strong> $p^s \\cdot x^s > p^s \\cdot x^t$ ($x^t$ estaba estrictamente en el interior del conjunto presupuestario de $s$).',
          '<strong>Indirectamente revelada preferida ($x^s R x^t$):</strong> Cierre transitivo de $R^D$; existe una cadena $x^s R^D x^{k_1} R^D \\dots R^D x^t$.',
        ],
      },
      {
        kind: 'axiom',
        badge: 'Axiomas',
        title: 'WARP, SARP y GARP',
        body: 'Los tres axiomas imponen niveles crecientes de consistencia sobre las elecciones observadas:',
        bullets: [
          '<strong>WARP (Axioma Débil):</strong> Si $x^s \\neq x^t$ y $x^s R^D x^t$, entonces $\\neg(x^t R^D x^s)$ (equivale a $p^s \\cdot x^s \\ge p^s \\cdot x^t \\implies p^t \\cdot x^t < p^t \\cdot x^s$).',
          '<strong>SARP (Axioma Fuerte):</strong> Si $x^s \\neq x^t$ y $x^s R x^t$, entonces $\\neg(x^t R x^s)$. Necesario y suficiente para racionalización por preferencias <em>estrictamente convexas</em> (función de demanda univaluada).',
          '<strong>GARP (Axioma Generalizado):</strong> Si $x^s R x^t$, entonces $\\neg(x^t P^D x^s)$ (es decir, $p^t \\cdot x^t \\le p^t \\cdot x^s$). Permite zonas de indiferencia y soluciones múltiples (como sustitutos perfectos).',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Teoremas Fundamentales',
        title: 'Implicaciones de WARP, Integrabilidad y Teorema de Afriat (1967)',
        body: 'Los axiomas de preferencia revelada conectan directamente con el análisis diferencial clásico y con datos finitos:',
        bullets: [
          '<strong>WARP + Ley de Walras:</strong> Implican homogeneidad grado 0 de $x(p,m)$, la Ley de Demanda Compensada ($\\Delta p \\cdot \\Delta x \\le 0$) y semidefinidez negativa de la matriz de Slutsky. Con $n = 2$ bienes garantizan racionalizabilidad; con $n > 2$ bienes WARP <em>no</em> implica simetría de Slutsky ni transitividad (se requiere SARP).',
          '<strong>Teorema de Integrabilidad (Jehle & Reny):</strong> Una función diferenciable $x(p,m)$ es generada por una utilidad monótona y cuasicóncava si cumple Ley de Walras y tiene matriz de Slutsky simétrica y semidefinida negativa.',
          '<strong>Teorema de Afriat (1967):</strong> Un conjunto finito de datos $\\{(p^t, x^t)\\}$ satisface <strong>GARP</strong> si y solo si existe una función de utilidad continua, localmente no saciada, monótona y <strong>cóncava</strong> que racionaliza exactamente los datos.',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Medida Empírica',
        title: 'Índice de Eficiencia Crítica de Costo (CCEI) y Andreoni & Miller (2002)',
        body: 'Como GARP es una prueba binaria («cumple o viola»), Afriat propuso el <strong>CCEI ($e^* \\in [0, 1]$)</strong>: el mayor factor $e$ tal que al contraer todos los presupuestos a $e \\cdot p^s x^s$ desaparecen las violaciones de $\\text{GARP}(e)$. Un $e^* = 1$ indica consistencia exacta; valores $e^* \\ge 0.95$ (umbral de Varian) señalan desviaciones menores. En el experimento de altruismo de Andreoni y Miller (2002), más del 98% de los participantes resultaron consistentes con GARP bajo este criterio.',
        formula: 'x^s R^D(e) x^t \\iff e \\cdot p^s x^s \\ge p^s x^t, \\qquad \\text{CCEI} = \\sup\\{e \\in [0,1] : \\text{GARP}(e) \\text{ se cumple}\\}',
      },
    ],
    flashcards: [
      {
        id: 'rev-1',
        front: '¿Qué diferencia clave separa a GARP de SARP?',
        back: '<strong>SARP</strong> exige que si $x^s R x^t$ ($x^s \\neq x^t$), entonces $\\neg(x^t R x^s)$, excluyendo empates presupuestarios. <strong>GARP</strong> solo prohíbe $x^t P^D x^s$, permitiendo indiferencia entre canastas distintas sobre el mismo hiperplano presupuestario (p. ej., sustitutos perfectos).',
      },
      {
        id: 'rev-2',
        front: '¿Qué establece exactamente el Teorema de Afriat (1967)?',
        back: 'Un conjunto finito de observaciones $\\{(p^t, x^t)\\}_{t=1}^T$ satisface <strong>GARP</strong> si y solo si existe una función de utilidad continua, monótona, localmente no saciada y <strong>cóncava</strong> que racionaliza dichos datos.',
      },
      {
        id: 'rev-3',
        front: '¿Por qué es diferente el alcance de WARP en $n = 2$ bienes frente a $n \\ge 3$ bienes?',
        back: 'Con $n = 2$ bienes, WARP + Ley de Walras garantiza transitividad y simetría de Slutsky. Con $n \\ge 3$ bienes, una demanda puede cumplir WARP y aun así tener ciclos de preferencia de orden $\\ge 3$ y matriz de Slutsky asimétrica (requiere SARP).',
      },
      {
        id: 'rev-4',
        front: '¿Qué mide el Índice de Eficiencia Crítica de Costo (CCEI) de Afriat?',
        back: 'Mide la fracción mínima de presupuesto ($1 - \\text{CCEI}$) que el consumidor «desperdicia» por inconsistencias. Formalmente, es el mayor $e \\in [0,1]$ tal que las elecciones satisfacen $\\text{GARP}(e)$ al reemplazar $p^s x^s$ por $e \\cdot p^s x^s$.',
      },
      {
        id: 'rev-5',
        front: '¿Garantiza un conjunto finito de observaciones consistente con GARP predicciones únicas fuera de muestra?',
        back: '<strong>No.</strong> Infinitas funciones de utilidad distintas pueden racionalizar los mismos datos finitos (coincidiendo en la $\\text{TMS}$ en los puntos observados) y ordenar de forma opuesta canastas fuera de muestra.',
      },
      {
        id: 'rev-6',
        front: '¿Qué desigualdad resume la Ley de Demanda Compensada derivada de WARP + compensación de Slutsky?',
        back: '$\\Delta p \\cdot \\Delta x = (p^1 - p^0) \\cdot (x^1 - x^0) \\le 0$ cuando $m^1 = p^1 \\cdot x^0$. En forma diferencial conduce a $dp^\\top S\\, dp \\le 0$ (semidefinidez negativa de la matriz de Slutsky).',
      },
      {
        id: 'rev-7',
        front: '¿Qué mostró empíricamente Andreoni y Miller (2002) al aplicar GARP al altruismo?',
        back: 'En juegos del dictador con presupuestos lineales variables, más del 98% de los sujetos tuvieron $\\text{CCEI} \\ge 0.95$, demostrando que las preferencias sociales (egoístas, Rawlsianas/Leontief o utilitarias) son racionalizables mediante funciones de utilidad bien comportadas (como la CES).',
      },
    ],
  },

  'cobb-douglas-ces': {
    summary:
      'Las familias Cobb-Douglas y CES (Elasticidad de Sustitución Constante) son los bloques paramétricos estándar en teoría aplicada y econometría de demanda, ya que anidan como casos límite los sustitutos perfectos, Cobb-Douglas y complementos perfectos.',
    blocks: [
      {
        kind: 'formula',
        badge: 'Cobb-Douglas',
        title: 'Función Cobb-Douglas y sus funciones duales exactas',
        body: 'Para $u(x_1, x_2) = x_1^\\alpha x_2^\\beta$ (con $\\alpha, \\beta > 0$; normalizable a $\\alpha + \\beta = 1$ sin alterar preferencias):',
        formula: 'x_1^M = \\frac{\\alpha}{\\alpha+\\beta}\\frac{m}{p_1}, \\qquad x_2^M = \\frac{\\beta}{\\alpha+\\beta}\\frac{m}{p_2}, \\qquad \\text{TMS} = \\frac{\\alpha}{\\beta}\\frac{x_2}{x_1}',
        bullets: [
          '<strong>Participación del gasto constante:</strong> $S_1 = \\frac{\\alpha}{\\alpha+\\beta}$ y $S_2 = \\frac{\\beta}{\\alpha+\\beta}$, independientemente de precios e ingreso.',
          '<strong>Elasticidades exactas:</strong> $\\varepsilon_{x_1, p_1} = -1$, $\\varepsilon_{x_1, p_2} = 0$ (bienes brutos independientes), $\\varepsilon_{x_1, m} = 1$ (homotética), y elasticidad de sustitución $\\sigma = 1$.',
          '<strong>Función de gasto (con $\\alpha + \\beta = 1$):</strong> $e(p, u) = u \\left(\\frac{p_1}{\\alpha}\\right)^\\alpha \\left(\\frac{p_2}{1-\\alpha}\\right)^{1-\\alpha}$.',
        ],
      },
      {
        kind: 'formula',
        badge: 'Familia CES',
        title: 'Función CES, $\\text{TMS}$ y Elasticidad de Sustitución $\\sigma$',
        body: 'La especificación general es $u(x_1, x_2) = (\\alpha x_1^\\rho + \\beta x_2^\\rho)^{\\gamma/\\rho}$ con $\\alpha, \\beta, \\gamma > 0$ y $-\\infty < \\rho \\le 1$ (en su forma homotética normalizada, $\\gamma = 1$ y $\\beta = 1 - \\alpha$):',
        formula: '\\text{TMS} = \\frac{\\alpha}{\\beta}\\left(\\frac{x_2}{x_1}\\right)^{1-\\rho}, \\qquad \\sigma \\equiv \\frac{\\partial \\ln(x_2/x_1)}{\\partial \\ln \\text{TMS}} = \\frac{1}{1 - \\rho} > 0',
        bullets: [
          '<strong>Demanda marshalliana (con $\\beta = 1-\\alpha$):</strong> $x_1^M = \\frac{m}{p_1 + p_2 \\left(\\frac{1-\\alpha}{\\alpha}\\frac{p_1}{p_2}\\right)^\\sigma}$, equivalente a $x_1^M = \\frac{\\alpha^\\sigma p_1^{-\\sigma}}{\\alpha^\\sigma p_1^{1-\\sigma} + (1-\\alpha)^\\sigma p_2^{1-\\sigma}} m$.',
          '<strong>Función de gasto (con $\\gamma = 1, \\beta = 1-\\alpha$):</strong> $e(p, u) = u \\left(\\alpha^\\sigma p_1^{1-\\sigma} + (1-\\alpha)^\\sigma p_2^{1-\\sigma}\\right)^{\\frac{1}{1-\\sigma}}$.',
          '<strong>Nota de convención:</strong> En este curso se usa $\\sigma = \\frac{1}{1-\\rho} > 0$. Algunos artículos empíricos (como Andreoni & Miller, 2002) definen $\\sigma_{\\text{AM}} = \\frac{1}{\\rho-1} = -\\sigma < 0$; el signo cambia, pero el grado de curvatura económica es idéntico.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Casos Límite',
        title: 'Espectro continuo controlado por $\\rho$ (y $\\sigma$)',
        body: 'Variando únicamente el parámetro $\\rho \\in (-\\infty, 1]$, la CES recorre todas las preferencias homotéticas clásicas:',
        bullets: [
          '<strong>$\\rho \\to 1$ ($\\sigma \\to \\infty$):</strong> <em>Sustitutos perfectos</em> ($u = \\alpha x_1 + \\beta x_2$, curvas de indiferencia rectas).',
          '<strong>$\\rho \\to 0$ ($\\sigma \\to 1$):</strong> <em>Cobb-Douglas</em> ($u = x_1^\\alpha x_2^{1-\\alpha}$, demostrado mediante la regla de L\'Hôpital sobre $\\ln u$).',
          '<strong>$\\rho \\to -\\infty$ ($\\sigma \\to 0$):</strong> <em>Complementos perfectos / Leontief</em> ($u = \\min\\{x_1, x_2\\}$, curvas en ángulo recto).',
          '<strong>$\\rho > 1$:</strong> Las curvas de indiferencia se vuelven cóncavas al origen (preferencias <em>no</em> cuasicóncavas: el óptimo cae siempre en una esquina).',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Intuición Económica',
        title: '¿Cómo responde la participación del gasto $S_1$ cuando sube $p_1$ en una CES?',
        body: 'En la CES, $\\frac{S_1}{S_2} = \\left(\\frac{\\alpha}{1-\\alpha}\\right)^\\sigma \\left(\\frac{p_1}{p_2}\\right)^{1-\\sigma}$. Si los bienes son más sustituibles que Cobb-Douglas ($\\sigma > 1$, $\\rho > 0$), un alza en $p_1$ <strong>reduce</strong> $S_1$ porque la cantidad cae más que proporcionalmente. Si son complementarios ($\\sigma < 1$, $\\rho < 0$), un alza en $p_1$ <strong>aumenta</strong> $S_1$. Exactamente en $\\sigma = 1$ (Cobb-Douglas), $S_1$ es invariante.',
      },
    ],
    flashcards: [
      {
        id: 'ces-1',
        front: '¿Cuál es la relación entre el parámetro $\\rho$ y la elasticidad de sustitución $\\sigma$ en la función CES?',
        back: '$\\sigma = \\frac{1}{1 - \\rho}$. Como $\\rho \\le 1$ para cuasiconcavidad, $\\sigma \\in (0, \\infty)$: $\\rho = 0 \\implies \\sigma = 1$ (Cobb-Douglas), $\\rho \\to 1 \\implies \\sigma \\to \\infty$ (sustitutos perfectos), $\\rho \\to -\\infty \\implies \\sigma \\to 0$ (Leontief).',
      },
      {
        id: 'ces-2',
        front: '¿Por qué la función CES converge a Cobb-Douglas cuando $\\rho \\to 0$?',
        back: 'Tomando logaritmo, $\\ln u = \\frac{\\ln(\\alpha x_1^\\rho + (1-\\alpha) x_2^\\rho)}{\\rho}$ produce la indeterminación $0/0$. Aplicando L\'Hôpital respecto a $\\rho$ en $\\rho = 0$ resulta $\\alpha \\ln x_1 + (1-\\alpha)\\ln x_2 = \\ln(x_1^\\alpha x_2^{1-\\alpha})$.',
      },
      {
        id: 'ces-3',
        front: 'En una CES con $\\sigma < 1$ ($\\rho < 0$), ¿son $x_1$ y $x_2$ complementos brutos o sustitutos brutos?',
        back: 'Son <strong>complementos brutos</strong> ($\\partial x_2^M / \\partial p_1 < 0$), aunque siguen siendo <strong>sustitutos netos</strong> ($\\partial h_2 / \\partial p_1 > 0$). Si $\\sigma > 1$ son sustitutos brutos; si $\\sigma = 1$ (Cobb-Douglas) son brutos independientes.',
      },
      {
        id: 'ces-4',
        front: '¿Qué ocurre si se fija $\\rho > 1$ en $u = (\\alpha x_1^\\rho + (1-\\alpha) x_2^\\rho)^{1/\\rho}$?',
        back: 'La función deja de ser cuasicóncava (sus curvas de indiferencia son cóncavas respecto al origen). El punto donde $\\text{TMS} = p_1/p_2$ es un <em>mínimo</em> sobre la recta presupuestaria, y el máximo se alcanza en una esquina.',
      },
      {
        id: 'ces-5',
        front: 'En Cobb-Douglas $u = x_1^\\alpha x_2^{1-\\alpha}$, ¿cuánto vale la elasticidad precio compensada $\\varepsilon_{h_1, p_1}$?',
        back: 'Por Slutsky en elasticidades: $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} S_1$. Como $\\varepsilon_{x_1, p_1} = -1$, $\\varepsilon_{x_1, m} = 1$ y $S_1 = \\alpha$, resulta $\\varepsilon_{h_1, p_1} = -(1 - \\alpha)$.',
      },
      {
        id: 'ces-6',
        front: '¿Cómo se expresa la $\\text{TMS}$ de la CES $u = (\\alpha x_1^\\rho + \\beta x_2^\\rho)^{\\gamma/\\rho}$?',
        back: '$\\text{TMS} = \\frac{\\alpha}{\\beta}\\left(\\frac{x_2}{x_1}\\right)^{1-\\rho}$. El exponente externo $\\gamma$ desaparece porque es una transformación monótona homogénea.',
      },
      {
        id: 'ces-7',
        front: 'Si sube $p_1$ en una CES con $\\rho = 0.5$ ($\\sigma = 2$), ¿sube o baja la proporción del gasto $S_1 = p_1 x_1 / m$?',
        back: '<strong>Baja.</strong> Al ser $\\sigma = 2 > 1$, la sustitución hacia el bien 2 es muy elástica, de modo que $x_1$ cae proporcionalmente más de lo que sube $p_1$, reduciendo $S_1$.',
      },
    ],
  },
};
