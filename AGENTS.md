# Guía de trabajo de jkunst.com

## PASO 1 OBLIGATORIO: limitar el alcance

- Antes de editar o renderizar, revisar `git status` y `git diff` para identificar los cambios existentes y preservar todo trabajo ajeno a la tarea.
- Para un cambio en un post, modificar y, cuando corresponda, renderizar únicamente ese post.
- Nunca ejecutar un render completo del sitio por un cambio local. Un render completo solo está permitido cuando el cambio afecta deliberadamente infraestructura compartida, como los defaults de los posts, la configuración global de gráficos, `blog/_R/post_setup.R`, `_quarto.yml` o estilos compartidos, y verificar todo el sitio resulta necesario.
- No regenerar otros posts, el listado del blog, librerías compartidas ni el resto de `docs/` como consecuencia de un cambio aislado.
- Al terminar, volver a revisar el diff y restaurar cualquier artefacto generado fuera del post intervenido.

Este repositorio contiene el código fuente del sitio personal y blog de Joshua Kunst, construido con Quarto. Aunque el repositorio se llama `jbkunst.github.io`, el sitio y su dominio canónico son `jkunst.com`; usar siempre `https://jkunst.com` en enlaces públicos, metadatos y referencias al sitio. Al modificarlo, prioriza soluciones nativas de Quarto, poco CSS personalizado y posts que puedan renderizarse de forma independiente.

## Estructura

- `index.qmd`: landing page.
- `blog/index.qmd`: listado del blog.
- `blog/posts/<fecha-slug>/index.qmd`: cada post vive en su propia carpeta.
- `blog/_R/post_setup.R`: helpers y configuración compartida de R.
- `blog/_metadata.yml`: formato general del blog.
- `blog/posts/_metadata.yml`: defaults de todos los posts.
- `assets/`: CSS, JavaScript, fuentes e imágenes compartidas.
- `docs/`: sitio renderizado para GitHub Pages. No editar manualmente.

## Blog y Projects

- Los índices de Blog y Projects comparten la clase `listing-page` y una sola infraestructura de navbar, title banner, tipografía, gradiente y espacio entre hero y contenido en `assets/css/navbar.css`. No duplicar ni sobreescribir esas reglas en `blog.css` o `projects.css`.
- Debajo del hero divergen: Blog mantiene su listing `grid`; Projects mantiene su listing `default` y sus ajustes exclusivos en `assets/css/projects.css`.
- Mantener `projects/projects.yml` en orden manual: primero CensoLab, Visual Data Lab y Visual Data Sketches; después los paquetes. Este orden es editorial y no implica secciones o bloques visuales separados.
- Para previews de Projects, usar assets reales. En paquetes, preferir un hex/logo oficial; si no existe un asset suficientemente bueno, omitir la imagen antes que usar una genérica.

## Front matter de los posts

- Usar `title`, `description`, `author`, `date` y `categories` cuando corresponda.
- En `categories`, escribir las etiquetas compuestas con guiones en lugar de espacios, por ejemplo `credit-risk`, `data-visualization` o `time-series`. Una etiqueta puede representar una expresión; mantener una sola forma para no dividir la misma categoría entre variantes como `credit risk` y `credit-risk`.
- Usar `description` como bajada breve y texto de la tarjeta del listado.
- No usar `subtitle`: evita repetir contenido entre el banner, la tarjeta y el artículo.
- Mantener las descripciones breves, concretas y preferentemente en una sola oración.
- Escribir fechas YAML sin comillas en formato ISO: `date: 2026-08-13`.
- Los títulos pueden ir sin comillas, salvo que contengan caracteres que YAML pueda interpretar de manera especial.
- La fecha es editorial. No usar `Sys.Date()` ni generar fechas durante el render.
- Distinguir el prefijo de la carpeta de la fecha editorial del front matter. Si se pide `0000-00-00` para un borrador, usarlo únicamente en el nombre de la carpeta (`blog/posts/0000-00-00-<slug>/`); `date:` debe conservar una fecha ISO válida, nunca `0000-00-00`. Mantener `draft: true` hasta que se decida publicar.

Ejemplo:

```yaml
---
title: Visualizing data with R
description: A practical exploration of patterns, models and visualization.
author: Joshua Kunst
date: 2026-08-13
categories: [data-visualization]
---
```

- No numerar manualmente los títulos de las secciones de los posts. Usar encabezados limpios por defecto; la numeración es una excepción editorial que debe pedirse explícitamente para un post concreto y no debe copiarse a otros artículos.
- No formular preguntas en títulos, subtítulos ni encabezados de sección. Usar títulos técnicos y descriptivos que identifiquen el objeto, método u operación, por ejemplo `Partición de entrenamiento y prueba`, `Inferencia con NanoDPT` o `Evaluación del AUC`. Evitar títulos narrativos o efectistas como `Dos maneras de partir con 40.000 créditos`. Aplicar esta regla al editar; no retitular otros posts sin que formen parte de la tarea.

## Categorías del blog

La taxonomía acordada contiene 16 categorías. Reutilizar estas formas exactas y elegirlas por el ejercicio, método o tema central del artículo:

| Categoría | Uso |
|---|---|
| `animation` | Animación de datos, procesos o visualizaciones. |
| `chess` | Análisis y aplicaciones sobre ajedrez. |
| `credit-risk` | Riesgo de crédito, incumplimiento, carteras y vintages. |
| `data-visualization` | Diseño, construcción y exploración de visualizaciones. |
| `dont-forget` | Notas de consulta para recordar una técnica o solución concreta. |
| `economics` | Análisis de fenómenos e indicadores económicos. |
| `highcharter` | Presentación, uso y funcionalidades de Highcharter/Highcharts. |
| `machine-learning` | Modelos predictivos, aprendizaje automático e interpretación de modelos. |
| `maps` | Cartografía, datos espaciales y representaciones geográficas. |
| `minipost` | Ejemplos breves y acotados; describe el formato editorial. |
| `networks` | Grafos, relaciones y análisis de redes. |
| `personal` | Contenido personal o sobre el propio sitio. |
| `public-transport` | Transporte público, recorridos, servicios y redes de movilidad. |
| `shiny` | Aplicaciones e interfaces reactivas con Shiny. |
| `statistics` | Métodos estadísticos, inferencia, simulación y análisis de modelos. |
| `time-series` | Procesos temporales, descomposición y pronósticos. |

