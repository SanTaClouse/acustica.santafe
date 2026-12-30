# acustica.santafe

Sitio de [acusticasantafe.com](https://acusticasantafe.com): la home con catálogo y "Mi consulta",
que arma un pedido de presupuesto y lo envía por WhatsApp; una página por rubro
(`/estudios-de-grabacion`, `/salas-de-streaming`, `/home-studio`, `/iglesias`) y `/empresas`, con el pedido de
propuesta para proyectos grandes. **La web no muestra precios** (un test E2E lo verifica) ni cobra.
El plan de SEO y ventas a empresas está en [`docs/PLAN-SEO-B2B.md`](docs/PLAN-SEO-B2B.md).

Next.js 16 (App Router, Cache Components) + Tailwind CSS 4. Todo el sitio se prerenderiza en el
build (`ensureStatic = "navigation"` en el layout): no hay render por request.

## Comandos

| Comando             | Qué hace                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                                                                    |
| `npm run build`     | Build de producción (también valida `products.json`)                                      |
| `npm test`          | Tests unitarios (Vitest): carrito y mensaje de WhatsApp                                   |
| `npm run e2e`       | Tests de punta a punta y accesibilidad (Playwright + axe). Requiere `npm run build` antes |
| `npm run typecheck` | TypeScript                                                                                |
| `npm run lint`      | ESLint                                                                                    |
| `npm run format`    | Prettier (ordena también las clases de Tailwind)                                          |
| `npm run assets`    | Regenera íconos, logo e imagen Open Graph desde `scripts/source/` y la foto de la hero    |

La primera vez que se corren los E2E: `npx playwright install chromium`.

## Editar contenido

- **Catálogo** (telas, categorías, productos, servicios): [`src/content/products.json`](src/content/products.json).
  Costos y precios viven en el Google Sheet «Acústica Santa Fe · Catálogo de productos», nunca en
  este repo: es público. Se valida en el build: si algo está mal (una categoría que no existe, un color mal escrito),
  el build falla con el detalle y el error nunca llega a producción.
- **Fotos de productos:** agregar `"imagen": "/productos/archivo.jpg"` al producto (o un objeto por
  id de tela) y el archivo en `public/productos/` (JPG 4:3, ~960 px). La tarjeta muestra la foto en
  lugar de la ilustración, con una pastilla del color de tela elegido. `"telaFoto"` indica el color
  que se ve en la foto (o `"mix"`) y la tarjeta arranca con ese, así la pastilla coincide; al cambiar
  la foto, actualizarlo. `"mix": true` suma la opción «Mix a elección» (packs y kits).
- **Imágenes:** las fotos de ambientes y productos son renders ilustrativos (Higgsfield), no obras de
  clientes. Reemplazarlas por fotos reales a medida que haya.
- **WhatsApp, Instagram, textos de SEO, tipos de espacio:** [`src/content/site.ts`](src/content/site.ts).
- **Gráfico RT60** (página de estudios): valores en
  [`src/components/sections/Medicion.tsx`](src/components/sections/Medicion.tsx) (`MEDICION`). Con
  datos reales, pasar `ejemplo: false`.
- **Foto de la hero / "Quiénes somos":** reemplazar `src/assets/hero.jpg` (panorámica 21:9, titular a
  la izquierda), `src/assets/hero-mobile.jpg` (vertical) o `src/assets/nosotros.jpg` con el mismo
  nombre. Si cambia la hero, correr `npm run assets`: la imagen OG usa su lado derecho.
- Los textos de cada sección están en `src/components/sections/`; los de `/empresas`, en
  [`src/app/empresas/page.tsx`](src/app/empresas/page.tsx).
- **Páginas por rubro:** textos, fotos, productos recomendados (ids de `products.json`) y preguntas en
  [`src/content/rubros.ts`](src/content/rubros.ts); la plantilla es
  [`src/components/rubros/RubroPage.tsx`](src/components/rubros/RubroPage.tsx). Un rubro nuevo:
  sumarlo a `RUBROS` y crear `src/app/<ruta>/page.tsx` como los existentes (nav, footer y sitemap
  lo toman solos).
- **Páginas nuevas:** exportar `metadata = pageMetadata({ path, title, description })` de
  [`src/content/seo.tsx`](src/content/seo.tsx) (canónica y OG propias) y sumarlas a `sitemap.ts`.

## Estructura

```
src/
  app/          layout (metadata, nav, footer, carrito), home, empresas/, 404, íconos, OG, sitemap…
  content/      products.json + validación (catalog.ts), constantes (site.ts) y SEO (seo.tsx)
  lib/          lógica pura: carrito, mensaje de WhatsApp, color
  components/   ui/ (base), layout/, sections/, products/, cart/ (store e islas de cliente), brand/
scripts/        generate-assets.mjs y las fuentes de marca (scripts/source/)
e2e/            tests de Playwright
docs/           plan de implementación, HANDOFF y prototipo de referencia
```

Diseño: los tokens del paquete están en el `@theme` de [`src/app/globals.css`](src/app/globals.css),
con tema oscuro automático. El prototipo original está en [`docs/prototipo/`](docs/prototipo/) y el
plan con las decisiones en [`docs/PLAN-IMPLEMENTACION.md`](docs/PLAN-IMPLEMENTACION.md).

## Deploy

Vercel, equipo `santaclouses-projects`. Cada push genera un preview; `main` va a producción.
Analítica: Vercel Web Analytics (activarla en el proyecto). Se registran los eventos `WhatsApp` y
`Propuesta empresa`; los eventos propios requieren el plan Pro.
