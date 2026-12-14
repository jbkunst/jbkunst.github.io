# Run from the repository root with Rscript.
# Extract and execute the article chunks without rendering the site.
if (!file.exists("blog/posts/2026-12-03-hipotecas-nanodpt/index.qmd")) {
  stop("Run this script from the repository root.")
}
code <- tempfile(fileext = ".R")
dir.create(
  "blog/posts/2026-12-03-hipotecas-nanodpt/_local",
  recursive = TRUE, showWarnings = FALSE
)
knitr::purl(
  "blog/posts/2026-12-03-hipotecas-nanodpt/index.qmd",
  output = code, documentation = 0L, quiet = TRUE, encoding = "UTF-8"
)
tryCatch(
  source(code),
  finally = unlink(code)
)
print(reference, row.names = FALSE)
cat("\nResults and package versions saved in _local/.\n")
