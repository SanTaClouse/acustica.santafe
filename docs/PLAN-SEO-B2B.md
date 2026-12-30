# Plan SEO + ventas a empresas

Objetivo: posicionar acusticasantafe.com en búsquedas de acondicionamiento acústico y conseguir
proyectos grandes con empresas e instituciones.

**Punto de partida (oct. 2026):** el SEO on-page de la home ya estaba bien resuelto (title,
description, schema `LocalBusiness`, sitemap con imágenes, OG). Los límites eran dos: una sola URL
(no puede posicionar por cada rubro o producto) y un embudo pensado para el cliente chico
(carrito → WhatsApp), sin una entrada para empresas.

## Fase 1 · Base técnica, medición y /empresas — ✅ hecha (rama `seo-empresas`)

- Nav, footer, carrito y botones flotantes en el layout: cualquier página nueva los tiene.
- Metadata por página con `pageMetadata()` ([`src/content/seo.tsx`](../src/content/seo.tsx)):
  canónica, OG y Twitter propios. **Toda página nueva debe usarla**; si no, hereda la canónica de
  la home y Google la trata como duplicado.
- `/empresas`: problemas, rubros, proceso, diferenciales, formulario de propuesta (sale por
  WhatsApp) y FAQ. Schema `Service` + `BreadcrumbList` + `FAQPage`.
- Enlaces internos a `/empresas` (nav, footer, grilla de espacios de la home).
- Vercel Web Analytics con eventos `WhatsApp` (cualquier clic a wa.me) y `Propuesta empresa`.
- Sitemap con `/empresas`, página 404 con `noindex`.

**Pendiente fuera del código (lo hace el equipo):**

- [ ] Activar Web Analytics en el proyecto de Vercel. Los eventos propios requieren plan Pro.
- [x] Verificar el dominio en Google Search Console (por DNS). Falta enviar `/sitemap.xml`.
- [ ] Crear u optimizar el perfil de Google Business (categoría, fotos, zona de servicio, reseñas).

## Fase 2 · Páginas por rubro y por producto

- ✅ (rama `web-rubros`, nov. 2026) Una página por público, con tono propio: `/estudios-de-grabacion`
  (técnico, medición y RT60), `/salas-de-streaming` (voz y estética en cámara) y `/home-studio`
  (qué comprar y dónde va), y `/iglesias` (que la palabra se entienda, por etapas y sin cortar
  las reuniones; falta una foto de un templo real). Contenido en `src/content/rubros.ts`, schema `Service` +
  `BreadcrumbList` + `FAQPage`, productos recomendados y CTA que abre la consulta con el tipo de
  espacio. La home quedó como puerta: hero → productos → espacios → servicios → nosotros → FAQ.
  Se sacó el cotizador con precios: la web no muestra ningún precio.
- Pendiente: alargar cada página a 600–1000 palabras propias cuando haya obras y fotos reales, y
  sumar subrubros de empresa (oficinas, restaurantes, auditorios, colegios) desde `/empresas`.
- `/productos/[id]` generado desde `products.json`, con schema `Product`.
- Páginas de ciudad (Rosario, Paraná, Córdoba, CABA) **solo con contenido real** (obras ahí).

## Fase 3 · Confianza para empresas

- Casos de estudio `/proyectos/[slug]`: problema, solución, RT60 antes/después y fotos reales.
- Logos de clientes y testimonios con nombre. Fichas técnicas con NRC de los paneles.
- Formulario con envío por email (requiere un email comercial y un servicio como Resend) y un PDF
  descargable (brochure o guía) a cambio del email.

## Fase 4 · Contenido y autoridad (continuo)

- Dos guías por mes sobre búsquedas con intención ("cómo reducir el eco en una oficina", "paneles
  acústicos vs. insonorización", "qué es el RT60").
- Enlaces desde estudios de arquitectura, constructoras, proveedores y medios locales.
- Reseñas en Google después de cada obra. LinkedIn de empresa.

## Fase 5 · Venta activa (en paralelo; el SEO tarda 3–6 meses)

- Lista de empresas objetivo en Santa Fe y Rosario, prospección por LinkedIn y email con oferta de
  diagnóstico.
- Google Ads con presupuesto chico en búsquedas de alta intención.

## Datos que faltan (los define Samuel)

No se publican hasta confirmarlos:

- [ ] Obras reales: fotos, rubro o cliente y mediciones antes/después.
- [ ] Condiciones comerciales: factura A, garantía, plazos típicos, escala máxima de obra.
- [ ] NRC o coeficientes de absorción de los paneles, si están medidos.
- [ ] Email comercial para recibir pedidos.
- [ ] Comportamiento al fuego de los materiales (lo piden auditorios, colegios y oficinas).