- Priorizar una clasificación compacta y útil para recorrer el blog. Asignar únicamente categorías que describan una parte sustantiva del post; no etiquetar cada paquete, dato o recurso mencionado.
- Evitar categorías por nombre de paquete. `highcharter` y `shiny` son excepciones editoriales explícitas por su relevancia en el sitio; conservar `shiny` en lugar de reemplazarla por `webapp`.
- Conservar `minipost` y `dont-forget` como categorías editoriales complementarias a las temáticas. No asignarlas automáticamente por usar poco código o mostrar una técnica.
- Reducir redundancias y categorías con pocos posts cuando exista un encaje natural, sin forzar clasificaciones ni eliminar una categoría solo por su frecuencia. No imponer un número mínimo de posts ni una cantidad fija de categorías por artículo.
- No crear una categoría nueva solo para renombrar otra de un único post. En particular, no sustituir `purrr` por `functional-programming`: “Many models” queda en `[statistics, highcharter, minipost]`.
- Usar `data-visualization` en lugar de `visualization`, `statistics` en lugar de `stats` y `credit-risk` en lugar de `credit risk`. Integrar `highcharts` en `highcharter`. No reintroducir etiquetas genéricas como `R` o `package`, ni categorías por idioma como `spanish`; el idioma se declara con `lang`.
- Antes de ampliar la taxonomía, comprobar si alguna categoría existente describe bien el contenido. Una nueva categoría debe aportar una distinción temática útil y con posibilidad de reutilización; las 16 actuales son la base editorial, no una cuota que obligue a encajar cualquier tema.
- Mantener las mismas categorías en las traducciones de un artículo. Al revisar categorías, limitar las ediciones de los posts a su front matter y preservar el contenido, las fechas y el estado `draft`.

## Posts en más de un idioma

- Algunos posts mantienen versiones en dos idiomas por decisión editorial; aplicar esta convención cuando se solicite o el post ya tenga traducciones.
- Conservar `index.qmd` como versión principal y guardar las traducciones en la misma carpeta con un sufijo de idioma, por ejemplo `index-es.qmd`. Quarto debe generar los HTML correspondientes (`index.html`, `index-es.html`); no editarlos a mano.
- Definir `lang` en cada versión. Traducir la prosa, los títulos, las descripciones, los pies de figura y los textos alternativos, conservando los mismos datos, método y resultados.
- Mantener el código en inglés y exactamente igual entre versiones: nombres de objetos y funciones, comentarios, mensajes y cadenas que generan etiquetas de gráficos o tablas. No traducir el código al traducir el artículo. Las opciones editoriales de Quarto, como `fig-cap`, `fig-alt` y `code-summary`, sí pueden cambiar de idioma; los labels y el código ejecutable deben coincidir. Comparar los cuerpos de los chunks al sincronizar versiones. Conservar los nombres de archivos, columnas e identificadores exigidos por las fuentes o APIs; cuando convenga, darles nombres en inglés al leerlos, sin modificar los datos originales.
- Al comienzo del artículo, antes de la introducción, incluir una navegación discreta `Español · English`: idioma actual destacado y sin enlace, con `aria-current="page"`, y el otro idioma como enlace gris oscuro subrayado al pasar el cursor. Usar las clases nativas de Bootstrap `link-body-emphasis link-underline-opacity-0 link-underline-opacity-100-hover` y atributos `lang` y `hreflang` en el enlace. Para dos idiomas, preferir enlaces simples; usar un selector solo si la cantidad de versiones lo justifica. No usar banderas para representar idiomas.
- Enlazar las salidas HTML relativas de la misma carpeta. Mientras ambas versiones sean borradores, usar el atributo nativo de Quarto `data-noresolveinput=""` para que `draft-mode: gone` no elimine el enlace de idioma durante el preview, por ejemplo `[Leer en español](index-es.html){lang=es data-noresolveinput=""}`. Verificar que ambos destinos estén renderizados y que el cambio de idioma funcione en los dos sentidos.
- Compartir los archivos de datos y recursos propios del post. Al verificar una actualización bilingüe, renderizar únicamente sus versiones afectadas, manteniendo el estado editorial `draft` y las restricciones de alcance de esta guía.

## Voz editorial y progresión pedagógica

- En una réplica técnica, priorizar la explicación del método, los datos y la correspondencia con la fuente. No imponer un relato, preguntas retóricas o una historia de descubrimiento. Identificar con precisión el recurso original: si es un Colab, llamarlo Colab o notebook, no convertirlo automáticamente en un tutorial.
- Mostrar las tablas intermedias que definen el análisis. Indicar qué representa una fila y explicar las columnas relevantes. Para inspeccionar un tibble, escribir por defecto el nombre del objeto, por ejemplo `patients`. Su encabezado conserva el total de filas y columnas y la impresión se adapta al espacio disponible. Reservar `select()`, `head()` y `slice_head()` para cuando la salida habitual resulte demasiado extensa o haya una razón editorial concreta para mostrar un subconjunto.
- Presentar al lector los archivos de entrada, su descarga, los paquetes y su lectura. Preferir CSV para tablas y RDS para objetos propios de R, como pesos de un modelo. Documentar el origen y las transformaciones de los archivos derivados. Mantener la conversión de formatos, las cachés y las carpetas internas fuera de la narración del artículo.

