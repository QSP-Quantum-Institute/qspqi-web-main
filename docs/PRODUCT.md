# QSPQI Portal — Producto

Sitio de presentación del QSP Quantum Institute. HIOXX se abre en `/hioxx` (iframe a la app calculadora).

## Audiencia

Visitantes que quieren conocer el instituto y entrar a la calculadora.

## Superficies

- Landing: origen, enfoque, cómo empezar HIOXX.
- `/hioxx`: iframe a pantalla bajo la nav (`VITE_HIOXX_URL`). El portal firma un JWT corto y lo envía al iframe por `postMessage`.

## Fuera de esta ola de docs

CMS, auth, blog, tienda.