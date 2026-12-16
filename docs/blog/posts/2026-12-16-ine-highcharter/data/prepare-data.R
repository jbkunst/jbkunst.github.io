# Run manually from the repository root; not during the post render.
# Dependencies: jsonlite, dplyr, readr (declared in the post setup).
data_url <- paste0(
  "https://www.ine.gob.cl/docs/default-source/",
  "estadisticas-registros-administrativos/flujos-producto.json"
)
map_url <- paste0(
  "https://www.ine.gob.cl/docs/default-source/nuevos-productos/",
  "productos/flujos-laborales/js/flujos-producto.js?v=0207r3"
)

data_file <- tempfile(fileext = ".json")
map_file <- tempfile(fileext = ".js")
utils::download.file(data_url, data_file, mode = "wb")
utils::download.file(map_url, map_file, mode = "wb")

release <- jsonlite::fromJSON(data_file, simplifyVector = FALSE)
stopifnot(release$control$versionContenido == "2026-06")
month <- match("2026-06", unlist(release$fechas))
regional <- Filter(function(x) x$id == "region", release$dims)[[1]]

rates <- dplyr::bind_rows(lapply(
  seq_along(regional$cats), function(i) {
    region <- regional$cats[[i]]
    series <- regional$d[[region$id]]$s
    data.frame(
      region_code = region$id,
      region = region$label,
      north_order = i,
      period = "2026-06",
      net_creation = series$t_rot_neta[[month]],
      permanence = series$t_per[[month]]
    )
  }
))

# Parse the JSON literal only; never execute the downloaded JavaScript.
map_source <- readLines(map_file, encoding = "UTF-8", warn = FALSE)
map_line <- grep("^  var MAPA = ", map_source, value = TRUE)
stopifnot(length(map_line) == 1)
map_json <- sub("^  var MAPA = ", "", map_line)
map_json <- sub(";\\s*$", "", map_json)
map <- jsonlite::fromJSON(map_json, simplifyVector = FALSE)
regions <- lapply(map$regiones, function(region) {
  list(region_code = as.character(region$codigo), path = region$d)
})

stopifnot(
  nrow(rates) == 16,
  !anyDuplicated(rates$region_code),
  setequal(rates$region_code, vapply(
    regions, function(x) x$region_code, character(1)
  ))
)

readr::write_csv(
  rates,
  "blog/posts/2026-12-16-ine-highcharter/data/rates-2026-06.csv"
)
jsonlite::write_json(
  regions, auto_unbox = TRUE,
  path = "blog/posts/2026-12-16-ine-highcharter/data/regions-map.json"
)
unlink(c(data_file, map_file))
