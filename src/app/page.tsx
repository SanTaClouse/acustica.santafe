import {
  INSTAGRAM_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WHATSAPP,
} from "@/content/site";
import { getCatalog } from "@/content/catalog";
import { JsonLd, NEGOCIO_ID, pageMetadata } from "@/content/seo";
import { About } from "@/components/sections/About";
import { Faq, PREGUNTAS, StreamingBand } from "@/components/sections/Closing";
import { Complementos } from "@/components/sections/Complementos";
import { Configurator } from "@/components/sections/Configurator";
import { EmpresasBand } from "@/components/sections/EmpresasBand";
import { Hero, Promises } from "@/components/sections/Hero";
import { Kits } from "@/components/sections/Kits";
import { Process } from "@/components/sections/Process";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import { Spaces } from "@/components/sections/Spaces";

export const metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  absoluteTitle: true,
});

// Datos estructurados para Google: el negocio, el sitio, el catálogo (sin
// precios: se cotiza por WhatsApp) y las preguntas frecuentes.
const NEGOCIO = NEGOCIO_ID;
const { productos, servicios } = getCatalog();
const jsonLd = {
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": NEGOCIO,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      telephone: `+${WHATSAPP}`,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/opengraph-image.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Santa Fe",
        addressRegion: "Santa Fe",
        addressCountry: "AR",
      },
      areaServed: { "@type": "Country", name: "Argentina" },
      sameAs: [INSTAGRAM_URL],
      knowsAbout: [
        "Acondicionamiento acústico",
        "Paneles acústicos",
        "Medición acústica",
        "Tiempo de reverberación",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Productos y servicios",
        itemListElement: [
          ...productos.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: p.nombre,
              description: p.resumen,
              ...(p.imagen && { image: `${SITE_URL}${p.imagen}` }),
              ...(p.fabricado && { brand: { "@id": NEGOCIO } }),
            },
          })),
          ...servicios.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.nombre,
              description: s.resumen,
              provider: { "@id": NEGOCIO },
            },
          })),
        ],
      },
    },
    {
      "@type": "WebSite",
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "es-AR",
      publisher: { "@id": NEGOCIO },
    },
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS.map(([pregunta, respuesta]) => ({
        "@type": "Question",
        name: pregunta,
        acceptedAnswer: { "@type": "Answer", text: respuesta },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <Promises />
      <Services />
      <Process />
      <Spaces />
      <EmpresasBand />
      <StreamingBand />
      <Products />
      <Kits />
      <Complementos />
      <Configurator />
      <About />
      <Faq />
    </>
  );
}
