function followVisibleLegend(el) {
  const chart = Highcharts.charts.find(candidate =>
    candidate && (candidate.renderTo === el || el.contains(candidate.renderTo))
  );
  if (!chart || !chart.legend || chart.legend.metroVisibleEndpoints) return;

  const legend = chart.legend;
  const nativeLayout = legend.proximatePositions;
  const nativePosition = legend.positionItem;
  legend.metroVisibleEndpoints = true;

  // Keep Highcharts' collision handling, but supply only points in the window
  // while it calculates label positions. Restore the real series immediately.
  legend.proximatePositions = function() {
    const saved = this.allItems.map(series => ({ series, points: series.points }));
    try {
      saved.forEach(({ series, points }) => {
        if (!points || !series.xAxis) return;
        const { min, max } = series.xAxis.getExtremes();
        series.points = points.filter(point =>
          Number.isFinite(point.y) && point.x >= min && point.x <= max
        );
      });
      return nativeLayout.call(this);
    } finally {
      saved.forEach(({ series, points }) => { series.points = points; });
    }
  };

  // Navigator redraws can disable chart animation. Give just the proximate
  // labels a short transition, leaving the mobile layout to Highcharts.
  legend.positionItem = function(series) {
    const item = series.legendItem;
    if (!this.proximate || series.checkbox || !item || !item.group) {
      return nativePosition.call(this, series);
    }
    const x = item.x || 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    item.group.animate({
      translateX: this.options.rtl ? this.legendWidth - x - 2 * this.options.symbolPadding - 4 : x,
      translateY: item.y || 0
    }, { duration: reduced ? 0 : 180 }, () => {
      Highcharts.fireEvent(this, 'afterPositionItem', { item: series });
    });
  };

  if (legend.proximate) {
    legend.proximatePositions();
    legend.positionItems();
  }
}