- Antes de redactar o reescribir un post, leer algunos artículos existentes del mismo idioma y de temática o formato cercanos. Usarlos como referencia de voz, ritmo y nivel de detalle; no convertir el texto en documentación genérica ni en prosa académica impersonal.
- Mantener una voz directa, curiosa y conversacional. Usar con naturalidad la primera persona, preguntas breves, observaciones y reacciones al resultado (`Let's try`, `Now`, `It works`, `¿Qué podemos mejorar?`) cuando correspondan al idioma y al tono del artículo. No fabricar entusiasmo, bromas o muletillas donde no surjan de forma natural.
- Organizar el aprendizaje como un recorrido de descubrimiento: partir de una motivación, pregunta o desafío concreto; probar primero la versión más sencilla; mirar qué devuelve; y usar esa observación para justificar la siguiente transformación o mejora.
- Presentar los objetos reales antes de abstraerlos o transformarlos cuando esa inspección ayude a entender el proceso. Decir en lenguaje simple qué son —por ejemplo, un data frame `sf`, una matriz numérica o un vector de límites—, mostrar brevemente qué contienen y usar una impresión o gráfico diagnóstico cuando aporte valor. Estas inspecciones son pasos de trabajo, no visualizaciones finales.
- Mantener transiciones narrativas breves entre chunks. Cada bloque debe responder a lo que acaba de observarse y preparar la pregunta siguiente; evitar tablas-resumen o explicaciones exhaustivas cuando ver directamente el objeto cuente mejor la historia.
- Construir análisis y gráficos de menos a más. Conservar intentos intermedios que enseñen una decisión, una convención o un problema real, y distinguirlos con claridad del resultado final.
- Evaluar críticamente cada intuición, analogía, cálculo aproximado y paso pedagógico antes de incluirlo. Conservarlo solo cuando sea conceptualmente válido y se use para comprender o tomar una decisión posterior. Si una idea es débil, no funciona o no se usa, eliminarla en vez de construir una justificación artificial. Cuando un parámetro sea heurístico, visual o elegido con margen, decirlo directamente y validarlo después con los datos cuando sea posible.
- No narrar en el artículo los detalles internos usados para construir o previsualizar el sitio —por ejemplo `freeze`, variables de entorno, invalidación de caché, copias de imágenes o mecánicas del pipeline de Quarto— salvo que sean parte del tema o imprescindibles para que el lector reproduzca el análisis. Mantenerlos en chunks ocultos, comentarios técnicos o esta guía; el texto publicado debe concentrarse en las decisiones analíticas y visuales.
- Corregir errores técnicos, ortográficos y de claridad sin esterilizar la personalidad del texto original. Preservar ejemplos personales, preferencias visuales, dudas honestas y giros informales que formen parte de la voz del autor.

## Código R y paquetes

- Preferir tidyverse para leer, seleccionar, filtrar, transformar, contar y resumir tablas: `readr::read_csv()`, `dplyr::select()`, `filter()`, `mutate()`, `count()`, `summarise()` y joins explícitos. Para frecuencias, usar `count()` en lugar de `table()`. Conservar matrices y operaciones de álgebra lineal donde el método o el motor las requiera; convertir la tabla solo en ese límite.
- Escribir código espaciado y legible: separar etapas con líneas vacías, colocar una transformación por línea en los pipelines y distribuir argumentos largos en varias líneas. Evitar comprimir ajustes, indexaciones, transformaciones y predicciones en una sola expresión. Nombrar los objetos por su función y mostrar las tablas resultantes cuando ayuden a seguir el cálculo.

- Al inicio de cada post, incluir un chunk `setup` que cargue el helper compartido.
- Declarar en `install_missing_packages()` todos los paquetes que el post necesita.
- El helper instala únicamente los paquetes ausentes; no los carga.
- Mantener cada `library()` en el lugar original o lógico del post.
- Preferir llamadas explícitas con `paquete::funcion()` en el helper compartido.
- No instalar paquetes silenciosamente fuera del chunk `setup`.
- No depender de paquetes archivados o funciones obsoletas cuando exista una alternativa mantenida.
- Reemplazar APIs antiguas, por ejemplo `dplyr::tbl_df()` por `tibble::as_tibble()`.
- Si un paquete no está en CRAN, documentar su fuente explícitamente en vez de hacer fallar una instalación genérica.
- Comentar brevemente cada línea o expresión de código no obvia, junto a ella o inmediatamente antes, explicando su propósito o el motivo de la decisión.
- Ubicar los comentarios explicativos sobre la línea o bloque al que se refieren; no usar comentarios al final de una línea de código, porque el ancho editorial es angosto.
- Aclarar especialmente unidades, parámetros, fórmulas, transformaciones, filtros y decisiones visuales que el lector necesite entender para adaptar el ejemplo.
- Evitar comentarios que repitan literalmente la instrucción, operaciones triviales y explicaciones duplicadas de un patrón ya presentado. Mantener los comentarios actualizados y en inglés, también en los posts cuya prosa esté en español. Aplicar esta convención al código nuevo o intervenido, sin reescribir otros posts fuera del alcance de la tarea.
- Preferir estas explicaciones junto al código y una narración breve entre chunks, para que el paso a paso pueda seguirse también de forma interactiva.
- Evitar funciones auxiliares de un solo uso o que solo envuelvan una llamada sencilla, como `file.path()`. Preferir el código directo; extraer una función cuando permita reutilizar una operación sustantiva o simplificar una lógica compleja.

Patrón recomendado:

````markdown
```{r}
#| label: setup
#| include: false

source("blog/_R/post_setup.R")

install_missing_packages(c(
  "dplyr",
  "ggplot2"
))
```

