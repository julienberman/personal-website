# Decisions

## 2026-12-13 - Two-color theme with light toggle

The site uses two colors, black olive (`#1D2517`) and pale pink (`#F2CDD5`),
with dark mode as the default. The navbar toggle adds a `light` class to
`<html>` that swaps the two colors, and the choice persists in `localStorage`.
Hovered links invert the two colors.
All text uses a system monospace stack, so no web fonts are loaded. The
projects page lists research and popular writing as plain text instead of
cards.


## 2026-09-01 - Support selectable resume variants

The resume build defaults to the one-page technical resume and accepts
`RESUME=full` to publish the longer resume. Both variants use the shared LaTeX
template and publish to `frontend/public/resume.pdf`, so the website URL remains
stable.


## 2026-05-25 - Use stable public resume artifact

Resume templates may change under `resume/`, but the website always serves the
compiled resume from `frontend/public/resume.pdf`. CI compiles the selected
LaTeX source and publishes it to the same stable filename so navbar links and
static asset references do not depend on the active template name.


## 2026-05-25 - Use technical resume as public resume

The resume pipeline now builds `resume/resume_technical.tex` and publishes
`frontend/public/resume.pdf`. The navbar links to this stable generated PDF, and
CI compiles the same LaTeX source to keep the public asset reproducible.


## 2026-05-23 - Build resume from LaTeX source

The resume is maintained as `resume/resume_technical.tex` and compiled to
`frontend/public/resume.pdf`, which is served as a static asset and linked from
the navbar. CI recompiles the LaTeX source to ensure the checked-in source
continues to produce a valid PDF.

## 2026-05-23 - Simplify to frontend-only personal site

The project no longer needs a backend, database, cache, or Docker Compose stack
because the current scope is a static personal website with Home and Projects
pages. Content lives directly in the route files for now, and static assets are
served from `frontend/public/`.


## [DATE] - Initialize project from project template
