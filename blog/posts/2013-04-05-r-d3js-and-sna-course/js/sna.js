(function () {
  // Keep the original D3 v3 force layout, scoped to this article.
  var width = 650, height = 360;
  var root = d3.select('#sna-network');
  var svg = root.append('svg').attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', '100%').attr('height', height).attr('role', 'img');
  var force = d3.layout.force().charge(-120).linkDistance(30).size([width, height]);
  var variables = ['degree_norm', 'degree', 'betweenness', 'betweenness_norm', 'closeness', 'eigen_vector_centrality'];
  var colors = ['aqua', 'black', 'blue', 'fuchsia', 'gray', 'green', 'lime', 'maroon', 'navy', 'olive', 'orange', 'purple', 'red', 'silver', 'teal', 'white', 'yellow'];
  function element(id) { return document.getElementById('sna-' + id); }
  function options(id, values, selected) {
    values.forEach(function (value) {
      var option = document.createElement('option');
      option.value = value; option.textContent = value;
      element(id).appendChild(option);
    });
    if (selected) element(id).value = selected;
  }
  options('size', variables); options('color', variables);
  options('label', ['nothing', 'name'].concat(variables));
  options('color-min', colors, 'aqua'); options('color-max', colors, 'black');

  d3.json('data/networks.json', function (error, json) {
    if (error) { root.append('p').text('The network data could not be loaded.'); return; }
    var nodes = json.nodes;
    force.nodes(nodes).links(json.links).start();
    var link = svg.selectAll('.sna-link').data(json.links).enter().append('line')
      .attr('class', 'sna-link').style('stroke', '#999').style('stroke-opacity', .6);
    var node = svg.selectAll('.sna-node').data(nodes).enter().append('circle')
      .attr('class', 'sna-node').attr('r', 5).style('fill', '#222')
      .style('stroke', '#fff').style('stroke-width', 1.5).call(force.drag);
    var text = svg.selectAll('.sna-label').data(nodes).enter().append('text')
      .attr('class', 'sna-label').attr('font-size', 15).text('').call(force.drag);
    force.on('tick', function () {
      // Keep the draggable nodes within the responsive viewBox.
      nodes.forEach(function (d) {
        d.x = Math.max(20, Math.min(width - 20, d.x));
        d.y = Math.max(20, Math.min(height - 20, d.y));
      });
      link.attr('x1', function (d) { return d.source.x; }).attr('y1', function (d) { return d.source.y; })
        .attr('x2', function (d) { return d.target.x; }).attr('y2', function (d) { return d.target.y; });
      node.attr('cx', function (d) { return d.x; }).attr('cy', function (d) { return d.y; });
      text.attr('x', function (d) { return d.x + 10; }).attr('y', function (d) { return d.y + 10; });
    });
    function size() {
      var variable = element('size').value;
      var scale = d3.scale.linear().domain(d3.extent(nodes, function (d) { return d[variable]; }))
        .range([+element('size-min').value, +element('size-max').value]);
      node.transition().attr('r', function (d) { return scale(d[variable]); });
    }
    function color() {
      var variable = element('color').value;
      var scale = d3.scale.linear().domain(d3.extent(nodes, function (d) { return d[variable]; }))
        .range([element('color-min').value, element('color-max').value]);
      node.transition().style('fill', function (d) { return scale(d[variable]); });
    }
    function label() {
      var variable = element('label').value, digits = +element('label-digits').value;
      text.attr('font-size', +element('label-size').value).text(function (d) {
        if (variable === 'nothing') return '';
        return variable === 'name' ? d.name : Number(d[variable]).toFixed(digits);
      });
    }
    ['size', 'size-min', 'size-max'].forEach(function (id) { element(id).addEventListener('change', size); });
    ['color', 'color-min', 'color-max'].forEach(function (id) { element(id).addEventListener('change', color); });
    ['label', 'label-size', 'label-digits'].forEach(function (id) { element(id).addEventListener('change', label); });
  });
}());