```{r}
#| label: load-packages
#| message: false

library(dplyr)
library(ggplot2)
```
````

Usar `message: false` para ocultar mensajes de carga. `echo: false` oculta el código, no los mensajes.

## Chunks

- Todos los chunks deben tener un `label` único y descriptivo.
- Delimitar los chunks ejecutables de R con tres backticks y `{r}` en la apertura, y tres backticks en el cierre, como en el patrón anterior. No usar `~~~{r}`: en este flujo puede terminar mostrándose como texto sin ejecutar R. Antes de entregar un post nuevo o importado, comprobar los delimitadores, sus cierres y los labels, incluido el `setup` oculto.
- Nombrar por intención, por ejemplo `prepare-model-data`, `fit-linear-model` o `plot-residuals`.
- Evitar nombres genéricos como `chunk-1`, `step-2` o `unnamed-chunk`.
- Mantener las opciones del chunk cerca del código al que afectan.
- El código debe caber en su columna habitual sin wrap automático ni scroll horizontal. Ajustar la fuente del post con saltos deliberados entre argumentos y etapas del pipeline; usar **68 columnas** como objetivo conservador con el layout actual de 700 px e IBM Plex Mono. Recalcular ese límite si cambian el ancho, la tipografía o sus tamaños; no tratarlo como una medida universal.
- Mantener `code-overflow: scroll` en `blog/_metadata.yml` únicamente como respaldo para pantallas estrechas o cadenas indivisibles, no como solución habitual para líneas largas. No usar `wrap`, `white-space: pre-wrap`, `word-break: break-all` ni reglas equivalentes para partir automáticamente nombres de funciones, enlaces de downlit o argumentos en pantalla.
- No ensanchar el texto, reducir la fuente ni cortar identificadores para que una línea quepa. Distribuir llamadas anidadas en varias líneas y partir los comentarios largos. Conservar cadenas, URLs y código incrustado cuando dividirlos pueda alterar su significado; revisar y justificar esas excepciones. Tras un reformateo de R, comparar las expresiones parseadas antes y después, además de comprobar que las versiones traducidas conservan el mismo código.
- Mantener `code-tools` desactivado por defecto y activarlo solo en los posts donde aporte valor.
- Cuando se active, mostrar únicamente `Show All Code` y `Hide All Code`; mantener oculta la acción `Show Source` mediante el estilo compartido.
- Mostrar el código por defecto. Aplicar `code-fold: true` solo a chunks realmente largos, usando 50 líneas reales de código como referencia, o cuando un bloque auxiliar interrumpa claramente la narración.
- No plegar automáticamente un chunk largo cuando explicar ese código sea el propósito central de la sección.
- Al medir la longitud, no contar opciones de Quarto, comentarios ni líneas vacías; excluir también chunks `setup`, `include: false` y `echo: false`.
- Para acceder al documento completo, preferir un enlace discreto al archivo fuente en GitHub.
- No fijar `fig-width` y `fig-height` en cada chunk salvo que la figura realmente necesite otra proporción.
- Dejar que Quarto determine las dimensiones nativas salvo que una figura necesite otra proporción.

## Datos y recursos

- Guardar los datos específicos de un post dentro de la carpeta de ese post, idealmente en `data/`.
- `_quarto.yml` define `execute-dir: project`; por lo tanto, todas las rutas usadas por código R se escriben relativas a la raíz del repositorio.
- Para datos, imágenes o archivos generados por un post dentro de chunks R, usar rutas explícitas como `blog/posts/<carpeta-del-post>/data/...` y `blog/posts/<carpeta-del-post>/images/...`.
- No usar `setwd()`, `here::i_am()` ni `here::here()` para resolver rutas del proyecto. Tampoco construir un `post_dir` solo para envolver una ruta sencilla.
- Las rutas de Markdown y front matter, por ejemplo `image: images/...`, `![](images/...)` o enlaces de descarga, siguen siendo relativas al documento y no deben convertirse a rutas desde la raíz.
- La fecha editorial del front matter puede cambiar sin renombrar la carpeta del post; las rutas R deben usar el nombre real y estable de la carpeta en el repositorio.
- No usar rutas absolutas del computador local ni rutas heredadas del repositorio antiguo.
- Evitar scraping remoto durante el render cuando el contenido es pequeño y estable. Guardar una copia local o definir los datos explícitamente.
- Mantener junto al post las imágenes y archivos que solo ese artículo utiliza.

Ejemplo:

```r
readr::read_csv("blog/posts/2016-03-01-bythmusters-mobile-phone-evolution/data/phones-2016.csv")
```

## Referencias y atribución

- El blog no es un paper: no añadir una bibliografía por defecto ni convertir cada enlace a documentación en una referencia formal. Elegir el nivel de atribución según el contenido y el tono del post.
- En anuncios, presentaciones de paquetes y ejemplos breves, preferir enlaces naturales dentro del texto cuando sean útiles. El anuncio de Highcharter y la serie de ejemplos `#01`, `#02`, `#03`, etc. no llevan sección final de referencias, salvo que se pida explícitamente.
- Conservar la atribución de datos, métodos o recursos ajenos que realmente lo necesiten; normalmente basta con nombrar y enlazar la fuente donde se utiliza. Explicar allí también su recuperación o preparación cuando aporte valor.
- Usar una sección `## References` o `## Referencias` solo cuando reúna fuentes sustantivas que el lector necesite consultar, el artículo tenga ese enfoque o se solicite. El tema `paper` puede justificarla, pero no la exige por sí solo.
- Si hay una lista final, mantenerla breve y pertinente, con una fuente enlazada por viñeta; autor o institución y año solo cuando ayuden a identificarla. Evitar duplicar los enlaces del cuerpo.
- Al editar un post, actualizar las atribuciones afectadas por el cambio sin imponer una revisión bibliográfica ni añadir referencias ajenas al alcance. Preferir fuentes primarias, enlaces directos y HTTPS.

