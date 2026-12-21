function (el, x, settings) {
  const automatic = settings.automatic;
  const chart = Highcharts.charts.find(c => c && el.contains(c.renderTo));
  const spanish = document.documentElement.lang.startsWith('es');
  const labels = spanish ? {
    adjusted: 'FEV1 basal (mL) | Diferencia ajustada',
    raw: 'Grupo de tratamiento | Diferencia de medias',
    pause: 'Pausar', play: 'Reproducir',
    groups: 'Ver medias por grupo', baseline: 'Ver ajuste por basal',
    depth: 'Profundidad (eje Z): FEV1 basal en mL'
  } : {
    adjusted: 'Baseline FEV1 (mL) | Adjusted difference',
    raw: 'Treatment group | Difference in means',
    pause: 'Pause', play: 'Play',
    groups: 'Show group means', baseline: 'Adjust for baseline',
    depth: 'Depth (Z axis): baseline FEV1 in mL'
  };
  if (spanish) {
    chart.xAxis[0].setCategories(['Control', 'Tratamiento'], false);
    chart.yAxis[0].setTitle({text: 'Cambio en FEV1 (mL)'}, false);
    chart.series.find(s => s.name === 'Treatment')
      .update({name: 'Tratamiento'}, false);
    chart.update({tooltip: {
      pointFormat: 'Basal: {point.z} mL<br>Cambio: {point.y} mL'
    }}, false);
  }
  // Keep this axis's native title, ticks and labels in screen
  // coordinates. The grid and series still use the 3D projection.
  chart.yAxis[0].axis3D.fix3dPosition = position => position;
  chart.yAxis[0].isDirty = true;
  chart.redraw(false);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let adjusted = false;
  let timer = null;
  let moving = false;

  const controls = document.createElement('div');
  controls.className = 'text-center';
  const status = document.createElement('p');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn-light btn-sm text-dark border';
  controls.append(status, button);
  el.after(controls);

  function label() {
    const effect = Math.round(settings.effects[adjusted ? 1 : 0]);
    status.textContent = (adjusted ? labels.adjusted : labels.raw) +
      ' +' + effect + ' mL';
    button.textContent = automatic
      ? (timer ? labels.pause : labels.play)
      : (adjusted ? labels.groups : labels.baseline);
  }

  function turn() {
    if (moving || !el.isConnected) return;
    moving = true;
    const start = adjusted ? 90 : 0;
    adjusted = !adjusted;
    const end = adjusted ? 90 : 0;
    const options = chart.options.chart.options3d;
    // Match the depth of the point cloud to the available width.
    options.depth = chart.plotWidth * 0.88;
    for (const axis of [chart.xAxis[0], chart.zAxis[0]]) {
      axis.update({visible: false}, false);
    }
    const lines = chart.series.filter(s => s.options.id &&
      /^(raw|adjusted) /.test(s.options.id));
    const prefix = adjusted ? 'adjusted ' : 'raw ';
    const fadeLines = automatic && !reducedMotion;
    lines.forEach(s => s.setVisible(fadeLines, false));
    const box = chart.get('depth-frame');
    if (!reducedMotion) {
      box.setVisible(true, false);
      status.textContent = labels.depth;
    }
    const then = performance.now();
    function frame(now) {
      if (!el.isConnected) return;
      const t = reducedMotion ? 1 : Math.min(1, (now - then) / 1500);
      const progress = (1 - Math.cos(Math.PI * t)) / 2;
      options.beta = start + (end - start) * progress;
      // Tilt gently in mid-turn and settle flat at both ends.
      options.alpha = 8 * 4 * progress * (1 - progress);
      if (t === 1) {
        box.setVisible(false, false);
        const axis = adjusted ? chart.zAxis[0] : chart.xAxis[0];
        axis.update({visible: true}, false);
        lines.forEach(s => s.setVisible(s.options.id.startsWith(prefix), false));
        moving = false;
        label();
      }
      chart.redraw(false);
      if (fadeLines) {
        // Fade out over the first third and back in over the last.
        for (const line of lines) {
          const phase = line.options.id.startsWith(prefix) ? 1 - t : t;
          const opacity = (1 + Math.cos(Math.PI * Math.min(1, 3 * phase))) / 2;
          line.graph?.attr({opacity});
        }
      }
      if (box.visible && box.graph) {
        box.graph.attr({opacity: 0.65 * Math.sin(Math.PI * t)});
      }
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function play() {
    timer = setInterval(turn, 5000);
    label();
  }
  button.onclick = () => {
    if (!automatic) return turn();
    if (!timer) return play();
    clearInterval(timer);
    timer = null;
    label();
  };
  if (automatic && !reducedMotion) play();
  label();
  Highcharts.addEvent(chart, 'beforeRedraw', () => {
    chart.options.chart.options3d.depth = chart.plotWidth * 0.88;
  });
  Highcharts.addEvent(chart, 'destroy', () => {
    clearInterval(timer);
    controls.remove();
  });
}
