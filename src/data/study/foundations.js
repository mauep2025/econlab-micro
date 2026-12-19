/**
 * EconLab Micro — Original Graduate Study Content (Topics 1 & 2)
 * Topic 1: Preferencias | Topic 2: Funciones de Utilidad, TMS y Cuasiconcavidad
 */

export const FOUNDATIONS_STUDY = {
  preferencias: {
    summary:
      'La teoría del consumidor parte de una relación binaria de preferencias sobre el conjunto de consumo $X \\subset \\mathbb{R}_+^n$. Los axiomas de racionalidad y estructura topológica garantizan elecciones coherentes y representación mediante funciones continuas.',
    blocks: [
      {
        kind: 'definition',
        badge: 'Definición',
        title: 'Conjunto de consumo y relación de preferencias',
        body: 'El conjunto de consumo $X \\subset \\mathbb{R}_+^n$ reúne las canastas asequibles físicamente $x = (x_1, \\dots, x_n)$ (no negativo, no vacío, cerrado y convexo). La relación binaria $\\succsim$ indica «al menos tan preferido como». A partir de $\\succsim$ se definen:',
        bullets: [
          'Preferencia estricta: $x \\succ y \\iff x \\succsim y \\text{ y } y \\not\\succsim x$.',
          'Indiferencia: $x \\sim y \\iff x \\succsim y \\text{ y } y \\succsim x$.',
          'Conjunto de contorno superior: $\\succsim(y) = \\{x \\in X \\mid x \\succsim y\\}$; contorno inferior: $\\precsim(y) = \\{x \\in X \\mid y \\succsim x\\}$; conjunto de indiferencia: $\\sim(y) = \\succsim(y) \\cap \\precsim(y)$.',
        ],
      },
      {
        kind: 'axiom',
        badge: 'Axiomas',
        title: 'Racionalidad y continuidad',
        body: 'Los tres axiomas básicos que estructuran una relación de preferencias representable son:',
        bullets: [
          '<strong>Completitud:</strong> $\\forall x, y \\in X$, se cumple $x \\succsim y$ o $y \\succsim x$ (o ambos). Elimina la indecisión.',
          '<strong>Transitividad:</strong> $\\forall x, y, z \\in X$, si $x \\succsim y$ y $y \\succsim z$, entonces $x \\succsim z$. Descarta ciclos de preferencia.',
          '<strong>Continuidad:</strong> Para todo $y \\in X$, los conjuntos $\\succsim(y)$ y $\\precsim(y)$ son cerrados en $X$ (equivalentemente, $\\succ(y)$ y $\\prec(y)$ son abiertos). Si $z^k \\succsim x$ y $z^k \\to z$, entonces $z \\succsim x$.',
        ],
      },
      {
        kind: 'axiom',
        badge: 'Propiedades',
        title: 'No saciabilidad local, monotonía y convexidad',
        body: 'Propiedades adicionales restringen la geometría de los conjuntos de indiferencia:',
        bullets: [
          '<strong>No saciabilidad local (NSL):</strong> $\\forall y \\in X$ y $\\forall \\varepsilon > 0$, existe $x \\in X$ con $\\|x - y\\| < \\varepsilon$ tal que $x \\succ y$. Impide curvas de indiferencia «gruesas» o puntos de saciabilidad local.',
          '<strong>Monotonía débil vs. fuerte:</strong> Débil si $x \\gg y \\implies x \\succ y$; fuerte (estricta) si $x \\ge y$ y $x \\neq y \\implies x \\succ y$. La monotonía fuerte implica NSL, pero el recíproco es falso (por ejemplo, preferencias con dos males).',
          '<strong>Convexidad (débil / estricta):</strong> Si $x \\succsim z$ y $y \\succsim z$, entonces $tx + (1-t)y \\succsim z$ para $t \\in [0,1]$ (estricta: $\\succ z$ para $x \\neq y$ y $t \\in (0,1)$). Refleja gusto por la diversidad.',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Intuición Económica',
        title: '¿Por qué falla la continuidad en preferencias lexicográficas?',
        body: 'En preferencias lexicográficas ($x \\succ y$ si $x_1 > y_1$, o si $x_1 = y_1$ y $x_2 > y_2$), el consumidor nunca acepta compensar una reducción arbitrariamente pequeña de $x_1$ con más $x_2$. Aunque son completas, transitivas y estrictamente monótonas, los conjuntos $\\succsim(y)$ no son cerrados; por ello no admiten representación mediante una función de utilidad real continua.',
      },
    ],
    flashcards: [
      {
        id: 'pref-1',
        front: '¿Qué combinación de axiomas define formalmente una relación de preferencias racional?',
        back: '<strong>Completitud</strong> ($\\forall x,y \\in X: x \\succsim y \\text{ o } y \\succsim x$) y <strong>Transitividad</strong> ($x \\succsim y \\land y \\succsim z \\implies x \\succsim z$).',
      },
      {
        id: 'pref-2',
        front: '¿Qué establece el axioma de continuidad en términos de conjuntos de contorno?',
        back: 'Para toda canasta $y \\in X$, tanto el conjunto de contorno superior $\\succsim(y)$ como el inferior $\\precsim(y)$ son <strong>cerrados</strong> (y los conjuntos estrictos $\\succ(y), \\prec(y)$ son abiertos). Impide saltos bruscos en el ordenamiento en el límite.',
      },
      {
        id: 'pref-3',
        front: '¿Implica la no saciabilidad local (NSL) que las preferencias sean monótonas?',
        back: '<strong>No.</strong> La monotonía fuerte implica NSL, pero no al revés. Por ejemplo, unas preferencias sobre dos «males» cumplen NSL en todo punto fuera del origen (siempre se puede mejorar reduciendo ambos males en una bola $\\varepsilon$), aunque violan la monotonía.',
      },
      {
        id: 'pref-4',
        front: '¿Qué diferencia formal y geométrica existe entre convexidad débil y convexidad estricta de preferencias?',
        back: 'En convexidad débil, $tx + (1-t)y \\succsim z$ ($t \\in [0,1]$), lo que permite tramos lineales en las curvas de indiferencia (sustitutos perfectos). En convexidad estricta, para $x \\neq y$ y $t \\in (0,1)$ se exige $tx + (1-t)y \\succ z$, descartando tramos rectos y asegurando unicidad del óptimo.',
      },
      {
        id: 'pref-5',
        front: '¿Por qué dos curvas de indiferencia distintas no pueden cruzarse?',
        back: 'Por <strong>transitividad</strong> (y consistencia de $\\sim$). Si $A$ estuviera en la intersección de dos curvas distintas, con $B$ en la primera y $C$ en la segunda, entonces $A \\sim B$ y $A \\sim C$ implicarían $B \\sim C$, contradiciendo que pertenecen a niveles distintos de preferencia.',
      },
      {
        id: 'pref-6',
        front: '¿Por qué es esencial el supuesto de no saciabilidad local para el análisis del consumidor?',
        back: 'Descarta zonas de indiferencia gruesas y puntos de saciabilidad interior, garantizando que en el óptimo el consumidor agote todo su presupuesto (<strong>Ley de Walras</strong>: $p \\cdot x = m$).',
      },
      {
        id: 'pref-7',
        front: '¿Pueden las preferencias lexicográficas representarse por una función de utilidad real?',
        back: '<strong>No</strong> en $\\mathbb{R}_+^2$: aunque son completas y transitivas, violan el axioma de <strong>continuidad</strong> y generan una familia no numerable de intervalos abiertos disjuntos en $\\mathbb{R}$, incompatible con el orden de los reales.',
      },
    ],
  },

  utilidad: {
    summary:
      'Una función de utilidad $u: X \\to \\mathbb{R}$ traduce preferencias ordinales en herramientas del cálculo diferencial. Su estructura de contorno superior determina la Tasa Marginal de Sustitución ($\\text{TMS}$), la cuasiconcavidad y la homoteticidad.',
    blocks: [
      {
        kind: 'theorem',
        badge: 'Teorema',
        title: 'Teorema de Representación y Ordinalidad',
        body: 'Si $\\succsim$ es completa, transitiva y continua sobre $X \\subset \\mathbb{R}_+^n$, existe una función continua $u: X \\to \\mathbb{R}$ tal que $x \\succsim y \\iff u(x) \\ge u(y)$.',
        formula: 'v(x) = f(u(x)) \\quad \\text{con } f\'(\\cdot) > 0 \\implies v \\text{ representa exactamente las mismas preferencias que } u',
        bullets: [
          'La utilidad es estrictamente <strong>ordinal</strong>: sus magnitudes no tienen escala cardinal ni permiten comparaciones interpersonales.',
          'Utilidad marginal: $UMg_{x_i} = \\frac{\\partial u}{\\partial x_i}$. Clasifica cada alternativa en <em>bien</em> ($>0$), <em>mal</em> ($<0$) o <em>neutral</em> ($=0$).',
        ],
      },
      {
        kind: 'formula',
        badge: 'Fórmula Clave',
        title: 'Curvas de Indiferencia ($CI$) y Tasa Marginal de Sustitución ($\\text{TMS}$)',
        body: 'A lo largo de una curva de indiferencia $u(x_1, x_2) = \\bar{u}$, el diferencial total es cero: $du = UMg_{x_1} dx_1 + UMg_{x_2} dx_2 = 0$.',
        formula: '\\text{TMS}_{x_1, x_2} \\equiv -\\left.\\frac{dx_2}{dx_1}\\right|_{u = \\bar{u}} = \\frac{UMg_{x_1}}{UMg_{x_2}} = \\frac{\\partial u / \\partial x_1}{\\partial u / \\partial x_2}',
        bullets: [
          'La $\\text{TMS}$ es invariante ante cualquier transformación monótona estrictamente creciente $f(u)$ (por regla de la cadena, $f\'(u)$ se cancela).',
          'Mide cuántas unidades de $x_2$ está dispuesto a sacrificar el consumidor por una unidad adicional marginal de $x_1$ manteniendo constante su utilidad.',
        ],
      },
      {
        kind: 'theorem',
        badge: '4 Criterios',
        title: 'Verificación analítica de cuasiconcavidad estricta',
        body: 'Una función $u$ es (estrictamente) cuasicóncava si y solo si su conjunto de contorno superior $CS(z) = \\{x \\in X \\mid u(x) \\ge z\\}$ es (estrictamente) convexo para todo $z$. En la práctica se verifica mediante cuatro criterios:',
        bullets: [
          '<strong>1. Curvatura de la $CI$:</strong> Con $u$ monótona, despejar $x_2(x_1; z)$ y verificar $\\frac{dx_2}{dx_1} < 0$ y $\\frac{d^2 x_2}{dx_1^2} > 0$.',
          '<strong>2. $\\text{TMS}$ decreciente:</strong> Verificar que $\\frac{d\\,\\text{TMS}}{dx_1}\\big|_{\\bar{u}} < 0$ al movernos hacia abajo a lo largo de la curva de indiferencia.',
          '<strong>3. Hessiano ordinario $H$:</strong> Si $u$ es (estrictamente) cóncava ($|H_1| < 0, |H_2| > 0, \\dots$), entonces es (estrictamente) cuasicóncava (condición suficiente, no necesaria).',
          '<strong>4. Hessiano orlado $\\tilde{H}$:</strong> Condición suficiente de cuasiconcavidad estricta: los menores principales líderes alternan signo empezando por positivo: $|\\tilde{H}_2| > 0,\\; |\\tilde{H}_3| < 0,\\; \\dots,\\; (-1)^n |\\tilde{H}_n| > 0$.',
        ],
        formula: '\\tilde{H}_2 = \\begin{pmatrix} 0 & u_1 & u_2 \\\\ u_1 & u_{11} & u_{12} \\\\ u_2 & u_{21} & u_{22} \\end{pmatrix}, \\qquad |\\tilde{H}_2| = 2 u_1 u_2 u_{12} - u_2^2 u_{11} - u_1^2 u_{22} > 0',
      },
      {
        kind: 'intuition',
        badge: 'Propiedad Clave',
        title: 'Homogeneidad vs. Homoteticidad',
        body: 'Una función es homogénea de grado $k$ si $u(\\lambda x) = \\lambda^k u(x)$ ($\\lambda > 0$), y es <strong>homotética</strong> si es una transformación monótona de una función homogénea (equivalentemente, $\\text{TMS}(\\lambda x) = \\text{TMS}(x)$ a lo largo de todo rayo desde el origen). <strong>Toda función homogénea es homotética, pero el recíproco no siempre se cumple</strong> (p. ej., $v(x_1, x_2) = \\ln(x_1 x_2) + 5$ es homotética pero no homogénea).',
      },
    ],
    flashcards: [
      {
        id: 'util-1',
        front: '¿Cómo cambia la $\\text{TMS}$ si aplicamos una transformación monótona estrictamente creciente $v(x) = f(u(x))$?',
        back: '<strong>No cambia en absoluto.</strong> Por la regla de la cadena, $\\text{TMS}_v = \\frac{f\'(u) u_1}{f\'(u) u_2} = \\frac{u_1}{u_2} = \\text{TMS}_u$. La $\\text{TMS}$ es una propiedad ordinal.',
      },
      {
        id: 'util-2',
        front: '¿Cuál es el criterio del Hessiano orlado $\\tilde{H}_2$ para verificar cuasiconcavidad estricta en $n = 2$ bienes?',
        back: 'Se requiere $|\\tilde{H}_2| = 2 u_1 u_2 u_{12} - u_2^2 u_{11} - u_1^2 u_{22} > 0$. En general para $n$ bienes, $(-1)^k |\\tilde{H}_k| > 0$ para $k = 2, \\dots, n$.',
      },
      {
        id: 'util-3',
        front: '¿Es necesario que una función de utilidad sea cóncava para que represente preferencias estrictamente convexas?',
        back: '<strong>No.</strong> Basta con que sea <strong>estrictamente cuasicóncava</strong>. Por ejemplo, $u(x_1, x_2) = x_1^2 x_2^2$ no es cóncava (tiene rendimientos crecientes), pero es una transformación monótona de $x_1^{1/2} x_2^{1/2}$, por lo que es estrictamente cuasicóncava.',
      },
      {
        id: 'util-4',
        front: '¿Cuál es la relación lógica entre funciones homogéneas y funciones homotéticas?',
        back: '<strong>Toda función homogénea es homotética, pero no toda función homotética es homogénea.</strong> Por ejemplo, $u(x_1, x_2) = \\ln x_1 + \\ln x_2$ es homotética ($\\text{TMS} = x_2/x_1$ es invariante en rayos desde el origen), pero no homogénea.',
      },
      {
        id: 'util-5',
        front: '¿Qué signo tiene la $\\text{TMS}$ cuando $x_1$ es un bien ($u_1 > 0$) y $x_2$ es un mal ($u_2 < 0$)?',
        back: '$\\text{TMS} = u_1 / u_2 < 0$, por lo que la pendiente de la curva de indiferencia $dx_2/dx_1 = -\\text{TMS}$ es <strong>positiva</strong>: para compensar más del mal $x_2$, el consumidor necesita más del bien $x_1$.',
      },
      {
        id: 'util-6',
        front: '¿Es la función cuasilineal $u(x_1, x_2) = x_1^{1/2} + x_2$ homotética?',
        back: '<strong>No.</strong> Su $\\text{TMS} = \\frac{1}{2 x_1^{1/2}}$ cambia al escalar $(x_1, x_2)$ por $\\lambda > 0$: $\\text{TMS}(\\lambda x) = \\lambda^{-1/2} \\text{TMS}(x) \\neq \\text{TMS}(x)$. Las $CI$ son desplazamientos verticales, no expansiones radiales.',
      },
      {
        id: 'util-7',
        front: '¿Qué ocurre con la monotonía de $u(x_1, x_2) = x_1^{1/2} x_2^{1/2}$ al comparar el dominio $\\mathbb{R}_+^2$ frente a $\\mathbb{R}_{++}^2$?',
        back: 'En $\\mathbb{R}_{++}^2$ es <strong>fuertemente monótona</strong> ($u_1 > 0, u_2 > 0$). En $\\mathbb{R}_+^2$ solo es <strong>débilmente monótona</strong> porque sobre los ejes ($x_1 = 0$ o $x_2 = 0$) incrementar solo el otro bien mantiene $u = 0$.',
      },
    ],
  },
};
