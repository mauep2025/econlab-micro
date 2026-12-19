/**
 * EconLab Micro — Curated Graduate Practice Bank (32 Conceptual & Theoretical Questions)
 * 4 rigorous questions per topic across all 8 core topics.
 */

export const PRACTICE_BANK = [
  // ======================== 1. PREFERENCIAS ========================
  {
    id: 'q-pref-1',
    topicId: 'preferencias',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Cuál de las siguientes implicaciones entre propiedades de las preferencias sobre $X = \\mathbb{R}_+^n$ es siempre verdadera?',
    options: [
      'No saciabilidad local implica monotonía fuerte.',
      'Monotonía fuerte implica no saciabilidad local, pero el recíproco es falso.',
      'Convexidad débil implica continuidad de las preferencias.',
      'Completitud y continuidad implican transitividad.',
    ],
    correctIndex: 1,
    explanation:
      'Si $\\succsim$ es fuertemente monótona, para toda canasta $y$ y toda bola $\\varepsilon > 0$ basta sumar $\\frac{\\varepsilon}{2}$ a cualquier bien para obtener $x \\succ y$ (cumple NSL). Sin embargo, preferencias sobre dos «males» cumplen NSL fuera del origen sin ser monótonas.',
  },
  {
    id: 'q-pref-2',
    topicId: 'preferencias',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Las preferencias lexicográficas en $\\mathbb{R}_+^2$ no admiten representación mediante una función de utilidad real. ¿Qué axioma violan exactamente?',
    options: [
      'Completitud.',
      'Transitividad.',
      'Continuidad.',
      'Monotonía fuerte.',
    ],
    correctIndex: 2,
    explanation:
      'Las preferencias lexicográficas son completas, transitivas, estrictamente monótonas y estrictamente convexas, pero sus conjuntos de contorno superior $\\succsim(y)$ e inferior $\\precsim(y)$ no son cerrados; al violar continuidad no satisfacen el Teorema de Representación.',
  },
  {
    id: 'q-pref-3',
    topicId: 'preferencias',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Si el conjunto de contorno superior $\\succsim(y)$ es convexo para todo $y \\in X$, pero existen canastas $x \\neq z$ con $x \\sim z$ tales que $0.5 x + 0.5 z \\sim x$, las preferencias son:',
    options: [
      'Estrictamente convexas.',
      'Débilmente convexas, pero no estrictamente convexas.',
      'No convexas.',
      'Incompletas.',
    ],
    correctIndex: 1,
    explanation:
      'La convexidad débil permite combinaciones convexas indiferentes a los extremos (tramos lineales en las curvas de indiferencia, como en sustitutos perfectos). La convexidad estricta exigiría $0.5x + 0.5z \\succ x$.',
  },
  {
    id: 'q-pref-4',
    topicId: 'preferencias',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Qué axioma impide directamente que dos curvas de indiferencia correspondientes a niveles distintos de preferencia se crucen?',
    options: [
      'Continuidad.',
      'No saciabilidad local.',
      'Transitividad.',
      'Convexidad.',
    ],
    correctIndex: 2,
    explanation:
      'Si $A$ perteneciera a dos curvas distintas que contienen a $B$ y $C$ respectivamente ($B \\succ C$), entonces $A \\sim B$ y $A \\sim C$ implicarían por transitividad $B \\sim C$, generando una contradicción.',
  },

  // ======================== 2. FUNCIONES DE UTILIDAD ========================
  {
    id: 'q-util-1',
    topicId: 'utilidad',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Sea $u(x_1, x_2) = x_1^{1/2} x_2^{1/2}$ y considere la transformación $v(x_1, x_2) = \\ln u(x_1, x_2) + 10$. ¿Cuál afirmación es correcta?',
    options: [
      '$v$ representa las mismas preferencias y es homogénea de grado $1$.',
      '$v$ representa las mismas preferencias, es homotética, pero ya no es homogénea.',
      '$v$ altera la $\\text{TMS}$ porque cambia el grado de homogeneidad.',
      '$v$ deja de ser estrictamente cuasicóncava al aplicar el logaritmo.',
    ],
    correctIndex: 1,
    explanation:
      'Como $f(t) = \\ln(t) + 10$ es estrictamente creciente para $t > 0$, $v$ preserva el orden de preferencias, la $\\text{TMS} = x_2/x_1$, la cuasiconcavidad estricta y la homoteticidad. Sin embargo, $v(\\lambda x) = v(x) + \\ln\\lambda$, por lo que deja de ser homogénea.',
  },
  {
    id: 'q-util-2',
    topicId: 'utilidad',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Al evaluar el criterio del Hessiano orlado $\\tilde{H}_2$ para verificar cuasiconcavidad estricta en $n = 2$ bienes, ¿qué signo suficiente se requiere sobre $|\\tilde{H}_2|$?',
    options: [
      '$|\\tilde{H}_2| < 0$ en todo el dominio.',
      '$|\\tilde{H}_2| > 0$ en todo el dominio.',
      '$|\\tilde{H}_2| = 0$ a lo largo de la curva de indiferencia.',
      'El mismo signo que el primer menor del Hessiano ordinario $|H_1|$.',
    ],
    correctIndex: 1,
    explanation:
      'La condición suficiente de cuasiconcavidad estricta exige que los menores principales líderes del Hessiano orlado alternen signo comenzando con positivo: $|\\tilde{H}_2| > 0$, $|\\tilde{H}_3| < 0$, $\\dots$, $(-1)^n |\\tilde{H}_n| > 0$.',
  },
  {
    id: 'q-util-3',
    topicId: 'utilidad',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Considere $u(x_1, x_2) = x_1^2 x_2^2$ sobre $\\mathbb{R}_{++}^2$. ¿Cuál descripción de sus propiedades de curvatura es exacta?',
    options: [
      'Es estrictamente cóncava y estrictamente cuasicóncava.',
      'No es cóncava, pero sí es estrictamente cuasicóncava.',
      'No es ni cóncava ni cuasicóncava.',
      'Es cóncava pero no homotética.',
    ],
    correctIndex: 1,
    explanation:
      'Como $u(\\lambda x) = \\lambda^4 u(x)$ tiene rendimientos crecientes a escala, no es cóncava ($u_{11} = 2x_2^2 > 0$). Sin embargo, $u = (x_1^{1/2} x_2^{1/2})^4$ es una transformación estrictamente creciente de una función estrictamente cuasicóncava, por lo que sus conjuntos $CS$ son estrictamente convexos.',
  },
  {
    id: 'q-util-4',
    topicId: 'utilidad',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Qué ocurre con la $\\text{TMS}$ de la función cuasilineal $u(x_1, x_2) = x_1^{1/2} + x_2$ al duplicar ambos consumos de $(x_1, x_2)$ a $(2x_1, 2x_2)$?',
    options: [
      'Permanece constante porque la función es homotética.',
      'Se reduce por un factor $1/\\sqrt{2}$, demostrando que la función no es homotética.',
      'Aumenta por un factor $\\sqrt{2}$.',
      'Se vuelve igual a $1$.',
    ],
    correctIndex: 1,
    explanation:
      'Tenemos $\\text{TMS}(x_1, x_2) = \\frac{1}{2\\sqrt{x_1}}$. Al evaluar en $(2x_1, 2x_2)$, $\\text{TMS}(2x_1, 2x_2) = \\frac{1}{2\\sqrt{2x_1}} = \\frac{1}{\\sqrt{2}}\\text{TMS}(x_1, x_2) \\neq \\text{TMS}(x_1, x_2)$, confirmando que no es homotética.',
  },

  // ======================== 3. OPTIMIZACIÓN ========================
  {
    id: 'q-opt-1',
    topicId: 'optimizacion',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'En el UMP con restricciones de no negatividad (Kuhn-Tucker), si la solución óptima cumple $x_1^M = m/p_1 > 0$ y $x_2^M = 0$, ¿qué desigualdad debe cumplirse en el óptimo?',
    options: [
      '$\\text{TMS}(x_1^M, 0) \\le \\frac{p_1}{p_2}$.',
      '$\\text{TMS}(x_1^M, 0) \\ge \\frac{p_1}{p_2}$.',
      '$\\text{TMS}(x_1^M, 0) = \\frac{p_2}{p_1}$.',
      '$\\mu_1 > 0$ y $\\mu_2 = 0$.',
    ],
    correctIndex: 1,
    explanation:
      'Por holgura complementaria, $x_1^M > 0 \\implies \\mu_1 = 0$ ($u_1 = \\mu_{rp} p_1$) y $x_2^M = 0 \\implies \\mu_2 \\ge 0$ ($u_2 = \\mu_{rp} p_2 - \\mu_2 \\le \\mu_{rp} p_2$). Dividiendo resulta $\\frac{u_1}{u_2} = \\text{TMS} \\ge \\frac{p_1}{p_2}$.',
  },
  {
    id: 'q-opt-2',
    topicId: 'optimizacion',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Qué establece el Teorema de la Envolvente aplicado al multiplicador presupuestario $\\mu_{rp}^*$ en el UMP?',
    options: [
      '$\\frac{\\partial V(p,m)}{\\partial m} = \\mu_{rp}^*$ y $\\frac{\\partial V(p,m)}{\\partial p_i} = -\\mu_{rp}^* x_i^M$.',
      '$\\frac{\\partial V(p,m)}{\\partial m} = \\frac{1}{\\mu_{rp}^*}$ y $\\frac{\\partial V(p,m)}{\\partial p_i} = x_i^M$.',
      '$\\frac{\\partial V(p,m)}{\\partial p_i} = \\mu_{rp}^* p_i$.',
      'Solo se aplica cuando las preferencias son homotéticas.',
    ],
    correctIndex: 0,
    explanation:
      'Por el Teorema de la Envolvente, $\\frac{\\partial V^*}{\\partial \\theta} = \\left.\\frac{\\partial \\mathcal{L}}{\\partial \\theta}\\right|_*$. Con $\\mathcal{L} = u(x) + \\mu_{rp}(m - p\\cdot x) + \\mu\\cdot x$, derivar respecto a $m$ da $\\mu_{rp}^*$ y respecto a $p_i$ da $-\\mu_{rp}^* x_i^M$.',
  },
  {
    id: 'q-opt-3',
    topicId: 'optimizacion',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Cuál de las siguientes funciones de utilidad viola la condición de Inada en $x_2$ y por tanto puede generar una solución de esquina con $x_2^M = 0$?',
    options: [
      '$u(x_1, x_2) = x_1^{0.3} x_2^{0.7}$.',
      '$u(x_1, x_2) = (0.5 x_1^{-1} + 0.5 x_2^{-1})^{-1}$.',
      '$u(x_1, x_2) = 4\\sqrt{x_1} + x_2$.',
      '$u(x_1, x_2) = \\ln x_1 + 2\\ln x_2$.',
    ],
    correctIndex: 2,
    explanation:
      'En $u = 4\\sqrt{x_1} + x_2$, $\\text{TMS} = 2/\\sqrt{x_1}$ no depende de $x_2$, por lo que $\\lim_{x_2 \\to 0} \\text{TMS} \\neq 0$. Si el ingreso es bajo ($m < 4p_2^2/p_1$), el óptimo cae en la esquina $x_2^M = 0$.',
  },
  {
    id: 'q-opt-4',
    topicId: 'optimizacion',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Suponga que un consumidor enfrenta un descuento por volumen en el bien $1$ que hace no convexo su conjunto presupuestario, mientras su utilidad $u$ es estrictamente cuasicóncava. ¿Sigue garantizada la unicidad de $x^M$?',
    options: [
      'Sí, la cuasiconcavidad estricta siempre garantiza unicidad sin importar la restricción.',
      'No, porque la prueba por contradicción usa que la combinación convexa de dos óptimos debe pertenecer al conjunto presupuestario.',
      'Sí, siempre que $u$ sea homogénea de grado $1$.',
      'Solo falla si $u$ es Leontief.',
    ],
    correctIndex: 1,
    explanation:
      'La prueba de unicidad construye $x_c = t x_A + (1-t) x_B$, que mejora estrictamente a ambos por cuasiconcavidad estricta; para obtener la contradicción es indispensable que $x_c$ sea factible (convexidad de $B$).',
  },

  // ======================== 4. DEMANDAS Y DUALIDAD ========================
  {
    id: 'q-dem-1',
    topicId: 'demandas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'En una economía de dos bienes donde el consumidor destina $S_1 = 0.4$ de su ingreso al bien $1$ y tiene elasticidad ingreso $\\varepsilon_{x_1, m} = 1.6$, ¿cuánto debe valer la elasticidad ingreso del bien $2$ ($\\varepsilon_{x_2, m}$)?',
    options: [
      '$0.60$.',
      '$0.40$.',
      '$1.00$.',
      '$-0.60$.',
    ],
    correctIndex: 0,
    explanation:
      'Por la ley de agregación de Engel, $S_1 \\varepsilon_{x_1, m} + S_2 \\varepsilon_{x_2, m} = 1$. Con $S_1 = 0.4, S_2 = 0.6$: $0.4(1.6) + 0.6\\varepsilon_{x_2, m} = 1 \\implies 0.64 + 0.6\\varepsilon_{x_2, m} = 1 \\implies \\varepsilon_{x_2, m} = 0.36/0.6 = 0.60$.',
  },
  {
    id: 'q-dem-2',
    topicId: 'demandas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Cuál combinación de propiedades describe correctamente la función de utilidad indirecta $V(p, m)$ y la función de gasto $e(p, u)$?',
    options: [
      '$V(p,m)$ es cóncava en $p$ y homogénea grado $1$; $e(p,u)$ es cuasiconvexa en $p$ y homogénea grado $0$.',
      '$V(p,m)$ es cuasiconvexa y homogénea grado $0$ en $(p,m)$; $e(p,u)$ es cóncava y homogénea grado $1$ en $p$.',
      'Ambas son cóncavas en precios y homogéneas de grado $0$.',
      'Ambas son invariantes ante transformaciones monótonas de $u$.',
    ],
    correctIndex: 1,
    explanation:
      '$V(p,m)$ es homogénea de grado $0$ y cuasiconvexa en $(p,m)$, mientras que $e(p,u)$ es homogénea de grado $1$ y cóncava en $p$ (mínimo de funciones lineales en precios). Ninguna de las dos es invariante ante transformaciones monótonas de $u$.',
  },
  {
    id: 'q-dem-3',
    topicId: 'demandas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Si $e(p_1, p_2, u) = 2 u \\sqrt{p_1 p_2}$, ¿cuál es la demanda hicksiana $h_1(p_1, p_2, u)$ según el Lema de Shephard?',
    options: [
      '$h_1 = u \\sqrt{\\frac{p_2}{p_1}}$.',
      '$h_1 = u \\sqrt{\\frac{p_1}{p_2}}$.',
      '$h_1 = \\frac{u}{2\\sqrt{p_1 p_2}}$.',
      '$h_1 = 2 u \\sqrt{p_2}$.',
    ],
    correctIndex: 0,
    explanation:
      'Por el Lema de Shephard, $h_1(p,u) = \\frac{\\partial e}{\\partial p_1} = 2 u \\sqrt{p_2} \\cdot \\frac{1}{2\\sqrt{p_1}} = u \\sqrt{\\frac{p_2}{p_1}}$. Nótese que es homogénea de grado $0$ en precios y decreciente en $p_1$.',
  },
  {
    id: 'q-dem-4',
    topicId: 'demandas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Diferenciando la identidad dual $e(p, V(p, m)) = m$ respecto al ingreso $m$, ¿qué proposición de dualidad se demuestra inmediatamente?',
    options: [
      'La Identidad de Roy.',
      'Que el multiplicador del EMP y el del UMP son recíprocos: $\\mu_u(p, V(p,m)) = \\frac{1}{\\mu_{rp}(p,m)}$.',
      'La simetría de la matriz de Slutsky.',
      'La agregación de Cournot.',
    ],
    correctIndex: 1,
    explanation:
      'Por regla de la cadena, $\\frac{\\partial e}{\\partial u}\\Big|_{u=V} \\cdot \\frac{\\partial V}{\\partial m} = 1$. Como $\\frac{\\partial e}{\\partial u} = \\mu_u$ y $\\frac{\\partial V}{\\partial m} = \\mu_{rp}$, se sigue $\\mu_u = 1/\\mu_{rp}$.',
  },

  // ======================== 5. ECUACIÓN DE SLUTSKY ========================
  {
    id: 'q-slu-1',
    topicId: 'slutsky',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'En una economía con exactamente $n = 2$ bienes y preferencias monótonas, ¿cuál afirmación sobre la matriz de Slutsky $S = [\\partial h_i / \\partial p_j]$ es necesariamente verdadera?',
    options: [
      '$S_{12}$ puede ser negativo si los bienes son complementos brutos.',
      '$S_{12} = S_{21} \\ge 0$: en $2$ bienes siempre son sustitutos netos (o independientes netos).',
      '$S_{11} > 0$ si el bien $1$ es Giffen.',
      'La matriz $S$ es simétrica solo si las preferencias son homotéticas.',
    ],
    correctIndex: 1,
    explanation:
      'Por homogeneidad grado $0$ de $h_1$ en $p$, Euler da $p_1 S_{11} + p_2 S_{12} = 0$. Como $S_{11} \\le 0$ siempre (concavidad de $e$), necesariamente $S_{12} = -(p_1/p_2) S_{11} \\ge 0$. Y $S_{12} = S_{21}$ siempre por Young.',
  },
  {
    id: 'q-slu-2',
    topicId: 'slutsky',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Suponga que un hogar muy pobre gasta el 100% de su ingreso en un alimento básico ($S_B = 1$, solución de esquina $B^* = m/p_B$). ¿Puede exhibir comportamiento Giffen en ese punto?',
    options: [
      'Sí, porque $S_B = 1$ maximiza el efecto ingreso en la ecuación de Slutsky.',
      'No, porque en la esquina $B^* = m/p_B$ el bien es necesariamente normal ($\\partial B^*/\\partial m = 1/p_B > 0$) y ordinario ($\\partial B^*/\\partial p_B < 0$).',
      'Sí, siempre que el efecto sustitución sea cero.',
      'Depende de la elasticidad cruzada con el bien de lujo.',
    ],
    correctIndex: 1,
    explanation:
      'El comportamiento Giffen requiere una solución interior donde convivan un bien básico inferior y otro alternativo: en la esquina $B^* = m/p_B$, un mayor ingreso se gasta íntegro en $B$, haciéndolo normal.',
  },
  {
    id: 'q-slu-3',
    topicId: 'slutsky',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Para un bien inferior con $\\varepsilon_{h_1, p_1} = -0.30$, $\\varepsilon_{x_1, m} = -1.20$ y participación del gasto $S_1 = 0.35$, el bien es:',
    options: [
      'Ordinario, porque $\\varepsilon_{x_1, p_1} = -0.72 < 0$.',
      'Giffen, porque $\\varepsilon_{x_1, p_1} = +0.12 > 0$.',
      'Precio-neutral, porque $\\varepsilon_{x_1, p_1} = 0$.',
      'Independiente del ingreso.',
    ],
    correctIndex: 1,
    explanation:
      'Por Slutsky en elasticidades: $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} S_1 = -0.30 - (-1.20)(0.35) = -0.30 + 0.42 = +0.12 > 0$. Al ser positiva la elasticidad precio marshalliana, el bien es Giffen.',
  },
  {
    id: 'q-slu-4',
    topicId: 'slutsky',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Si el bien $1$ y el bien $2$ son sustitutos netos ($\\partial h_2 / \\partial p_1 > 0$) y el bien $2$ es normal ($\\partial x_2^M / \\partial m > 0$), ¿pueden ser complementos brutos ($\\partial x_2^M / \\partial p_1 < 0$)?',
    options: [
      'No, sustitutos netos siempre son sustitutos brutos.',
      'Sí, cuando el efecto ingreso negativo $-(\\partial x_2^M / \\partial m) x_1^M$ domina en magnitud al efecto sustitución positivo $\\partial h_2 / \\partial p_1$.',
      'Solo si la función de utilidad es cuasilineal.',
      'Únicamente si $n \\ge 3$.',
    ],
    correctIndex: 1,
    explanation:
      'Por Slutsky cruzado, $\\frac{\\partial x_2^M}{\\partial p_1} = \\frac{\\partial h_2}{\\partial p_1} - \\frac{\\partial x_2^M}{\\partial m} x_1^M$. El primer término es positivo y el segundo es negativo (al ser $x_2$ normal); si $|EI| > ES$, el efecto total es negativo (complementos brutos, como en la CES con $\\sigma < 1$).',
  },

  // ======================== 6. BIENESTAR ========================
  {
    id: 'q-bie-1',
    topicId: 'bienestar',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Por qué el cambio en el excedente del consumidor marshalliano no está bien definido cuando cambian simultáneamente dos precios $p_1$ y $p_2$?',
    options: [
      'Porque la demanda marshalliana no es homogénea de grado $0$.',
      'Porque la matriz jacobiana marshalliana $[\\partial x_i^M / \\partial p_j]$ no es simétrica en general, causando dependencia de trayectoria en la integral de línea.',
      'Porque el Lema de Shephard falla con más de un bien.',
      'Porque $e(p, u)$ deja de ser cóncava cuando cambian dos precios.',
    ],
    correctIndex: 1,
    explanation:
      'Una integral de línea $\\int_1^2 \\sum x_i dp_i$ es independiente de la trayectoria si y solo si $\\partial x_i/\\partial p_j = \\partial x_j/\\partial p_i$. Esta simetría se cumple para las demandas hicksianas ($VC$ y $VE$), pero falla en general para las marshallianas.',
  },
  {
    id: 'q-bie-2',
    topicId: 'bienestar',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Bajo la convención unificada de bienestar ($VC = m - e(p^1, u_0)$ y $VE = e(p^0, u_1) - m$), si el precio $p_1$ de un bien normal <strong>disminuye</strong>, ¿qué ordenamiento es siempre cierto?',
    options: [
      '$0 < VE \\le \\Delta EC \\le VC$.',
      '$0 < VC \\le \\Delta EC \\le VE$.',
      '$VC = \\Delta EC = VE$ para todo bien normal.',
      '$VC < 0 < VE$.',
    ],
    correctIndex: 1,
    explanation:
      'Al bajar $p_1$, $u_1 > u_0$. Como $x_1$ es normal, $h_1(p_1, u_0) \\le x_1^M(p_1, m) \\le h_1(p_1, u_1)$ en todo el intervalo $[p_1^1, p_1^0]$. Al integrar entre $p_1^1$ y $p_1^0$, resulta exactamente $0 < VC \\le \\Delta EC \\le VE$.',
  },
  {
    id: 'q-bie-3',
    topicId: 'bienestar',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Un economista desea evaluar dos políticas fiscales mutuamente excluyentes (Política A y Política B) partiendo de la misma situación inicial $(p^0, m^0)$. ¿Qué medida garantiza un ordenamiento consistente con las preferencias del consumidor?',
    options: [
      'La Variación Equivalente ($VE$), porque evalúa ambas políticas usando la función de gasto a los mismos precios base $p^0$.',
      'La Variación Compensatoria ($VC$), porque usa los precios finales de cada política.',
      'El índice de Paasche $Q_P$.',
      'El cambio en el excedente del consumidor $\\Delta EC$ en cualquier trayectoria.',
    ],
    correctIndex: 0,
    explanation:
      'Como $e(p^0, u)$ es estrictamente creciente en $u$ para un $p^0$ fijo, $VE_A = e(p^0, u_A) - m^0 > e(p^0, u_B) - m^0 = VE_B \\iff u_A > u_B$. La $VC$ compara funciones de gasto en precios distintos ($p^A$ vs. $p^B$) y puede revertir el ordenamiento.',
  },
  {
    id: 'q-bie-4',
    topicId: 'bienestar',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Respecto a las cotas observables de Laspeyres ($Q_L^{\\text{nivel}} = p^0 \\cdot (x^1 - x^0)$) y Paasche ($Q_P^{\\text{nivel}} = p^1 \\cdot (x^1 - x^0)$), ¿cuál relación con $VE$ y $VC$ es siempre válida?',
    options: [
      '$Q_L^{\\text{nivel}} \\le VE$ y $VC \\le Q_P^{\\text{nivel}}$.',
      '$Q_L^{\\text{nivel}} \\ge VE$ y $VC \\ge Q_P^{\\text{nivel}}$.',
      '$Q_L^{\\text{nivel}} = VE$ siempre que la utilidad sea Cobb-Douglas.',
      '$Q_P^{\\text{nivel}} \\ge VE$ cuando todos los bienes son normales.',
    ],
    correctIndex: 1,
    explanation:
      'Dado que $x^1$ alcanza $u_1$, el gasto mínimo a precios $p^0$ cumple $e(p^0, u_1) \\le p^0 \\cdot x^1$, de donde $VE = e(p^0, u_1) - m^0 \\le p^0 \\cdot (x^1 - x^0) = Q_L^{\\text{nivel}}$. Análogamente, $e(p^1, u_0) \\le p^1 \\cdot x^0$ implica $VC = m^1 - e(p^1, u_0) \\ge p^1 \\cdot (x^1 - x^0) = Q_P^{\\text{nivel}}$.',
  },

  // ======================== 7. PREFERENCIAS REVELADAS ========================
  {
    id: 'q-rev-1',
    topicId: 'preferencias-reveladas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Un consumidor enfrenta los mismos precios $p^0 = p^1 = (1, 1)$ y elige $x^0 = (4, 2)$ en el periodo $0$ y $x^1 = (2, 4)$ en el periodo $1$. ¿Qué axiomas satisfacen estas dos observaciones?',
    options: [
      'Cumplen WARP, SARP y GARP.',
      'Violan SARP, pero satisfacen GARP (con $\\text{CCEI} = 1$).',
      'Violan GARP y tienen $\\text{CCEI} < 1$.',
      'Cumplen SARP pero violan GARP.',
    ],
    correctIndex: 1,
    explanation:
      'Como $p^0 \\cdot x^0 = p^0 \\cdot x^1 = 6$ y $p^1 \\cdot x^1 = p^1 \\cdot x^0 = 6$, tenemos $x^0 R^D x^1$ y $x^1 R^D x^0$ con $x^0 \\neq x^1$, lo que viola SARP. Pero no existe preferencia revelada estricta ($P^D$ es falsa), por lo que satisface GARP (racionalizable por sustitutos perfectos $u = x_1 + x_2$).',
  },
  {
    id: 'q-rev-2',
    topicId: 'preferencias-reveladas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Según el Teorema de Afriat (1967), si un conjunto finito de datos $\\{(p^t, x^t)\\}_{t=1}^T$ satisface GARP, ¿qué garantiza sobre la función de utilidad racionalizadora?',
    options: [
      'Que existe una única función de utilidad lineal que explica los datos.',
      'Que existe al menos una función de utilidad continua, localmente no saciada, monótona y cóncava que racionaliza los datos.',
      'Que las preferencias son necesariamente estrictamente convexas y diferenciables.',
      'Que las predicciones fuera de muestra quedan determinadas de forma única.',
    ],
    correctIndex: 1,
    explanation:
      'El Teorema de Afriat demuestra que GARP es condición necesaria y suficiente para la existencia de una utilidad continua, monótona, localmente no saciada y cóncava (no necesariamente única ni estrictamente convexa).',
  },
  {
    id: 'q-rev-3',
    topicId: 'preferencias-reveladas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Qué implica un valor del Índice de Eficiencia Crítica de Costo de Afriat de $\\text{CCEI} = 0.85$ para un participante en un experimento como el de Andreoni y Miller (2002)?',
    options: [
      'El sujeto satisface GARP exactamente sin desperdicio.',
      'Es necesario reducir el gasto observado en $15\\%$ (multiplicar los presupuestos por $0.85$) para eliminar todas las violaciones de GARP.',
      'El $85\\%$ de sus decisiones violan WARP.',
      'Su elasticidad de sustitución CES es $0.85$.',
    ],
    correctIndex: 1,
    explanation:
      'El CCEI es el mayor $e \\in [0,1]$ tal que las elecciones cumplen $\\text{GARP}(e)$ usando presupuestos contraídos $e \\cdot p^s x^s$. Un $\\text{CCEI} = 0.85$ significa que el sujeto desperdició hasta un $15\\%$ de su presupuesto en términos de consistencia racional.',
  },
  {
    id: 'q-rev-4',
    topicId: 'preferencias-reveladas',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿En qué caso es estrictamente necesario pasar de WARP a SARP para garantizar simetría de Slutsky y aciclicidad de preferencias en una función de demanda diferenciable?',
    options: [
      'Cuando $n = 2$ bienes.',
      'Cuando $n \\ge 3$ bienes.',
      'Solo cuando los precios son negativos.',
      'Nunca, porque WARP siempre implica simetría de Slutsky para todo $n$.',
    ],
    correctIndex: 1,
    explanation:
      'Con $n = 2$ bienes, WARP + Ley de Walras garantiza transitividad y racionalizabilidad. Con $n \\ge 3$ bienes, WARP garantiza semidefinidez negativa de Slutsky pero no simetría ni ausencia de ciclos de longitud $\\ge 3$; se requiere SARP.',
  },

  // ======================== 8. COBB-DOUGLAS Y CES ========================
  {
    id: 'q-ces-1',
    topicId: 'cobb-douglas-ces',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'En la función CES $u(x_1, x_2) = (\\alpha x_1^\\rho + (1-\\alpha) x_2^\\rho)^{1/\\rho}$, si $\\rho = 0.5$, ¿cuánto vale la elasticidad de sustitución $\\sigma$ y cómo cambia la proporción del gasto $S_1$ cuando sube $p_1$?',
    options: [
      '$\\sigma = 0.5$; $S_1$ aumenta cuando sube $p_1$.',
      '$\\sigma = 2$; $S_1$ disminuye cuando sube $p_1$.',
      '$\\sigma = 2$; $S_1$ permanece constante.',
      '$\\sigma = -2$; $S_1$ aumenta cuando sube $p_1$.',
    ],
    correctIndex: 1,
    explanation:
      'Con la convención del curso, $\\sigma = \\frac{1}{1-\\rho} = \\frac{1}{1 - 0.5} = 2 > 1$. Al ser bienes más sustituibles que en Cobb-Douglas, un aumento de $p_1$ reduce la cantidad $x_1$ más que proporcionalmente y disminuye $S_1$.',
  },
  {
    id: 'q-ces-2',
    topicId: 'cobb-douglas-ces',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Hacia qué familia de preferencias converge $u(x_1, x_2) = (\\alpha x_1^\\rho + (1-\\alpha) x_2^\\rho)^{1/\\rho}$ cuando $\\rho \\to -\\infty$?',
    options: [
      'Sustitutos perfectos ($\\sigma \\to \\infty$).',
      'Cobb-Douglas ($\\sigma = 1$).',
      'Complementos perfectos / Leontief ($\\sigma \\to 0$).',
      'Preferencias cuasilineales.',
    ],
    correctIndex: 2,
    explanation:
      'Conforme $\\rho \\to -\\infty$, $\\sigma = \\frac{1}{1-\\rho} \\to 0$: el término dominado por el mínimo entre $x_1$ y $x_2$ domina la suma, y la función converge a $\\min\\{x_1, x_2\\}$ (Leontief).',
  },
  {
    id: 'q-ces-3',
    topicId: 'cobb-douglas-ces',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      'Para la utilidad Cobb-Douglas $u(x_1, x_2) = x_1^{0.25} x_2^{0.75}$, ¿cuánto vale exactamente la elasticidad precio compensada (hicksiana) propia $\\varepsilon_{h_1, p_1}$?',
    options: [
      '$-1.00$.',
      '$-0.75$.',
      '$-0.25$.',
      '$0.00$.',
    ],
    correctIndex: 1,
    explanation:
      'Por Slutsky en elasticidades: $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} S_1$. En Cobb-Douglas, $\\varepsilon_{x_1, p_1} = -1$, $\\varepsilon_{x_1, m} = 1$ y $S_1 = 0.25$, luego $\\varepsilon_{h_1, p_1} = -1 + 0.25 = -0.75 = -(1-\\alpha)$.',
  },
  {
    id: 'q-ces-4',
    topicId: 'cobb-douglas-ces',
    difficulty: 'Posgrado',
    type: 'mcq',
    prompt:
      '¿Qué sucede con la cuasiconcavidad de $u(x_1, x_2) = (\\alpha x_1^\\rho + (1-\\alpha) x_2^\\rho)^{1/\\rho}$ si se elige $\\rho = 2 > 1$?',
    options: [
      'Sigue siendo estrictamente cuasicóncava con solución interior única.',
      'Deja de ser cuasicóncava: las curvas de indiferencia son cóncavas al origen y el consumidor elige siempre una solución de esquina.',
      'Se convierte en una función Cobb-Douglas.',
      'Su $\\text{TMS}$ se vuelve constante e igual a $\\alpha/(1-\\alpha)$.',
    ],
    correctIndex: 1,
    explanation:
      'Para $\\rho > 1$, $\\text{TMS} = \\frac{\\alpha}{1-\\alpha}(x_2/x_1)^{1-\\rho} = \\frac{\\alpha}{1-\\alpha}(x_1/x_2)^{\\rho-1}$ es <em>creciente</em> en $x_1$, indicando curvas de indiferencia cóncavas al origen; la tangencia es un mínimo y el máximo ocurre en una esquina.',
  },
];
