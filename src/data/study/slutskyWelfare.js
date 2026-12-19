/**
 * EconLab Micro — Original Graduate Study Content (Topics 5 & 6)
 * Topic 5: Ecuación de Slutsky | Topic 6: Cambios en el Bienestar (VC, VE, ΔEC)
 */

export const SLUTSKY_WELFARE_STUDY = {
  slutsky: {
    summary:
      'La Ecuación de Slutsky descompone el efecto total de un cambio de precio sobre la demanda marshalliana en un efecto sustitución puro (hicksiano) y un efecto ingreso. Su versión matricial impone las restricciones teóricas clave sobre cualquier sistema de demanda.',
    blocks: [
      {
        kind: 'formula',
        badge: 'Ecuación de Slutsky',
        title: 'Forma en derivadas y en elasticidades',
        body: 'Diferenciando la identidad dual $x_j^M(p, e(p, u)) = h_j(p, u)$ respecto a $p_i$ y aplicando el Lema de Shephard ($\\partial e/\\partial p_i = h_i = x_i^M$) se obtiene:',
        formula: '\\underbrace{\\frac{\\partial x_j^M}{\\partial p_i}}_{ET} = \\underbrace{\\frac{\\partial h_j}{\\partial p_i}}_{ES} \\;\\underbrace{-\\; \\frac{\\partial x_j^M}{\\partial m} x_i^M}_{EI}',
        bullets: [
          '<strong>Forma en elasticidades (efecto propio $i = j = 1$):</strong> $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} \\cdot S_1$, donde $S_1 = \\frac{p_1 x_1}{m} \\in (0, 1)$ es la participación en el gasto.',
          '<strong>Forma cruzada en elasticidades:</strong> $\\varepsilon_{x_j, p_i} = \\varepsilon_{h_j, p_i} - \\varepsilon_{x_j, m} \\cdot S_i$.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Matriz de Slutsky',
        title: 'Simetría hicksiana y semidefinidez negativa',
        body: 'La matriz de sustitución de Slutsky $S(p, m) = [S_{ij}]$ con $S_{ij} = \\frac{\\partial h_i}{\\partial p_j} = \\frac{\\partial x_i^M}{\\partial p_j} + \\frac{\\partial x_i^M}{\\partial m} x_j^M$ hereda dos propiedades de $e(p, u)$:',
        bullets: [
          '<strong>Simetría (Teorema de Young):</strong> $S_{ij} = \\frac{\\partial^2 e}{\\partial p_i \\partial p_j} = \\frac{\\partial^2 e}{\\partial p_j \\partial p_i} = S_{ji}$. Las demandas marshallianas <em>no</em> son simétricas en general porque los efectos ingreso difieren.',
          '<strong>Semidefinidez negativa (concavidad de $e$):</strong> $v^\\top S v \\le 0$ para todo $v \\in \\mathbb{R}^n$, implicando $S_{ii} = \\frac{\\partial h_i}{\\partial p_i} \\le 0$ (siempre negativo o cero; $=0$ en Leontief).',
          'En $n = 2$ bienes, por homogeneidad grado 0 de $h$, $p_1 S_{11} + p_2 S_{12} = 0 \\implies S_{12} \\ge 0$: con solo dos bienes, ambos deben ser <strong>sustitutos netos</strong> (o independientes netos en Leontief).',
        ],
      },
      {
        kind: 'definition',
        badge: 'Clasificación',
        title: 'Bienes normales, inferiores, Giffen y sustitutos brutos vs. netos',
        body: 'El signo de las derivadas permite clasificar bienes con precisión:',
        bullets: [
          '<strong>Ingreso:</strong> normal ($\\partial x_i/\\partial m > 0$), inferior ($<0$), neutral ($=0$).',
          '<strong>Precio propio:</strong> ordinario ($\\partial x_i/\\partial p_i < 0$) vs. <strong>Giffen</strong> ($>0$). Todo bien normal es ordinario; un bien Giffen <em>debe</em> ser inferior con $|EI| > |ES|$.',
          '<strong>Efecto cruzado bruto vs. neto:</strong> sustituto bruto ($\\partial x_j/\\partial p_i > 0$) vs. sustituto neto ($\\partial h_j/\\partial p_i > 0$). Un bien puede ser sustituto neto y complemento bruto simultáneamente.',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Aplicación Empírica',
        title: '¿Por qué es tan raro el comportamiento Giffen?',
        body: 'A partir de $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} S_1$, se requiere simultáneamente: (1) que el bien sea fuertemente inferior ($\\varepsilon_{x_1, m} < 0$), (2) que ocupe una participación importante del gasto $S_1$, y (3) que el consumidor esté en una <strong>solución interior</strong> (si es tan pobre que solo consume el bien básico, $S_1 = 1$ y $x_1 = m/p_1$, el bien se vuelve normal y el comportamiento Giffen es imposible).',
      },
    ],
    flashcards: [
      {
        id: 'slu-1',
        front: 'Escribe la Ecuación de Slutsky en elasticidades para el efecto precio propio del bien 1.',
        back: '$\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} \\cdot S_1$, donde $S_1 = \\frac{p_1 x_1}{m}$ es la proporción del gasto destinada al bien 1.',
      },
      {
        id: 'slu-2',
        front: '¿Por qué el efecto sustitución propio $\\partial h_1 / \\partial p_1$ nunca puede ser positivo?',
        back: 'Porque por el Lema de Shephard $\\frac{\\partial h_1}{\\partial p_1} = \\frac{\\partial^2 e}{\\partial p_1^2}$, y la función de gasto $e(p, u)$ es <strong>cóncava</strong> en precios, lo que garantiza $\\frac{\\partial^2 e}{\\partial p_1^2} \\le 0$.',
      },
      {
        id: 'slu-3',
        front: '¿Es simétrica la matriz de derivadas de demandas marshallianas $[\\partial x_i^M / \\partial p_j]$?',
        back: '<strong>En general, no.</strong> La matriz que es simétrica por el Teorema de Young es la de demandas <strong>hicksianas</strong> ($\\partial h_i/\\partial p_j = \\partial h_j/\\partial p_i$). Las marshallianas difieren por el término de efecto ingreso $-x_j \\partial x_i/\\partial m$.',
      },
      {
        id: 'slu-4',
        front: 'En una economía de solo $n = 2$ bienes, ¿pueden existir complementos netos ($\\partial h_1 / \\partial p_2 < 0$)?',
        back: '<strong>No.</strong> Por el teorema de Euler para $h_1$ (homogénea grado 0 en $p$), $p_1 S_{11} + p_2 S_{12} = 0$. Como $S_{11} \\le 0$ y $p_1, p_2 > 0$, necesariamente $S_{12} = -\\frac{p_1}{p_2} S_{11} \\ge 0$.',
      },
      {
        id: 'slu-5',
        front: '¿Qué diferencia existe entre la compensación de Hicks y la compensación de Slutsky?',
        back: '<strong>Hicks</strong> ajusta el ingreso para mantener constante la <em>utilidad inicial</em> $u_0$ ($m_H = e(p^1, u_0)$). <strong>Slutsky</strong> ajusta el ingreso para que el consumidor pueda seguir comprando la <em>canasta inicial</em> $x^0$ ($m_S = p^1 \\cdot x^0$). En Leontief ambas coinciden exactamente.',
      },
      {
        id: 'slu-6',
        front: '¿Puede un consumidor en solución de esquina ($S_B = 1$, gastando todo en el bien básico $B$) exhibir comportamiento Giffen?',
        back: '<strong>No.</strong> En la esquina $B^* = m/p_B$, se cumple $\\partial B^*/\\partial m = 1/p_B > 0$ (el bien básico es normal) y $\\partial B^*/\\partial p_B = -m/p_B^2 < 0$. El comportamiento Giffen requiere una solución interior con un bien alternativo.',
      },
      {
        id: 'slu-7',
        front: '¿Cómo es el efecto sustitución en preferencias Leontief $u = \\min\\{\\alpha x_1, \\beta x_2\\}$?',
        back: 'Es exactamente <strong>cero</strong> ($\\partial h_i / \\partial p_j = 0$): no existe sustitución posible manteniendo la utilidad constante. Toda la variación de la demanda ante un cambio de precio es puro efecto ingreso.',
      },
    ],
  },

  bienestar: {
    summary:
      'Medir en términos monetarios el cambio en el bienestar de un consumidor ante cambios de precios e ingreso exige medidas independientes de la trayectoria. Las variaciones hicksianas ($VC$ y $VE$) resuelven las limitaciones del excedente del consumidor ($\\Delta EC$).',
    blocks: [
      {
        kind: 'formula',
        badge: 'Enfoque Marshalliano',
        title: 'Integral de línea, dependencia de trayectoria y $\\Delta EC$',
        body: 'El cambio monetario infinitesimal en bienestar es $dW = \\frac{dV}{\\lambda} = -\\sum_{i=1}^n x_i^M dp_i + dm$. Para un cambio discreto de la situación 1 a la 2:',
        formula: '\\Delta W = -\\sum_{i=1}^n \\int_1^2 x_i^M(p, m)\\, dp_i + \\Delta m',
        bullets: [
          'Cuando solo cambia un precio ($p_1^0 \\to p_1^1$, con $\\Delta m = 0$), $\\Delta W = -\\int_{p_1^0}^{p_1^1} x_1^M(p,m)\\,dp_1 = \\Delta EC$ (cambio en el Excedente del Consumidor).',
          '<strong>Problema de dependencia de trayectoria:</strong> Si cambian simultáneamente varios precios (o precios e ingreso), la integral marshalliana depende del orden de integración porque $[\\partial x_i^M/\\partial p_j]$ no es simétrica en general (solo coincide si los efectos ingreso son nulos o las preferencias son homotéticas con $\\Delta m = 0$).',
        ],
      },
      {
        kind: 'formula',
        badge: 'Medidas Exactas',
        title: 'Variación Compensatoria ($VC$) y Variación Equivalente ($VE$)',
        body: 'Usando la simetría hicksiana ($\\partial h_i/\\partial p_j = \\partial h_j/\\partial p_i$), tanto $VC$ como $VE$ son <strong>independientes de la trayectoria</strong>. En EconLab Micro adoptamos la <strong>convención unificada de bienestar</strong> (signo positivo = mejora de bienestar):',
        formula: 'VC = m^2 - e(p^2, u_1) = -\\sum_i \\int_{p^1}^{p^2} h_i(p, u_1)\\, dp_i + \\Delta m',
        bullets: [
          '<strong>Variación Equivalente ($VE$):</strong> $VE = e(p^1, u_2) - m^1 = -\\sum_i \\int_{p^1}^{p^2} h_i(p, u_2)\\, dp_i + \\Delta m$. Es el cambio monetario que, a los precios iniciales $p^1$, llevaría al consumidor a la nueva utilidad $u_2$.',
          '<strong>Nota sobre convención alternativa (Boadway):</strong> Algunos textos definen $VC_{\\text{comp}} = e(p^2, u_1) - m^2 = -VC$, que mide la transferencia necesaria para compensar una pérdida (positiva cuando sube el precio). Ambos enfoques tienen idéntica magnitud y signo opuesto.',
          '<strong>Ordenamiento para un bien normal (ante $\\downarrow p_1$):</strong> $0 < VC \\le \\Delta EC \\le VE$. Ante $\\uparrow p_1$: $VC \\le \\Delta EC \\le VE < 0$. Con utilidad <strong>cuasilineal</strong> (interior), $VC = \\Delta EC = VE$.',
        ],
      },
      {
        kind: 'theorem',
        badge: 'Aproximación Empírica',
        title: 'Cotas con índices de cantidad de Laspeyres ($Q_L$) y Paasche ($Q_P$)',
        body: 'Dado que $e(p, u)$ no es directamente observable en datos reales, la minimización del gasto permite acotar $VE$ y $VC$ con cantidades y precios observables:',
        formula: 'Q_L^{\\text{nivel}} = p^1 \\cdot (x^2 - x^1) \\ge VE, \\qquad VC \\ge p^2 \\cdot (x^2 - x^1) = Q_P^{\\text{nivel}}',
        bullets: [
          'En forma de cocientes: $Q_L = \\frac{p^1 \\cdot x^2}{p^1 \\cdot x^1} \\ge \\frac{e(p^1, u_2)}{m^1}$ y $\\frac{m^2}{e(p^2, u_1)} \\ge \\frac{p^2 \\cdot x^2}{p^2 \\cdot x^1} = Q_P$.',
          'La brecha entre las cotas de Laspeyres/Paasche y $VE$/$VC$ proviene exactamente del <strong>efecto sustitución</strong> (en Leontief las cotas son exactas).',
        ],
      },
      {
        kind: 'intuition',
        badge: 'Intuición Económica',
        title: '¿Cuál medida usar para comparar múltiples políticas?',
        body: 'Para rankear dos reformas alternativas (política A vs. política B) partiendo de la misma situación inicial $(p^1, m^1)$, la <strong>$VE$ es consistente</strong> porque evalúa todas las políticas usando los mismos precios de referencia $p^1$ ($VE_A > VE_B \\iff u_A > u_B$). En cambio, la $VC$ evalúa cada política a sus propios precios finales $p^A$ vs. $p^B$, por lo que puede invertir el ordenamiento.',
      },
    ],
    flashcards: [
      {
        id: 'bie-1',
        front: '¿Por qué la integral de línea marshalliana $\\Delta W = -\\sum_i \\int x_i^M dp_i$ sufre de dependencia de trayectoria?',
        back: 'Un campo vectorial admite una integral independiente de la trayectoria si y solo si su matriz jacobiana es simétrica. Como $\\frac{\\partial x_i^M}{\\partial p_j} \\neq \\frac{\\partial x_j^M}{\\partial p_i}$ en general, cambiar $p_1$ y luego $p_2$ da un resultado distinto al orden inverso.',
      },
      {
        id: 'bie-2',
        front: '¿Por qué $VC$ y $VE$ sí son independientes de la trayectoria?',
        back: 'Porque integran demandas <strong>hicksianas</strong> $h_i(p, \\bar{u})$, cuya matriz jacobiana $[\\partial h_i/\\partial p_j] = [\\partial^2 e / \\partial p_i \\partial p_j]$ es siempre <strong>simétrica</strong> por el Teorema de Young.',
      },
      {
        id: 'bie-3',
        front: 'Bajo la convención unificada de bienestar, ¿qué ordenamiento guardan $VC$, $\\Delta EC$ y $VE$ cuando baja $p_1$ para un bien normal?',
        back: '$0 < VC \\le \\Delta EC \\le VE$. El ingreso adicional equivalente a precios iniciales ($VE$) es mayor que el monto máximo que el consumidor pagaría a los nuevos precios ($VC$), y $\\Delta EC$ queda acotado entre ambos.',
      },
      {
        id: 'bie-4',
        front: '¿Cuándo coinciden exactamente $VC = \\Delta EC = VE$ ante un cambio de precio $p_1$?',
        back: 'Cuando el <strong>efecto ingreso es cero</strong> sobre el bien cuyo precio cambia (como ocurre en el tramo interior de una función de utilidad <strong>cuasilineal</strong> $u = \\alpha\\sqrt{x_1} + x_2$), pues entonces $x_1^M(p_1) = h_1(p_1, u_0) = h_1(p_1, u_1)$.',
      },
      {
        id: 'bie-5',
        front: '¿Cómo acotan los índices de Laspeyres y Paasche a $VE$ y $VC$?',
        back: 'Como $p^1 \\cdot x^2 \\ge e(p^1, u_2)$, Laspeyres es una <strong>cota superior</strong> de $VE$ ($Q_L \\ge VE$). Como $p^2 \\cdot x^1 \\ge e(p^2, u_1)$, Paasche es una <strong>cota inferior</strong> de $VC$ ($VC \\ge Q_P$).',
      },
      {
        id: 'bie-6',
        front: '¿Por qué se prefiere $VE$ sobre $VC$ al comparar dos políticas alternativas $A$ y $B$ desde un mismo punto inicial?',
        back: 'Porque $VE(p^1, u_k) = e(p^1, u_k) - m^1$ es una función estrictamente creciente de $u_k$ valuada a un vector de precios <em>fijo</em> $p^1$. Así, $VE_A > VE_B \\iff u_A > u_B$, mientras que $VC$ usa precios finales distintos para $A$ y $B$.',
      },
      {
        id: 'bie-7',
        front: '¿Qué relación existe entre $VC$ de Hicks y $VC$ de Slutsky en preferencias de complementos perfectos (Leontief)?',
        back: 'Son <strong>exactamente iguales</strong> ($VC_H = VC_S$), ya que con curvas de indiferencia en ángulo recto no hay efecto sustitución: mantener la utilidad $u_0$ exige exactamente la misma canasta $x^0$.',
      },
    ],
  },
};
