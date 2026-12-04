// Each chart owns its recurrence state; the three timers must not share it.
jQuery(function () {
	
	Highcharts.setOptions({
		global: {
			useUTC: false
		}
	});
	
	function rnd_norm(){
		var theta, r, noise;
		theta = 2*3.1415*Math.random();
		r = Math.pow(-2*Math.log(Math.random()),0.5);
		var norm = r*Math.cos(theta);
		return norm
	}
	
	var yi0 = Math.random(), yi1 = Math.random(), yi2 = Math.random();
	var phi1 = -.80;

	var chart;
	chart = new Highcharts.Chart({
		chart: {  renderTo: 'container_m2', type: 'line', marginRight: 10, 
				events: {
					load: function() {
					// set up the updating of the chart each second
					var series = this.series[0];
					setInterval(function() {
								yi2 = phi1*yi2 + rnd_norm();
								var x = (new Date()).getTime(), // current time
								y = yi2;
								series.addPoint([x, y], true, true);
							}, 500);
					}
				}
		},
		title: { text: 'AR(1) with φ = ' + phi1, },
		xAxis: { type: 'datetime', tickPixelInterval: 150},
		yAxis: { title: { text: 'Value' }, min: -5, max: 5, plotLines: [{color: '#FF0000', width: 2, value: 0 }] },
		tooltip: { formatter: function() { return '<b>'+ this.series.name +'</b><br/>'+ Highcharts.dateFormat('%Y-%m-%d %H:%M:%S', this.x) +'<br/>'+ Highcharts.numberFormat(this.y, 2);}            },
		legend: { enabled: false },
		exporting: { enabled: false },
		plotOptions: { line: { lineWidth: 1.5, marker: { enabled: false }, states: { hover: { marker: { enabled: true, symbol: 'circle', radius: 1, lineWidth: 1 } } } } },
		series: [{ name: 'Random data',
					data: (function() {
					// generate an array of random data
					var data = [],
						time = (new Date()).getTime(),
						i;
					for (i = -20; i <= 0; i++) {
						yi2 = phi1*yi2 +  rnd_norm();
						data.push({ x: time + i * 500, y: yi2 });
					}
					return data;
				})()
		}]
	});
	
	var phi2 = .80;
	var chart1;
	chart1 = new Highcharts.Chart({
		chart: {  renderTo: 'container_m1', type: 'line', marginRight: 10, 
				events: {
					load: function() {
					// set up the updating of the chart each second
					var series = this.series[0];
					setInterval(function() {
								yi1 = phi2*yi1 + rnd_norm();
								var x = (new Date()).getTime(), // current time
								y = yi1;
								series.addPoint([x, y], true, true);
							}, 500);
					}
				}
		},
		title: { text: 'AR(1) with φ = ' + phi2, },
		xAxis: { type: 'datetime', tickPixelInterval: 150},
		yAxis: { title: { text: 'Value' }, min: -5, max: 5, plotLines: [{color: '#FF0000', width: 2, value: 0 }] },
		tooltip: { formatter: function() { return '<b>'+ this.series.name +'</b><br/>'+ Highcharts.dateFormat('%Y-%m-%d %H:%M:%S', this.x) +'<br/>'+ Highcharts.numberFormat(this.y, 2);}            },
		legend: { enabled: false },
		exporting: { enabled: false },
		plotOptions: { line: { lineWidth: 1.5, marker: { enabled: false }, states: { hover: { marker: { enabled: true, symbol: 'circle', radius: 1, lineWidth: 1 } } } } },
		series: [{ name: 'Random data',
					data: (function() {
					// generate an array of random data
					var data = [],
						time = (new Date()).getTime(),
						i;
					for (i = -20; i <= 0; i++) {
						yi1 = phi2*yi1 + rnd_norm();
						data.push({ x: time + i * 500, y: yi1 });
					}
					return data;
				})()
		}]
	});
	
	var phi0 = .0;
	var chart2;
	chart2 = new Highcharts.Chart({
		chart: {  renderTo: 'container_m0', type: 'line', marginRight: 10, 
				events: {
					load: function() {
					// set up the updating of the chart each second
					var series = this.series[0];
					setInterval(function() {
								yi0 = phi0*yi0 + rnd_norm();
								var x = (new Date()).getTime(), // current time
								y = yi0;
								series.addPoint([x, y], true, true);
							}, 500);
					}
				}
		},
		title: { text: 'White Noise (φ=0)', },
		xAxis: { type: 'datetime', tickPixelInterval: 150},
		yAxis: { title: { text: 'Value' }, min: -5, max: 5, plotLines: [{color: '#FF0000', width: 2, value: 0 }] },
		tooltip: { formatter: function() { return '<b>'+ this.series.name +'</b><br/>'+ Highcharts.dateFormat('%Y-%m-%d %H:%M:%S', this.x) +'<br/>'+ Highcharts.numberFormat(this.y, 2);}            },
		legend: { enabled: false },
		exporting: { enabled: false },
		plotOptions: { line: { lineWidth: 1.5, marker: { enabled: false }, states: { hover: { marker: { enabled: true, symbol: 'circle', radius: 1, lineWidth: 1 } } } } },
		series: [{ name: 'Random data',
					data: (function() {
					// generate an array of random data
					var data = [],
						time = (new Date()).getTime(),
						i;
					for (i = -20; i <= 0; i++) {
						yi0 = phi0*yi0 + rnd_norm();
						data.push({ x: time + i * 500, y: yi0 });
					}
					return data;
				})()
		}]
	});
	
});
