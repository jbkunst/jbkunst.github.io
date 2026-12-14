# Categorías aplicadas a jkunst.com

Actualización del 14 de diciembre de 2026, incorporando las decisiones de la conversación.

La clasificación final contiene **16 categorías**. Se mantienen **highcharter y shiny** como excepciones por herramienta, además de **minipost y dont-forget** por su función editorial. Se conservan sus asignaciones existentes. **No se crea functional-programming**: Many models queda en `[statistics, highcharter, minipost]`.

El alcance comprende 55 archivos QMD: 53 versiones principales, la traducción del HMM y una versión alternativa de credit vintages. Cambian las categorías en **46 archivos**; los otros nueve conservan las que tenían. Los tres borradores mantienen `draft: true`.

Se renderizaron las **43 páginas afectadas que no son borradores** y el listado del blog. Se verificó que el texto y el código mostrados coinciden con las versiones anteriores, y que los cambios en los QMD se limitan a `categories`. Los tres borradores conservan su estado y no se incorporaron al listado.

## Resumen del listado

Conteos según las fuentes: 51 entradas, incluida la referencia visual Quarto post example; se excluyen los borradores y la traducción que el listado omite expresamente.

| Medida | Antes | Después |
|---|---:|---:|
| Categorías distintas | 35 | 16 |
| Asignaciones de categorías | 162 | 113 |
| Categorías con un solo post | 16 | 2 |

| Categoría final | Posts |
|---|---:|
| `highcharter` | 28 |
| `data-visualization` | 27 |
| `minipost` | 13 |
| `maps` | 7 |
| `statistics` | 7 |
| `time-series` | 6 |
| `animation` | 3 |
| `credit-risk` | 3 |
| `dont-forget` | 3 |
| `economics` | 3 |
| `machine-learning` | 3 |
| `networks` | 3 |
| `public-transport` | 3 |
| `chess` | 2 |
| `personal` | 1 |
| `shiny` | 1 |

## Criterios aplicados

- Unificar variantes como `visualization` / `data-visualization`, `stats` / `statistics` y `credit risk` / `credit-risk`.
- Clasificar los ejercicios por su contenido: mapas, redes, visualización, estadística, series temporales o aprendizaje automático.
- Mantener `public-transport` y completar sus tres artículos relacionados; completar también las asignaciones de `networks` en ajedrez y Game of Thrones.
- Conservar categorías pequeñas con una función reconocible, como `chess`, `personal` y la excepción explícita de `shiny`.
- Mantener `minipost` como indicación del alcance editorial y `dont-forget` como colección de apuntes de consulta.
- Evitar reemplazar el singleton `purrr` por otro nuevo; el ajuste de modelos por país queda en `statistics`.
- Mantener las mismas categorías en ambas versiones del HMM.

## Nombres retirados

En los 55 archivos se retiran estos **21 nombres**; dos de ellos (`credit risk` y `model validation`) solo aparecían en borradores. No se crea ninguna categoría nueva.

`Bayesian-statistics`, `D3`, `OpenStreetMap`, `R`, `climate`, `credit risk`, `explainability`, `ggplot2`, `highcharts`, `htmlwidgets`, `model validation`, `motor-sport`, `movies`, `package`, `pokemon`, `probability`, `purrr`, `rayshader`, `spanish`, `stats`, `visualization`.

## Cambio por archivo

