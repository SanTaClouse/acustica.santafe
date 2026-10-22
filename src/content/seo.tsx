import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

// Metadata propia de cada página. Next combina la metadata por clave sin
// mezclar el contenido: si una página no define `alternates` y `openGraph`,
// hereda la canónica y la URL de la home y Google la trata como duplicado.
export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle,
}: {
  path: string;
  title: string;
  description: string;
  // La home usa el título completo, sin la plantilla "%s | Acústica Santa Fe".
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_AR",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

// Datos estructurados compartidos entre páginas.
export const NEGOCIO_ID = `${SITE_URL}/#negocio`;

export function breadcrumbs(items: [nombre: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Inicio", "/"], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path === "/" ? "" : path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data })
          // Evita cerrar el <script> desde un texto.
          .replace(/</g, "\\u003c"),
      }}
    />
  );
}
