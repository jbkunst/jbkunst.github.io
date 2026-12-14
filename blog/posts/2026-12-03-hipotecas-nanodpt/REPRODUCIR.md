# Réplica de NanoDPT en R

El artículo lee `data/hipotecas.csv` y `data/nanodpt.rds` y ejecuta toda la
comparación en R. No requiere Python para leer esos archivos ni para ajustar
o predecir los modelos. No reentrena los pesos de NanoDPT.

Esta nota documenta la construcción de los archivos distribuidos. Esa conversión
usa Python para conservar los índices de scikit-learn y los contextos de NumPy del
[Colab original](https://colab.research.google.com/drive/1vZWpjIq37Otg5WtvjGYHREZjPnEyygyV).
Usar la misma semilla con `sample()` en R no produce los mismos clientes.

## Reconstrucción de los archivos distribuidos

Guardar en `_local/` los archivos enlazados en el artículo:

- `Time_Series_Lab_sampled.csv`.
- `TIme_Series_Lab_Origin_sampled.csv` (respetar sus mayúsculas).
- `nanodpt.pt`.

`preparar.py` verifica sus MD5 antes de usarlos. Las dependencias de esa
conversión están en `requirements-preparacion.txt`. PyTorch puede instalarse
desde su índice de CPU; no se necesita GPU.

Ejecutar `preparar.py` desde `_local/` con ese entorno Python. Desde la raíz
del repositorio, convertir los resultados a RDS intermedios y exportar el CSV:

```powershell
Rscript blog/posts/2026-12-03-hipotecas-nanodpt/convertir.R blog/posts/2026-12-03-hipotecas-nanodpt/_local/intermedio blog/posts/2026-12-03-hipotecas-nanodpt/_local
Rscript blog/posts/2026-12-03-hipotecas-nanodpt/exportar_datos.R
```

`exportar_datos.R` crea `data/hipotecas.csv` con 50.000 filas, 56 predictores y
ocho columnas de identificación, respuesta y selección. Guarda los órdenes de
entrenamiento, prueba y contexto: no basta con identificar los conjuntos si se
quiere conservar también el orden de las filas. El CSV contiene las variables
ya transformadas por el Colab, incluidas las seis numéricas de originación
estandarizadas. El script verifica la lectura numérica del CSV contra la matriz
intermedia y copia los pesos a `data/nanodpt.rds`.

## Ejecutar y comparar

Con los dos archivos de `data/` incluidos en el post, toda la comparación corre en R:

```powershell
Rscript blog/posts/2026-12-03-hipotecas-nanodpt/verificar.R
```

Este script ejecuta los chunks del QMD y guarda `_local/verificacion.csv` y
`_local/sessionInfo.txt`. El CSV conserva los AUC sin redondear y sus diferencias
con los valores publicados. La tabla del Colab tiene tres decimales: no permite
comprobar igualdad exacta de predicciones. Los cambios de versión de los motores
también pueden alterar los resultados.

Los archivos distribuibles están en `data/`. Los insumos de conversión, las
predicciones y las cachés permanecen en `_local/`, ignorado por Git.

## Configuraciones y evaluación unificadas

La ampliación usa `make_context()` con muestreo sin reemplazo y semilla 1.
Para cada semilla, se sortea una vez el orden de todos los créditos disponibles
y se toma el prefijo del tamaño solicitado. Los modelos reciben exactamente
las mismas filas en los tamaños compartidos.

- NanoDPT: 1.024, 2.048 y 4.096 ejemplos; no se ejecuta con 8.192.
- XGBoost y logística: los mismos tamaños, más 8.192, 16.384, 32.768 y 40.000.
- Predictores: 16 variables de originación o las 56 variables.
- Selección: aleatoria o con 25 % de target positivo. Esta última llega a
  2.048 en la grilla: hay 954 positivos y no se usa reemplazo.
- Evaluación: los mismos 10.000 créditos de prueba, con AUC total y al día.

La logística recalcula medias, desviaciones poblacionales y pesos de clase
con cada muestra. Se conservan los hiperparámetros de los modelos de referencia.
No se realiza una búsqueda de hiperparámetros sobre la muestra de prueba.

La tabla `data_configs` define únicamente datos: 18 selecciones nuevas y
seis selecciones del Colab, con N, variables, tasa, semilla y origen. No contiene
una columna de modelo. `make_context()` selecciona filas y predictores y
devuelve solo `loan_id`, `target` y las variables elegidas.

Las funciones `predict_with_nanodpt()`, `fit_logistic()` y `fit_xgboost()`
se registran por separado en `models`; las dos últimas incluyen también la
predicción. `evaluation_plan` vincula cada conjunto de datos con los modelos
que lo reciben y limita NanoDPT a 4.096 filas. Conserva las 46 evaluaciones nuevas
y las siete evaluaciones originales de modelos del Colab.

El `pmap_dfr()` exterior genera cada contexto una sola vez. El interior lo
reutiliza en los modelos del plan, calcula AUC y registra tiempos. La regla
histórica se agrega después sin ajuste. El render guarda los 54 resultados
agregados en `data/auc-configuraciones.csv`.

La columna `experiment` distingue `Colab replication` de `Sample size comparison`.
Los gráficos usan las 46 evaluaciones nuevas. La tabla interactiva muestra solo
las ocho evaluaciones del Colab, con AUC publicado, AUC en R y sus diferencias
para toda la muestra de prueba y para los créditos al día en marzo. El CSV
completo conserva las 54 evaluaciones y sus tiempos y se enlaza desde el artículo.
Las inspecciones de tablas dejan que tibble imprima sus primeras filas y el
tamaño completo del objeto, sin recortarlo para la presentación.

La figura de contextos usa N = 1.024 como referencia. `facet_grid()` con
`scales = "free_x"` y `space = "free_x"` asigna anchos proporcionales a las
16 y 56 columnas. AUC y tiempo se muestran en figuras separadas, con paneles
por variables y selección; los tiempos del gráfico se expresan en minutos
y los del CSV se conservan en segundos.

Los gráficos de AUC y tiempo usan viridis y `facet_grid()` con `scales = "free_x"`
y `space = "free_x"`: el panel al 25 % ocupa un ancho proporcional a su rango
en el eje logarítmico. No se repiten créditos para extender esa curva.

El SVG de inferencia incorpora IBM Plex Sans 300 para el texto y 400 para
los títulos, junto con su licencia en los metadatos del propio archivo.
Así no depende de heredar la fuente del HTML al cargarse como imagen.
El esquema de arquitectura usa la familia liviana registrada por el helper,
obtenida desde `theme_get()$plot.title$family`.

Los tiempos se miden con `proc.time()[["elapsed"]]`, separando ajuste y
predicción. Excluyen lectura de archivos, selección de muestras, preparación
externa de variables y cálculo del AUC. El tiempo de NanoDPT incluye el
preprocesamiento interno y la atención sobre contexto y consultas, pero no
su preentrenamiento. Las configuraciones se ejecutan secuencialmente: no se
utiliza `future` para evitar competencia entre ajustes simultáneos. Es una
medición por configuración, con el motor matricial R y XGBoost configurado
con dos hilos; no es un benchmark general entre modelos.

Durante la verificación se repitieron dos mediciones de NanoDPT con 2.048
ejemplos: originación con selección aleatoria y todas las variables con tasa
del 25 %. El tiempo transcurrido había sido mucho mayor que el tiempo de CPU
acumulado durante ese tramo. Las repeticiones conservaron los AUC y registraron
tiempos transcurridos próximos al tiempo de CPU; se conservaron esas mediciones
en el CSV. El detalle del diagnóstico queda en `_local/diagnostico-tiempos.csv`.

La curva es descriptiva sobre la muestra de prueba utilizada en la réplica.
No sirve como validación independiente para seleccionar un tamaño óptimo.

## Preview del borrador

El estado editorial sigue siendo `draft: true`. Para revisar solo este post:

```powershell
quarto preview blog/posts/2026-12-03-hipotecas-nanodpt/index.qmd -M draft:false --no-watch-inputs --port 8000
```

## Verificación del 12 de diciembre de 2026

Ejecutado con R 4.6.2, XGBoost 3.2.1.1 y glmnet 5.2 sobre 40.000 créditos de
entrenamiento y los mismos 10.000 de test del Colab.

| Modelo | Colab | R | Colab, al día | R, al día |
|---|---:|---:|---:|---:|
| Meses con mora | 0,866 | 0,865967 | 0,753 | 0,753275 |
| XGBoost, estáticas | 0,776 | 0,777928 | 0,736 | 0,738004 |
| XGBoost, completo | 0,892 | 0,892681 | 0,798 | 0,799103 |
| Logística | 0,894 | 0,893775 | 0,801 | 0,800964 |
| NanoDPT, estáticas, aleatorio | 0,740 | 0,740126 | 0,705 | 0,705291 |
| NanoDPT, estáticas, enriquecido | 0,799 | 0,798680 | 0,749 | 0,749464 |
| NanoDPT, completo, aleatorio | 0,850 | 0,849766 | 0,721 | 0,720908 |
| NanoDPT, completo, enriquecido | 0,894 | 0,893602 | 0,802 | 0,801627 |

Seis configuraciones coinciden al redondear a tres decimales. Las dos de XGBoost
no coinciden exactamente; la diferencia máxima frente a la tabla publicada es
0,002004. No se modificaron parámetros para forzar esos valores.

Después de reescribir el análisis con tidyverse y leer los predictores desde
CSV, se ejecutaron nuevamente las ocho configuraciones. Las diferencias de AUC
frente a la ejecución anterior fueron menores que 5e-16 en ambos grupos.

La inferencia se comparó además con la definición original de NanoDPT y sus
pesos sobre un caso de 16 filas de contexto y 9 consultas, con una columna
completamente ausente, otra constante y un valor ausente en las consultas.
En doble precisión, el error absoluto máximo R–PyTorch fue 2,1e-12. Cambiar
el tamaño del lote o el orden de las consultas conservó las predicciones.
La diferencia frente a PyTorch en precisión simple fue 0,000932 en ese caso:
la coincidencia de AUC redondeados no implica igualdad bit a bit de los scores.