## Figuras y layout

- El ancho del texto es deliberadamente angosto; las figuras pueden usar el espacio de página cuando lo necesitan.
- `blog/posts/2000-01-01-quarto-post-example/index.qmd` (Quarto post example) es la referencia visual canónica y expresa los lineamientos gráficos de los posts: tipografía del texto y del código, pesos de títulos, interlineado, anchos, figuras, widgets y separación vertical. Probar allí primero los cambios gráficos compartidos y usarlos como referencia al crear o actualizar otros posts. Los valores se mantienen en los estilos y helpers compartidos, no se copian como overrides en cada artículo. Respetar las excepciones editoriales explícitas, como el tema `paper`.
- Las figuras usan SVG y alineación centrada mediante `format.html.fig-format: svg` y `format.html.fig-align: center` en `blog/posts/_metadata.yml`. Para las salidas de R, declarar también `knitr.opts_chunk.fig.align: center` en ese mismo archivo: el default de formato no se transmite a todos los hooks de knitr, especialmente en figuras sin caption. Poner únicamente `fig-align` dentro de `execute` no resuelve este caso. No repetir estos defaults en cada post salvo una excepción local justificada.
- En gráficos y diagramas SVG, usar siempre que sea posible la tipografía del sitio, IBM Plex Sans, para conservar su aspecto moderno y la continuidad con el artículo. En R, heredar la fuente del helper compartido; en SVG externos, declarar la familia y asegurar su disponibilidad mediante incrustación o conversión del texto a trazados cuando haga falta, ya que una imagen SVG no hereda necesariamente las fuentes del CSS de la página. Usar una alternativa sans-serif si la fuente no está disponible y respetar las excepciones editoriales explícitas, como Cardo en el tema `paper`.
- Usar `blog/_R/post_setup.R` como fuente de verdad para los defaults de knitr, el registro de fuentes, el tema de ggplot2, los colores editoriales, los defaults de geoms y el tema de Highcharter. El fondo compartido de ggplot2 y Highcharter debe coincidir con el fondo de los bloques de código del tema del blog para que código y visualizaciones se perciban como parte del mismo sistema. Cada post debe cargar el helper una sola vez desde su chunk `setup`.
- Consultar y modificar los valores compartidos en `blog/_R/post_setup.R`; no duplicar en los posts ni en esta guía tamaños, fondos, grillas o colores que puedan quedar desactualizados.
- Los gráficos Highcharter del artículo heredan el tema `smpl`, la tipografía y el peso 300 de los títulos desde el helper compartido. No quitar ni redefinir sus grillas para simplificarlos: la simplificación visual solicitada para las imágenes de preview se limita a esas miniaturas, salvo una indicación explícita sobre el gráfico del artículo.
- Mantener encapsulados dentro de `blog/_R/post_setup.R` los colores y fuentes internos; el helper no debe dejar variables auxiliares `plot_*` en el entorno del documento. Cuando un geom especializado necesite la fuente o el fondo compartidos, obtenerlos desde `ggplot2::theme_get()` en vez de duplicar sus valores. `set_plot_accent_color()` es infraestructura interna del sitio: llamarlo dentro del chunk `setup` con `include: false` y no mostrar esa llamada como parte del código pedagógico. Si el color forma parte del ejemplo, declarar además el valor editable en un chunk visible del post. Los overrides temáticos deben permanecer locales al post.
- Para series temporales o perfiles ordenados, usar `geom_line()` sin `geom_point()` por defecto. Combinar líneas y puntos solo cuando los puntos individuales tengan un propósito analítico claro, por ejemplo destacar observaciones discretas, mediciones escasas o valores seleccionados.
- Mostrar una figura por fila como regla general. Usar `layout-ncol` solo cuando la comparación simultánea entre paneles sea parte del argumento del post y las etiquetas sigan siendo legibles.
- Para una figura más ancha que el texto, preferir la opción nativa `column: page` o `column: screen-inset` antes que CSS específico.
- Añadir `#| classes: my-4` a los chunks que muestran figuras o widgets para separarlos del código anterior, de otras visualizaciones y del texto siguiente. Aplicarlo al bloque de presentación, no a los chunks de preparación ni a las impresiones de datos. Usar esta utilidad nativa de Bootstrap sin añadir CSS específico ni márgenes globales a todos los elementos. Quarto post example muestra el espaciado de referencia; aplicar esta convención a los posts nuevos o intervenidos, sin regenerar otros artículos fuera del alcance de la tarea.
- Colocar los controles de una visualización, como los botones de pausa o reproducción, debajo del gráfico que controlan. Verificar que sigan funcionando al cambiar su posición y conservarlos próximos al widget.
- Mantener el código de preparación al ancho del texto. Cuando se necesite una salida más ancha, separar su presentación en otro chunk y aplicar `column: page` o `column: screen-inset` solo a ese resultado.
- Para separar una figura del código que la construye, asignar el gráfico a un objeto en el chunk visible y mostrarlo en otro chunk con `echo: false`, el ancho elegido y `classes: my-4`. Así el margen corresponde a la figura y no al bloque completo de código. Mantener visibles las instrucciones de construcción; no ocultarlas al separar la presentación.
- `column: page` amplía la columna de la figura; no sustituye la alineación centrada. Verificar ambas cosas por separado, especialmente en figuras sin caption. El gráfico debe estar centrado en la columna asignada y separado del contenido anterior, sin flotar junto a él ni desplazar el código hacia un costado.
- Con TOC o margen lateral, `column: page` puede quedar centrado en una región asimétrica respecto al texto. Conservar ese comportamiento nativo para las figuras anchas; no cambiar la grilla ni sustituir la columna solo para hacer coincidir sus centros. Usar `column: body-outset` si se pide una ampliación moderada y simétrica respecto al cuerpo. No dar por verificado el layout solo por encontrar `quarto-figure-center`: revisar también la región que ocupa la figura.
- Mantener `column: body` como default para gráficos sencillos. Usar `column: page` explícitamente en visualizaciones complejas, árboles, redes, mapas, composiciones o gráficos con muchas etiquetas.
- No agregar dimensiones grandes solo para ensanchar una figura: eso también cambia su escala tipográfica y puede producir scroll horizontal.
- No fijar `fig-width`, `fig-height` ni `out-width` por post salvo que exista una necesidad concreta que el default no resuelva.
- Las figuras deben ser responsivas y no provocar overflow en pantallas de 1080p o menores.
- No repetir la escala tipográfica en cada gráfico. Usar ajustes locales solo cuando la visualización lo necesite, por ejemplo texto de tamaño 3 o 6 en matrices muy densas.
- Evitar `theme_minimal(base_size = ...)` dentro de los posts porque reemplaza el tema compartido, salvo que sea una decisión intencional y documentada para esa figura.
- Mantener ajustes de paquetes especializados, como `ggforce::geom_mark_*()` y `ggparty`, dentro del post que los utiliza. No convertirlos en defaults globales sin un segundo caso de uso realmente común.
- Usar estos valores como punto de partida para `ggforce::geom_mark_*()`: `label.fontsize = 8` y `description.fontsize = 7`. Aplicar `family = ggplot2::theme_get()$text$family` o sus argumentos equivalentes cuando el geom no herede la fuente.
- Usar estos valores como punto de partida para árboles de `ggparty`: etiquetas de aristas en `size = 2.5`, etiquetas de nodos en `size = 3` y ejes de gráficos internos con `element_text(size = rel(0.65))`. Preferir etiquetas terminales breves y en dos líneas.
- En composiciones pequeñas o mosaicos, crear una copia simplificada del gráfico en vez de degradar el original. Quitar etiquetas densas, leyendas o capas solo en esa copia; por ejemplo, usar un dendrograma sin `GeomText` dentro del resumen y conservar los nombres en su figura individual.
- Permitir overrides locales únicamente cuando la estructura del gráfico lo exija, por ejemplo `theme_void()` o texto reducido en una matriz muy densa. Documentar la razón junto al código.
- Al migrar o agregar un post, renderizarlo y compararlo con “Quarto post example” antes de considerarlo terminado.

