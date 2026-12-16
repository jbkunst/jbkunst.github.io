# Datos del ejemplo

Fuente: Instituto Nacional de Estadísticas de Chile (INE), publicación de
flujos laborales del 16 de diciembre de 2026, período junio de 2026.
Recuperación: 16 de diciembre de 2026. Las cifras son provisionales.

- [Producto y descargas del INE](https://www.ine.gob.cl/estadisticas-por-tema/mercado-laboral/flujos-laborales-con-rraa).
- [Datos del visualizador](https://www.ine.gob.cl/docs/default-source/estadisticas-registros-administrativos/flujos-producto.json).
- [Mapa utilizado por el visualizador](https://www.ine.gob.cl/docs/default-source/nuevos-productos/productos/flujos-laborales/js/flujos-producto.js?v=0207r3).

`rates-2026-06.csv` conserva únicamente junio de 2026 y la dimensión
`region` del JSON oficial. Cada fila representa una región de residencia
de la persona trabajadora. `region_code` es su código administrativo;
`north_order` conserva el orden de `dims[region].cats`; `net_creation`
proviene de `t_rot_neta` y está en puntos porcentuales; `permanence`
proviene de `t_per` y está en porcentaje. Se conserva la precisión de tres
decimales de la fuente; el artículo redondea a uno para las figuras.

`regions-map.json` contiene los 16 trazados de `MAPA.regiones` del archivo
JavaScript del INE. `codigo` se renombra `region_code` y se convierte en
cadena; `d` se renombra `path`. Se conservan las coordenadas SVG originales,
sin reproyección ni simplificación adicional. Es el mapa esquemático del
visualizador, no un GeoJSON ni una cartografía para análisis espacial.

El mapa de Highcharts `countries/cl/cl-all.geo.json` consultado en esta
fecha contenía 15 regiones, por lo que no se usó: faltaba Ñuble.

Las 32 tasas redondeadas se cotejaron con las dos infografías del INE
aportadas para este ejemplo. Los valores nacionales de la nota de prensa
no se calculan como promedio simple de estas tasas regionales.

`prepare-data.R` reproduce la extracción desde la raíz del repositorio.
Las URLs del INE se actualizan: el script comprueba el período de la
publicación y se detiene si ya no es junio de 2026. El render habitual lee
las copias locales y no descarga datos. Probado con highcharter 0.12.6.1
(Highcharts 12.6.2), disponible en https://github.com/jbkunst/highcharter.
