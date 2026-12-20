# qspqi-web-main

Portal del QSP Quantum Institute. HIOXX se abre en `/hioxx`.

## Despliegue

Merge a `main` corre GitHub Actions: `npm test`, `npm run build`, y publica GitHub Pages. En PRs solo corre test y build.

Sitio: https://qsp-quantum-institute.github.io/qspqi-web-main/

En el repo: Settings → Pages → Source = **GitHub Actions**.

### Secretos y variables

Settings → Secrets and variables → Actions. No commitear valores.

| Nombre | Dónde | Uso |
|--------|--------|-----|
| `HIOXX_JWT_SECRET` | secret | HMAC HS256 del JWT del iframe. **El mismo valor** que en `qspqi-web-hioxx`. |
| `VITE_HIOXX_URL` | variable | URL de HIOXX. Default: `https://qsp-quantum-institute.github.io/qspqi-web-hioxx/` |

Local (vía launcher `docker-compose`): `VITE_HIOXX_URL` y `VITE_HIOXX_JWT_SECRET`.