## Imágenes de preview

- Proponer el preview como una representación visual de la idea del post, pensada para una tarjeta pequeña. No tiene que reproducir necesariamente los datos reales: una ilustración conceptual, una composición esquemática o un recorte pueden comunicar mejor el tema. Elegir entre esas opciones caso a caso con el criterio editorial del post, sin aplicar una fórmula fija a todos los artículos.
- Priorizar previews **sin detalle**, legibles a tamaño pequeño: pocas formas, proporciones claras y buen contraste; por defecto, sin textos, ejes, grillas ni leyendas. Evitar una captura reducida del gráfico completo cuando sus marcas o relaciones ya no se distingan. Si se usan datos ilustrativos, dejarlo explícito en el chunk oculto y en el texto alternativo; conservar los datos reales en la figura analítica del artículo.
- Cuando el preview represente un gráfico del artículo, generarlo desde el mismo `.qmd` en un chunk con nombre descriptivo e `include: false`, reutilizando los datos o el objeto gráfico ya preparados. Guardarlo junto al post y hacer coincidir su ruta con `image:` del front matter.
- Si se elige una miniatura basada en el gráfico analítico, crear una copia simplificada que conserve sus datos y su forma, reduciendo etiquetas densas y omitiendo títulos, ejes o leyendas que no se lean a ese tamaño. Se puede usar un recorte representativo, por ejemplo el tramo final, documentándolo en el chunk oculto. Mantener completa la figura analítica del artículo.
- Si conservar el detalle aporta valor, como en un conjunto de curvas simuladas, usar transparencias suaves en los trazos o marcas (`alpha`) para evitar una imagen recargada. La transparencia de las marcas no implica quitar el fondo editorial del preview.
- Dar continuidad visual entre la tarjeta y el artículo usando el color editorial de `--blog-background` como fondo del preview. Reutilizar en R el color local del post; la llamada a `set_plot_accent_color()` permanece en el `setup` oculto según la convención anterior.
- Aplicar ese fondo tanto al panel como al lienzo y a la exportación: en ggplot2, `panel.background`, `plot.background` y `ggsave(bg = ...)`; en widgets, el fondo del gráfico y el de la página capturada.
- Sobre fondos oscuros, usar grises claros para referencias y un acento contrastante para la serie principal cuando corresponda. Ajustar también textos, grillas y bordes; conservar los significados de paletas como positivo/negativo o categorías, aclarando sus tonos si hace falta.
- Mantener estos ajustes locales al preview. No cambiar el tema compartido ni forzar este tratamiento sobre fotografías, ilustraciones o capturas cuya estética sea parte del contenido.
- Generar los previews estáticos durante el render habitual. Si una captura de widget ya es optativa porque requiere Chrome u otro recurso externo, conservar y documentar esa ejecución manual; no añadir dependencias solo para uniformar miniaturas.
- Para publicar una modificación hay que regenerar la imagen y la salida del post con el flujo de Quarto, respetando la política de renderizado de esta guía. Si solo se modificó el código, indicar que la imagen sigue pendiente de regeneración.

## Diseño del sitio

