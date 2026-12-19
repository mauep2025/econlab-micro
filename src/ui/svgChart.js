/**
 * EconLab Micro — Lightweight Responsive SVG Chart Toolkit
 * Crisp 2D mathematical plots with automatic ticks, clipping, curves, vectors, and shaded regions.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = String(text);
  return node;
}

export function niceMax(rawMax) {
  if (!Number.isFinite(rawMax) || rawMax <= 0) return 10;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const normalized = rawMax / magnitude;
  let step;
  if (normalized <= 1.2) step = 1.2;
  else if (normalized <= 1.5) step = 1.5;
  else if (normalized <= 2) step = 2;
  else if (normalized <= 2.5) step = 2.5;
  else if (normalized <= 3) step = 3;
  else if (normalized <= 4) step = 4;
  else if (normalized <= 5) step = 5;
  else if (normalized <= 6) step = 6;
  else if (normalized <= 8) step = 8;
  else step = 10;
  return step * magnitude;
}

function formatTick(val) {
  if (Math.abs(val) < 1e-9) return '0';
  if (Math.abs(val) >= 100 || Number.isInteger(val)) return String(Math.round(val));
  return Number(val.toFixed(2)).toString();
}

let clipCounter = 0;

export function createPlot({
  width = 560,
  height = 420,
  xMin = 0,
  xMax = 10,
  yMin = 0,
  yMax = 10,
  xLabel = 'x₁',
  yLabel = 'x₂',
  ticks = 5,
  padding = { top: 24, right: 26, bottom: 48, left: 54 },
} = {}) {
  clipCounter += 1;
  const clipId = `econlab-clip-${clipCounter}`;

  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;

  const xSpan = Math.max(xMax - xMin, 1e-6);
  const ySpan = Math.max(yMax - yMin, 1e-6);

  const sx = (x) => padding.left + ((x - xMin) / xSpan) * plotW;
  const sy = (y) => padding.top + plotH - ((y - yMin) / ySpan) * plotH;

  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Gráfica económica con eje horizontal ${xLabel} y eje vertical ${yLabel}`,
  });

  // Defs: Clip path & arrow markers
  const defs = el('defs');
  const clipPath = el('clipPath', { id: clipId });
  clipPath.appendChild(
    el('rect', { x: padding.left, y: padding.top, width: plotW, height: plotH })
  );
  defs.appendChild(clipPath);
  svg.appendChild(defs);

  // Layers
  const gridLayer = el('g');
  const areaLayer = el('g', { 'clip-path': `url(#${clipId})` });
  const curveLayer = el('g', { 'clip-path': `url(#${clipId})` });
  const axisLayer = el('g');
  const markerLayer = el('g');

  svg.appendChild(gridLayer);
  svg.appendChild(areaLayer);
  svg.appendChild(curveLayer);
  svg.appendChild(axisLayer);
  svg.appendChild(markerLayer);

  // Grid & Ticks
  for (let i = 0; i <= ticks; i += 1) {
    const xv = xMin + (i / ticks) * xSpan;
    const px = sx(xv);
    gridLayer.appendChild(
      el('line', {
        x1: px,
        y1: padding.top,
        x2: px,
        y2: padding.top + plotH,
        stroke: 'var(--chart-grid)',
        'stroke-width': 1,
      })
    );
    axisLayer.appendChild(
      el(
        'text',
        {
          x: px,
          y: padding.top + plotH + 17,
          'text-anchor': 'middle',
          class: 'svg-tick-label',
        },
        formatTick(xv)
      )
    );

    const yv = yMin + (i / ticks) * ySpan;
    const py = sy(yv);
    gridLayer.appendChild(
      el('line', {
        x1: padding.left,
        y1: py,
        x2: padding.left + plotW,
        y2: py,
        stroke: 'var(--chart-grid)',
        'stroke-width': 1,
      })
    );
    axisLayer.appendChild(
      el(
        'text',
        {
          x: padding.left - 8,
          y: py + 4,
          'text-anchor': 'end',
          class: 'svg-tick-label',
        },
        formatTick(yv)
      )
    );
  }

  // Primary Axes
  axisLayer.appendChild(
    el('line', {
      x1: padding.left,
      y1: padding.top + plotH,
      x2: padding.left + plotW,
      y2: padding.top + plotH,
      stroke: 'var(--chart-axis)',
      'stroke-width': 1.5,
    })
  );
  axisLayer.appendChild(
    el('line', {
      x1: padding.left,
      y1: padding.top,
      x2: padding.left,
      y2: padding.top + plotH,
      stroke: 'var(--chart-axis)',
      'stroke-width': 1.5,
    })
  );

  // Axis Labels
  axisLayer.appendChild(
    el(
      'text',
      {
        x: padding.left + plotW / 2,
        y: height - 10,
        'text-anchor': 'middle',
        class: 'svg-axis-label',
      },
      xLabel
    )
  );
  axisLayer.appendChild(
    el(
      'text',
      {
        x: 16,
        y: padding.top + plotH / 2,
        'text-anchor': 'middle',
        class: 'svg-axis-label',
        transform: `rotate(-90 16 ${padding.top + plotH / 2})`,
      },
      yLabel
    )
  );

  return {
    svg,
    sx,
    sy,
    xMin,
    xMax,
    yMin,
    yMax,

    addPolygon(points, { fill = 'var(--chart-area-cs)', stroke = 'none', opacity = 1 } = {}) {
      if (!points || points.length < 3) return;
      const pts = points.map(([x, y]) => `${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join(' ');
      areaLayer.appendChild(
        el('polygon', { points: pts, fill, stroke, opacity })
      );
    },

    addLine(x1, y1, x2, y2, { stroke = 'var(--chart-budget)', width: sw = 2, dash = null, opacity = 1 } = {}) {
      curveLayer.appendChild(
        el('line', {
          x1: sx(x1).toFixed(2),
          y1: sy(y1).toFixed(2),
          x2: sx(x2).toFixed(2),
          y2: sy(y2).toFixed(2),
          stroke,
          'stroke-width': sw,
          'stroke-dasharray': dash,
          opacity,
        })
      );
    },

    addPath(points, { stroke = 'var(--chart-ic)', width: sw = 2.2, dash = null, opacity = 1 } = {}) {
      if (!points || points.length < 2) return;
      let d = '';
      let penDown = false;
      for (const pt of points) {
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) {
          penDown = false;
          continue;
        }
        const px = sx(pt[0]);
        const py = sy(pt[1]);
        if (!penDown) {
          d += `M ${px.toFixed(2)} ${py.toFixed(2)} `;
          penDown = true;
        } else {
          d += `L ${px.toFixed(2)} ${py.toFixed(2)} `;
        }
      }
      if (!d) return;
      curveLayer.appendChild(
        el('path', {
          d: d.trim(),
          fill: 'none',
          stroke,
          'stroke-width': sw,
          'stroke-dasharray': dash,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          opacity,
        })
      );
    },

    addGuides(x, y, { stroke = 'var(--text-muted)', opacity = 0.55 } = {}) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      curveLayer.appendChild(
        el('line', {
          x1: sx(x).toFixed(2),
          y1: sy(y).toFixed(2),
          x2: sx(x).toFixed(2),
          y2: sy(yMin).toFixed(2),
          stroke,
          'stroke-width': 1,
          'stroke-dasharray': '3 3',
          opacity,
        })
      );
      curveLayer.appendChild(
        el('line', {
          x1: sx(xMin).toFixed(2),
          y1: sy(y).toFixed(2),
          x2: sx(x).toFixed(2),
          y2: sy(y).toFixed(2),
          stroke,
          'stroke-width': 1,
          'stroke-dasharray': '3 3',
          opacity,
        })
      );
    },

    addPoint(x, y, { fill = 'var(--chart-point-c)', radius = 5.5, label = '', dx = 8, dy = -8 } = {}) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const px = sx(x);
      const py = sy(y);
      markerLayer.appendChild(
        el('circle', {
          cx: px.toFixed(2),
          cy: py.toFixed(2),
          r: radius,
          fill,
          stroke: 'var(--chart-bg)',
          'stroke-width': 2,
        })
      );
      if (label) {
        // Keep label inside viewbox bounds
        const clampedX = Math.min(Math.max(px + dx, padding.left + 6), width - padding.right - 48);
        const clampedY = Math.min(Math.max(py + dy, padding.top + 14), padding.top + plotH - 6);
        markerLayer.appendChild(
          el(
            'text',
            {
              x: clampedX.toFixed(2),
              y: clampedY.toFixed(2),
              class: 'svg-annotation',
              fill,
            },
            label
          )
        );
      }
    },

    addLabel(x, y, text, { fill = 'var(--text-secondary)', anchor = 'start', dx = 0, dy = 0, size = 11 } = {}) {
      const px = sx(x) + dx;
      const py = sy(y) + dy;
      markerLayer.appendChild(
        el(
          'text',
          {
            x: px.toFixed(2),
            y: py.toFixed(2),
            'text-anchor': anchor,
            class: 'svg-annotation',
            style: `font-size: ${size}px; fill: ${fill};`,
          },
          text
        )
      );
    },
  };
}
