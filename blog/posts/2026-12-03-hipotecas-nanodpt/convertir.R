args <- commandArgs(TRUE)
root <- args[1]
out <- args[2]
stopifnot(dir.exists(root), dir.exists(out))
read_indices <- function(name) scan(file.path(root,paste0(name,".txt")),integer(),quiet=TRUE)
x <- as.matrix(read.csv(file.path(root,"x.csv.gz"), check.names=FALSE))
# Recuperar exactamente float32 antes de convertir a los doubles de R.
x[] <- readBin(writeBin(as.numeric(x), raw(), size=4), "numeric", length(x), size=4)
clientes <- read.csv(file.path(root,"clientes.csv"))
clientes$al_dia <- as.logical(toupper(clientes$al_dia))
datos <- list(x=x, clientes=clientes, train=read_indices("train"), test=read_indices("test"),
              aleatorio=read_indices("aleatorio"), enriquecido=read_indices("enriquecido"))
saveRDS(datos,file.path(out,"hipotecas.rds"),version=3)
manifest <- read.csv(file.path(root,"weights.csv"))
pesos <- setNames(vector("list", nrow(manifest)),manifest$name)
for (i in seq_len(nrow(manifest))) {
  spec <- manifest[i, ]
  a <- readBin(file.path(root,paste0(spec$name,".bin")), "numeric",
               n=spec$rows*max(1,spec$cols), size=4, endian="little")
  pesos[[i]] <- if (spec$cols>0) matrix(a,nrow=spec$rows,byrow=TRUE) else a
}
saveRDS(pesos,file.path(out,"nanodpt.rds"),version=3)