- Mantener IBM Plex Sans como tipografía principal.
- Preservar la identidad azul moderna del landing, navbar y banners.
- En posts de presentación o de funcionalidades de Highcharter/Highcharts, usar el morado `#6467CC` del anuncio de Highcharter como color editorial, también en el fondo del preview y el acento de los gráficos. Conservar paletas semánticas cuando los datos las requieran.
- Para las miniaturas esquemáticas de esta serie, usar SVG y variar la inclinación entre posts; rotar la composición completa, conservando el fondo fijo y un margen que evite recortes.
- El landing puede ser dinámico; el blog debe sentirse más calmado, legible y editorial.
- Favorecer el navbar nativo de Quarto con el CSS compartido.
- Tratar el color de navbar, banner de título y footer como una decisión editorial de cada post. Para cambiarlo, añadir inmediatamente después del front matter una sola línea que defina `--blog-background`; los tres elementos heredarán ese color.
- Cuando el fondo particular de un post sea claro, definir en la misma línea `--blog-foreground` y `--blog-hover` con colores oscuros que mantengan buen contraste. Los fondos oscuros deben heredar el primer plano claro compartido.
- Al elegir colores temáticos, usar la paleta de Google Material como referencia para obtener tonos sólidos y vivos. Preferir intensidades 700–900 con texto claro e intensidades 400–600 con texto oscuro, verificando siempre el contraste real.
- Mantener una relación bidireccional entre el color editorial del post y sus visualizaciones. Cuando un color represente al post, usar el mismo valor tanto en `--blog-background` como en `set_plot_accent_color()`. La llamada al helper debe permanecer dentro del `setup` oculto; si el lector necesita editar ese color, declarar el valor visible por separado en el bloque de parámetros correspondiente. El helper aplicará ese acento a los geoms comunes de trazo y relleno de ggplot2 y lo pondrá primero en la paleta predeterminada de Highcharter, de modo que no sea necesario repetir `colour`, `fill` o `hc_colors()` en gráficos simples. Los valores definidos mediante `aes()`, argumentos explícitos o paletas semánticas conservarán prioridad. Si una visualización ya tiene un color dominante relevante, considerarlo para `--blog-background`. Conservar paletas distintas cuando codifiquen categorías o significados propios de los datos.
- Usar los posts de X13, Ferrari y “Visualización en el Análisis de Datos” como ejemplos del patrón `--blog-background` + `set_plot_accent_color()`. No aplicarlo mecánicamente cuando el color del encabezado funciona solo como fondo, cuando la visualización tiene una estética deliberadamente distinta o cuando una paleta codifica categorías.
- No crear CSS ni JavaScript compartido adicional solo para registrar colores por post; mantener este override pequeño y localizado junto al contenido.
- No añadir un TOC por defecto. Solo habilitarlo en un post si aporta valor y no perjudica el layout.
- Evitar CSS por post. Primero intentar resolver el problema mediante YAML y layouts nativos de Quarto.

### Tema paper

- Usar **tema paper** (o **theme paper**), con nombre interno `paper`, para la variante editorial de aspecto de artículo académico. Aplicarla cuando se solicite; es una excepción local a la tipografía y los colores generales del sitio.
- Identificar explícitamente cada versión que use este tema con `editorial-theme: paper` en su front matter. Esta marca propia del sitio permite localizar los artículos y mantenerlos sincronizados; por sí sola no aplica estilos ni cambia la ejecución. Usarla como criterio de identificación, en lugar de inferir el tema por el chunk `setup`, el nombre del archivo de estilos o una clase CSS.
- Referencia: `blog/posts/2026-12-09-a-basic-example-of-a-hidden-markov-model/index-es.qmd` y su `book.html`. El nombre `paper` es una convención editorial; por ahora no es un tema instalable ni un valor de `theme:` de Quarto.
- Mantener fondo blanco en el artículo, navbar, hero, footer y gráficos; texto oscuro y bordes finos y discretos bajo el hero y sobre el footer. Usar Cardo para el texto editorial y las figuras, conservando la fuente monoespaciada del código.
- Registrar la fuente local y configurar `showtext`, el tema mínimo de ggplot2 y los defaults de los geoms dentro del chunk `setup` con `include: false`. Conservar la licencia junto a la fuente; no añadir una referencia bibliográfica de Cardo solo por usarla.
- Numerar las figuras con labels `fig-*` y `fig-cap` nativos de Quarto. Mantener el código al ancho del texto y ampliar solo las salidas que lo necesiten con las opciones de columna de Quarto. Elegir la proporción de cada figura según su contenido.
- El TOC y la redacción siguen siendo decisiones de cada artículo. La apariencia paper no exige una voz académica ni referencias adicionales: conservar únicamente las fuentes que respaldan el contenido.
- Mantener sincronizados todos los posts que usan el tema `paper`: cuando se cambie una característica del tema en uno, aplicar el mismo cambio a los demás. Los cambios de contenido, análisis o ajustes específicos de una figura siguen siendo locales. Cuando haya varios posts con este tema, centralizar sus estilos y configuración comunes para que exista una sola fuente de verdad, evitando copias que puedan divergir. Revisar el alcance antes de editar y renderizar únicamente los posts afectados según las reglas de esta guía.

## Renderizado y verificación

