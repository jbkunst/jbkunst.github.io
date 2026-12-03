# Inferencia del NanoDPT del tutorial con sus pesos originales y matrices de R.
# Cada consulta atiende solo al contexto. Se calculan sus claves y valores una vez por capa.
predecir_nano <- function(x_ref, y_ref, x_nuevo, pesos, lote = 256L) {
  stopifnot(identical(colnames(x_ref), colnames(x_nuevo)), ncol(x_ref) <= 64,
            nrow(x_ref) == length(y_ref), all(y_ref %in% 0:1), lote >= 1)
  media <- colMeans(x_ref, na.rm = TRUE)
  sd_ref <- sqrt(colMeans(sweep(x_ref, 2, media)^2, na.rm = TRUE))
  media[is.nan(media)] <- 0
  sd_ref[is.nan(sd_ref)] <- 1
  sd_ref <- pmax(sd_ref, 1e-6)
  x <- rbind(x_ref, x_nuevo)
  z <- sweep(sweep(x, 2, media), 2, sd_ref, "/")
  faltante <- is.na(z)
  z[faltante] <- 0
  z[] <- pmax(-8, pmin(8, z))
  relleno <- matrix(0, nrow(z), 64 - ncol(z))
  lineal <- function(x, nombre) {
    sweep(tcrossprod(x, pesos[[paste0(nombre, ".weight")]]), 2,
          pesos[[paste0(nombre, ".bias")]], "+")
  }
  normalizar <- function(x, nombre) {
    a <- x - rowMeans(x)
    z <- a / sqrt(rowMeans(a^2) + 1e-5)
    sweep(sweep(z, 2, pesos[[paste0(nombre, ".weight")]], "*"),
          2, pesos[[paste0(nombre, ".bias")]], "+")
  }
  h <- lineal(cbind(z, relleno, faltante, relleno), "enc")
  ref <- seq_len(nrow(x_ref))
  h[ref, ] <- h[ref, ] + pesos[["y_emb.weight"]][as.integer(y_ref) + 1L, , drop = FALSE]
  for (capa in 0:5) {
    prefijo <- paste0("blocks.", capa, ".")
    a <- normalizar(h, paste0(prefijo, "n1"))
    q <- lineal(a, paste0(prefijo, "q"))
    k <- lineal(a[ref, , drop = FALSE], paste0(prefijo, "k"))
    v <- lineal(a[ref, , drop = FALSE], paste0(prefijo, "v"))
    salida <- matrix(0, nrow(h), ncol(h))
    for (cabeza in 0:3) {
      j <- cabeza * 64L + seq_len(64L)
      for (inicio in seq(1L, nrow(h), by = lote)) {
        filas <- inicio:min(inicio + lote - 1L, nrow(h))
        logits <- tcrossprod(q[filas, j, drop = FALSE], k[, j]) / 8
        atencion <- exp(logits - apply(logits, 1, max))
        salida[filas, j] <- (atencion / rowSums(atencion)) %*% v[, j]
      }
    }
    h <- h + lineal(salida, paste0(prefijo, "o"))
    u <- lineal(normalizar(h, paste0(prefijo, "n2")), paste0(prefijo, "ff.0"))
    h <- h + lineal(u * pnorm(u), paste0(prefijo, "ff.2"))
  }
  logits <- lineal(normalizar(h[-ref, , drop = FALSE], "norm"), "head")
  plogis(logits[, 2] - logits[, 1])
}
