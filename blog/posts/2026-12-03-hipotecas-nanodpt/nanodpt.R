# NanoDPT inference using the original Colab weights and R matrices.
# Queries attend only to the context. Context keys and values are computed once per layer.
nanodpt_predict <- function(x_ref, y_ref, query_x, weights, batch_size = 256L) {
  stopifnot(is.matrix(x_ref), is.numeric(x_ref),
            is.matrix(query_x), is.numeric(query_x),
            identical(colnames(x_ref), colnames(query_x)),
            ncol(x_ref) == ncol(query_x), ncol(x_ref) >= 1,
            ncol(x_ref) <= 64, nrow(x_ref) > 0,
            nrow(x_ref) == length(y_ref), all(y_ref %in% 0:1),
            !any(is.infinite(x_ref)), !any(is.infinite(query_x)),
            length(batch_size) == 1, is.finite(batch_size), batch_size >= 1, batch_size == floor(batch_size))
  if (nrow(query_x) == 0L) return(numeric())
  # The context determines the scaling; new loans do not change it.
  # Use population variance, as in PyTorch, rather than stats::sd().
  center <- colMeans(x_ref, na.rm = TRUE)
  sd_ref <- sqrt(colMeans(sweep(x_ref, 2, center)^2, na.rm = TRUE))
  center[is.nan(center)] <- 0
  sd_ref[is.nan(sd_ref)] <- 1
  sd_ref <- pmax(sd_ref, 1e-6)
  x <- rbind(x_ref, query_x)
  z <- sweep(sweep(x, 2, center), 2, sd_ref, "/")
  missing <- is.na(z)
  z[missing] <- 0
  z[] <- pmax(-8, pmin(8, z))
  padding <- matrix(0, nrow(z), 64 - ncol(z))
  # PyTorch stores each matrix as output x input.
  linear <- function(x, name) {
    sweep(tcrossprod(x, weights[[paste0(name, ".weight")]]), 2,
          weights[[paste0(name, ".bias")]], "+")
  }
  layer_norm <- function(x, name) {
    a <- x - rowMeans(x)
    z <- a / sqrt(rowMeans(a^2) + 1e-5)
    sweep(sweep(z, 2, weights[[paste0(name, ".weight")]], "*"),
          2, weights[[paste0(name, ".bias")]], "+")
  }
  h <- linear(cbind(z, padding, missing, padding), "enc")
  ref <- seq_len(nrow(x_ref))
  h[ref, ] <- h[ref, ] + weights[["y_emb.weight"]][as.integer(y_ref) + 1L, , drop = FALSE]
  for (layer in 0:5) {
    prefix <- paste0("blocks.", layer, ".")
    a <- layer_norm(h, paste0(prefix, "n1"))
    q <- linear(a, paste0(prefix, "q"))
    k <- linear(a[ref, , drop = FALSE], paste0(prefix, "k"))
    v <- linear(a[ref, , drop = FALSE], paste0(prefix, "v"))
    output <- matrix(0, nrow(h), ncol(h))
    for (head in 0:3) {
      j <- head * 64L + seq_len(64L)
      for (start in seq(1L, nrow(h), by = batch_size)) {
        rows <- start:min(start + batch_size - 1L, nrow(h))
        # sqrt(64) scales each attention head; subtracting the maximum
        # prevents overflow when computing the softmax.
        logits <- tcrossprod(q[rows, j, drop = FALSE], k[, j]) / 8
        attention <- exp(logits - apply(logits, 1, max))
        output[rows, j] <- (attention / rowSums(attention)) %*% v[, j]
      }
    }
    h <- h + linear(output, paste0(prefix, "o"))
    u <- linear(layer_norm(h, paste0(prefix, "n2")), paste0(prefix, "ff.0"))
    # Exact GELU: x * Phi(x), matching nn.GELU() in the Colab.
    h <- h + linear(u * pnorm(u), paste0(prefix, "ff.2"))
  }
  logits <- linear(layer_norm(h[-ref, , drop = FALSE], "norm"), "head")
  # The checkpoint supports ten classes; this problem uses only the first two.
  plogis(logits[, 2] - logits[, 1])
}