- Al modificar anchos, alineación o comportamiento del código, probar primero `Quarto post example` y después los posts afectados. Conservar las excepciones editoriales, las fechas y el estado de los borradores.
- Comprobar el HTML generado, no solo el YAML: las figuras centradas deben llevar la estructura nativa `quarto-figure-center`; el bloque de presentación debe conservar `my-4` cuando se requiera separación; el código debe usar overflow horizontal sin reglas que lo partan automáticamente. Revisar también los enlaces de downlit, por ejemplo `hc_navigator(`, y la copia de código.
- Revisar en navegador a anchos de 1920, 1366, 1080 y aproximadamente 390 px: centrado dentro de la columna correspondiente, espacio antes y después de figuras, widgets responsivos y ausencia de scroll horizontal de toda la página. En escritorio, comprobar que el código habitual cabe sin wrap ni scroll; en móvil, permitir desplazamiento interno solo cuando haga falta. No confundir la presencia de overflow habilitado con una barra de scroll realmente necesaria. Si el navegador no está disponible, indicar que la comprobación fue estructural y que la inspección visual queda pendiente.
- Medir el ancho útil del bloque de código, descontando su padding, y contrastarlo con la fuente monoespaciada realmente cargada. En escritorio, verificar `scrollWidth <= clientWidth` en los bloques habituales y en la página; para las figuras, comparar el centro de su caja con el de la columna asignada y revisar la distancia al bloque anterior. Una imagen aislada del gráfico no permite verificar su alineación dentro del artículo.
- Si se reutilizan resultados congelados después de cambiar el layout, verificar que el HTML incorpore los defaults nuevos. No asumir que una salida antigua está actualizada por haber terminado el render; recalcular únicamente los posts que lo necesiten.
- Durante la migración, renderizar un post a la vez para encontrar errores con claridad.
- Para compilar un único archivo sin iniciar el servidor de preview:

```powershell
quarto render blog/posts/<fecha-slug>/index.qmd
```

- Para revisar un solo post en el navegador sin mantener un watcher sobre los archivos del proyecto:

```powershell
quarto preview blog/posts/<fecha-slug>/index.qmd --no-watch-inputs --port 8000
```

- El comando anterior funciona directamente cuando `draft` es `false` o no está definido. Si el front matter conserva `draft: true`, añadir `-M draft:false` solo para esa sesión de preview; no cambiar el estado editorial del post únicamente para poder revisarlo.
- Al dar al usuario un comando de render o preview, comprobar primero el nombre actual de la carpeta y el valor de `draft`. Para revisar un borrador, incluir `-M draft:false` también en `quarto render`. Con `draft-mode: gone`, omitir ese override puede generar un HTML vacío aunque el servidor responda a la URL; revisar primero esta combinación si la página aparece en blanco.
- `quarto preview` puede observar el proyecto y disparar renders adicionales; usar `quarto render` para una prueba aislada.
- `freeze: auto` reutiliza resultados si el código fuente del documento no cambió. Los cambios de estilos o navbar no deberían exigir recalcular los chunks.
- Si es necesario recalcular un post, borrar únicamente su salida correspondiente dentro de `_freeze` o usar un render sin freeze; no borrar todo el proyecto.
- No renderizar automáticamente posts extensos después de una edición menor. Dejar que el usuario los pruebe uno por uno, salvo que solicite verificación completa.

## Reproducción de posts históricos

Aplicar esta convención a los artículos cuyo ejemplo depende de paquetes de su época. Conservar la fecha, el texto y la lógica del original. El lector debe poder ejecutar los chunks del `index.qmd` y obtener las tablas y gráficos que aparecen en la página.

1. **Archivos mínimos.** Guardar `index.qmd` y un `renv.lock` junto al post. Agregar `data/` sólo cuando haga falta conservar una entrada del análisis. Mantener la biblioteca instalada y la caché de paquetes fuera del repositorio.
2. **Primer render.** Crear una biblioteca R aislada y dar prioridad a las versiones acreditadas por el artículo, su código o su `sessionInfo()`. Para las dependencias sin versión conocida, usar como punto de partida las releases disponibles hasta la fecha original, incluidas las dependencias transitivas. Si existe un snapshot de CRAN para esa fecha, usarlo; si falta, consultar CRAN Archive. Registrar como reconstruidas las versiones inferidas. Por ejemplo, el anuncio del 14 de enero de 2016 fija `highcharter` en `0.1.0`.
3. **Ejecución.** Desde la raíz del sitio, renderizar únicamente el QMD en una sesión nueva de R que cargue primero la biblioteca histórica. La carpeta del post por sí sola no activa el lock. Comprobar dentro de la sesión la versión del paquete principal. Usar una versión de R compatible y registrar la que realmente ejecute el artículo. Quarto y knitr pueden ser posteriores si el resultado se reproduce. Para estos posts, omitir del setup compartido la instalación automática, los temas y las llamadas a APIs modernas que interfieran con el ejemplo original.
4. **Datos recuperados.** Probar la fuente original. Si desapareció o cambió, buscar la muestra en el código, archivos adjuntos, tablas o datos serializados del widget antiguo. Guardar las columnas necesarias en CSV (JSON si importa la estructura anidada). El chunk de lectura debe abrir ese archivo y el artículo debe indicar de dónde salió. Si sólo sobreviven agregados, identificar qué resultado se puede reconstruir con ellos y dejar documentada cualquier parte pendiente.
5. **Verificación y siguientes renders.** Comparar los valores, series y gráficos generados con el artículo archivado. Los widgets e imágenes originales sirven como referencia de verificación; las salidas publicadas deben generarse desde el código, sin incrustar una copia del resultado anterior. Tras un render satisfactorio, guardar las versiones probadas con `renv::snapshot()`, indicando explícitamente la biblioteca aislada y el lock del post. En renders posteriores, restaurar ese mismo lock con `renv::restore()` y ejecutar el QMD. Al incorporar el post, comprobar una restauración en una biblioteca limpia.

## Al corregir migraciones

- Ante un error, corregir también el mismo patrón en los demás posts si existe.
- Después de la corrección, indicar el archivo afectado con un enlace a la línea 1 para que pueda abrirse y renderizarse.
- Preservar el contenido y el estilo editorial original; hacer solo cambios técnicos necesarios para compatibilidad.
- No editar `docs/` ni `_freeze/` a mano como sustituto de corregir la fuente `.qmd`.