| Post | Antes | Después |
|---|---|---|
| [Understanding SHAP one path at a time](blog/posts/2000-01-02-understanding-shap-one-path-at-a-time/index.qmd) | `R`, `machine-learning`, `explainability` | `machine-learning` |
| [Live Auto&shy;regressive Process](blog/posts/2012-08-27-live-autoregressive-process/index.qmd) | `statistics`, `time-series`, `highcharts`, `minipost` | `time-series`, `minipost` |
| [R, D3js and SNA Course](blog/posts/2013-04-05-r-d3js-and-sna-course/index.qmd) | `R`, `networks`, `D3` | `networks` |
| [ggplot with a highcharts taste](blog/posts/2014-04-28-ggplot-with-a-highcharts-taste/index.qmd) | `R`, `ggplot2`, `data-visualization` | `data-visualization` |
| [Plotting GTFS data with R](blog/posts/2014-10-24-plotting-gtfs-data-with-r/index.qmd) | `R`, `maps`, `ggplot2`, `public-transport` | `maps`, `public-transport` |
| [Visualizing sort algorithms with ggplot2](blog/posts/2015-09-25-visualizing-sort-algorithms-with-ggplot2/index.qmd) | `ggplot2`, `data-visualization` | `data-visualization` |
| [rchess a Chess Package for R](blog/posts/2015-10-07-rchess-a-chess-package-for-r/index.qmd) | `package`, `htmlwidgets`, `chess` | `chess` |
| [Visualizing Chess Data With ggplot](blog/posts/2015-10-30-visualizing-chess-data-with-ggplot/index.qmd) | `data-visualization`, `ggplot2`, `chess` | `data-visualization`, `chess`, `networks` |
| [BythMusteR: mobile phone evolution](blog/posts/2016-03-01-bythmusters-mobile-phone-evolution/index.qmd) | `visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [Visualizing Movies Gross Income](blog/posts/2016-03-18-viz-gross-income-movies/index.qmd) | `R`, `ggplot2`, `highcharter`, `movies` | `data-visualization`, `highcharter` |
| [How to: Weather Radials](blog/posts/2016-03-24-how-to-weather-radials/index.qmd) | `data-visualization`, `highcharter`, `ggplot2`, `minipost` | `data-visualization`, `highcharter`, `minipost` |
| [Adding motion to choropleths](blog/posts/2016-04-12-adding-motion-to-choropleths/index.qmd) | `maps`, `highcharter`, `animation` | `maps`, `animation`, `highcharter` |
| [Case study: animation and other visualizations](blog/posts/2016-06-23-case-study-animation-and-other-visualizations/index.qmd) | `visualization`, `highcharter`, `animation`, `climate` | `data-visualization`, `animation`, `highcharter` |
| [Replicating NYT Weather App](blog/posts/2016-12-02-replicating-nyt-weather-app/index.qmd) | `data-visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [Interactive and Styled Middle Earth Map](blog/posts/2016-12-15-interactive-and-styled-middle-earth-map/index.qmd) | `maps`, `highcharter` | `maps`, `highcharter` |
| [Thematic Interactive Map](blog/posts/2017-01-05-thematic-interactive-map/index.qmd) | `maps`, `data-visualization`, `highcharter`, `minipost` | `maps`, `highcharter`, `minipost` |
| [2017 Goals](blog/posts/2017-01-06-2017-goals/index.qmd) | `personal` | `personal` |
| [Giving a Thematic Touch to your Interactive Chart](blog/posts/2017-03-03-giving-a-thematic-touch-to-your-interactive-chart/index.qmd) | `data-visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [Using tooltips in unexpected ways](blog/posts/2019-02-04-using-tooltips-in-unexpected-ways/index.qmd) | `data-visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [When charts are integrated in the web page](blog/posts/2019-04-08-when-charts-are-integrated-in-the-web-page/index.qmd) | `data-visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [#GOT Animating the Shifting of Affiliations](blog/posts/2019-04-23-got-animating-the-shifting-of-affiliations/index.qmd) | `data-visualization`, `ggplot2`, `animation` | `animation`, `networks` |
| [#30diasdegraficos Parte 1](blog/posts/2020-05-12-30diasdegraficos-parte-1/index.qmd) | `spanish`, `highcharter`, `data-visualization`, `ggplot2` | `data-visualization`, `highcharter` |
| [#30diasdegraficos Parte 2](blog/posts/2020-05-22-30diasdegraficos-parte-2/index.qmd) | `spanish`, `highcharter`, `data-visualization`, `ggplot2` | `data-visualization`, `highcharter` |
| [#30diasdegraficos Parte 3](blog/posts/2020-06-02-30diasdegraficos-parte-3/index.qmd) | `spanish`, `highcharter`, `data-visualization`, `ggplot2` | `data-visualization`, `highcharter` |
| [The tale of two charts combined](blog/posts/2020-06-15-when-2-charts-are-more-than-1/index.qmd) | `data-visualization`, `highcharter` | `data-visualization`, `highcharter` |
| [valueBoxes and Sparklines](blog/posts/2020-06-26-valuebox-and-sparklines/index.qmd) | `shiny`, `highcharter`, `htmlwidgets` | `data-visualization`, `highcharter`, `shiny` |
| [Favorite and retweet counts from @year_progress](blog/posts/2021-01-06-favorite-and-retweets-counts-from-yearprogress-account/index.qmd) | `minipost`, `highcharter`, `visualization` | `data-visualization`, `highcharter`, `minipost` |
| [Minimalist tooltips with Highcharter](blog/posts/2021-01-07-minimalistic-tooltips-with-highcharter-and-highcharts/index.qmd) | `minipost`, `highcharter`, `visualization` | `data-visualization`, `highcharter`, `minipost` |
| [Using emoji with Highcharter](blog/posts/2021-01-10-using-emoji-with-highcharterhighcharts/index.qmd) | `minipost`, `highcharter`, `visualization` | `data-visualization`, `highcharter`, `minipost` |
| [Regression, ANOVA, and the t-test are related](blog/posts/2021-06-08-regression-anova-t-test/index.qmd) | `minipost`, `stats`, `dont-forget` | `statistics`, `minipost`, `dont-forget` |
| [Simulating and watching autoregressive processes](blog/posts/2021-07-17-simulating-and-watching-autoregressive-processes/index.qmd) | `minipost`, `stats`, `highcharter`, `time-series`, `data-visualization` | `time-series`, `highcharter`, `minipost` |
| [Visualización en el Análisis de Datos](blog/posts/2023-07-09-visualizacion-en-el-analisis-de-datos/index.qmd) | `ggplot2`, `data-visualization`, `spanish` | `data-visualization`, `machine-learning`, `public-transport` |
| [My favorite `ggplot2` packages with examples!](blog/posts/2023-07-10-my-favorite-ggplot2-packages-with-examples/index.qmd) | `minipost`, `ggplot2`, `dont-forget` | `data-visualization`, `minipost`, `dont-forget` |
| [Many models, many years later](blog/posts/2026-07-20-many-models-many-years-later/index.qmd) | `minipost`, `purrr`, `highcharter` | `statistics`, `highcharter`, `minipost` |
| [Pokémon: visualize 'em all! Again](blog/posts/2026-08-14-pokemon-visualize-em-all/index.qmd) | `visualization`, `machine-learning`, `pokemon`, `highcharter` | `machine-learning`, `data-visualization`, `highcharter` |
| [Ferrari bloodlines](blog/posts/2026-08-30-ferrari-bloodlines/index.qmd) | `motor-sport`, `highcharter`, `data-visualization` | `data-visualization`, `highcharter` |
| [Del PIB original al ajuste estacional con X-13](blog/posts/2026-09-01-desestacionalizar-pib-x13/index.qmd) | `R`, `time-series`, `economics`, `spanish` | `time-series`, `economics` |
| [Nürburgring, One Geom at a Time](blog/posts/2026-09-10-nurburgring-one-geom-at-a-time/index.qmd) | `R`, `maps`, `ggplot2`, `OpenStreetMap` | `maps` |
| [Decomposing credit risk into age, cohort and period](blog/posts/2026-09-12-decomposing-credit-vintages/index.qmd) | `R`, `credit-risk` | `credit-risk`, `statistics` |
| [What does the Gini of a credit score actually measure?](blog/posts/2026-09-18-what-gini-really-measures/index.qmd) | `R`, `credit-risk`, `statistics`, `minipost` | `credit-risk`, `statistics`, `minipost` |
| [Bayesian PD Curve Calibration](blog/posts/2026-09-26-bayesian-pd-curve-calibration/index.qmd) | `R`, `credit-risk`, `probability` | `credit-risk`, `statistics` |
| [Nürburgring in 3D with rayshader](blog/posts/2026-09-29-nurburgring-in-3d-with-rayshader/index.qmd) | `R`, `maps`, `rayshader`, `OpenStreetMap` | `maps` |
| [What does the Gini coefficient of income inequality measure?](blog/posts/2026-10-15-gini-income-inequality/index.qmd) | `R`, `economics`, `statistics`, `minipost` | `statistics`, `economics`, `minipost` |
| [El mismo PIB, con X-13 y Prophet](blog/posts/2026-10-29-pib-x13-prophet/index.qmd) | `R`, `time-series`, `economics`, `spanish` | `time-series`, `economics` |
| [highcharter 12.6.0: Back after 226 days](blog/posts/2026-12-04-highcharter-de-vuelta/index.qmd) | `R`, `highcharter`, `data-visualization` | `highcharter`, `data-visualization` |
| [Testing new features of highcharter v 12.6 #01](blog/posts/2026-12-04-testing-highcharter-12-6-01/index.qmd) | `R`, `highcharter`, `data-visualization` | `highcharter`, `data-visualization` |
| [Testing new features of highcharter v 12.6 #02](blog/posts/2026-12-04-testing-highcharter-12-6-02/index.qmd) | `R`, `highcharter`, `time-series`, `data-visualization` | `highcharter`, `data-visualization`, `time-series` |
| [Vibing with metro growth](blog/posts/2026-12-04-vibing-with-metro-growth/index.qmd) | `R`, `highcharter`, `data-visualization`, `minipost` | `data-visualization`, `public-transport`, `highcharter`, `minipost` |
| [Nürburgring with highcharter](blog/posts/2026-12-08-nurburgring-with-highcharter/index.qmd) | `R`, `maps`, `highcharter`, `OpenStreetMap` | `maps`, `highcharter` |
| [A Basic Example of a Hidden Markov Model](blog/posts/2026-12-09-a-basic-example-of-a-hidden-markov-model/index.qmd) | `R`, `time-series`, `Bayesian-statistics`, `spanish` | `time-series`, `statistics` |
| [Quarto post example](blog/posts/2000-01-01-quarto-post-example/index.qmd) | `dont-forget` | `dont-forget` |
| [Decomposing credit vintages into age, cohort and period](blog/posts/2026-09-12-decomposing-credit-vintages/index2.qmd) — borrador | `R`, `credit risk` | `credit-risk`, `statistics` |
| [NanoDPT en R: réplica de un modelo fundacional tabular](blog/posts/2026-12-03-hipotecas-nanodpt/index.qmd) — borrador | `R`, `credit-risk`, `machine-learning`, `spanish` | `machine-learning`, `credit-risk` |
| [What does a loan's history add to a credit risk model?](blog/posts/2026-12-07-monthly-credit-risk-features/index.qmd) — borrador | `R`, `credit risk`, `model validation` | `credit-risk`, `machine-learning` |
| [Un ejemplo básico de un modelo oculto de Markov](blog/posts/2026-12-09-a-basic-example-of-a-hidden-markov-model/index-es.qmd) — traducción | `R`, `time-series`, `Bayesian-statistics`, `spanish` | `time-series`, `statistics` |

Los cambios en las fuentes se limitan al campo `categories`; se conservan el texto, el código, las fechas y los estados editoriales.
