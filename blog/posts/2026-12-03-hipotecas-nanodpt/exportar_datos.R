# Conversión de mantenimiento: ejecutar después de preparar.py y convertir.R.
# El artículo lee los dos archivos de data/ y no ejecuta esta conversión.
library(dplyr)
library(readr)
library(tibble)

datos <- readRDS(
  "blog/posts/2026-12-03-hipotecas-nanodpt/_local/hipotecas.rds"
)

particion <- bind_rows(
  tibble(
    fila = datos$train,
    muestra = "entrenamiento",
    orden_muestra = seq_along(datos$train)
  ),
  tibble(
    fila = datos$test,
    muestra = "prueba",
    orden_muestra = seq_along(datos$test)
  )
)

hipotecas <- as_tibble(datos$clientes) |>
  rename(credito_id = id) |>
  mutate(fila = row_number(), credito_id = as.character(credito_id)) |>
  left_join(particion, by = "fila", relationship = "one-to-one") |>
  left_join(
    tibble(
      fila = datos$aleatorio,
      orden_aleatorio = seq_along(datos$aleatorio)
    ),
    by = "fila", relationship = "one-to-one"
  ) |>
  left_join(
    tibble(
      fila = datos$enriquecido,
      orden_enriquecido = seq_along(datos$enriquecido)
    ),
    by = "fila", relationship = "one-to-one"
  ) |>
  select(-fila) |>
  bind_cols(as_tibble(datos$x))

dir.create(
  "blog/posts/2026-12-03-hipotecas-nanodpt/data",
  showWarnings = FALSE
)

write_csv(
  hipotecas,
  "blog/posts/2026-12-03-hipotecas-nanodpt/data/hipotecas.csv"
)

file.copy(
  "blog/posts/2026-12-03-hipotecas-nanodpt/_local/nanodpt.rds",
  "blog/posts/2026-12-03-hipotecas-nanodpt/data/nanodpt.rds",
  overwrite = TRUE
)

# Verificar que el CSV conserva los predictores originales al volver a leerlo.
lectura <- read_csv(
  "blog/posts/2026-12-03-hipotecas-nanodpt/data/hipotecas.csv",
  col_types = cols(credito_id = col_character()),
  show_col_types = FALSE
)

stopifnot(
  isTRUE(all.equal(
    as.matrix(select(lectura, all_of(colnames(datos$x)))),
    datos$x,
    tolerance = 1e-14
  ))
)
