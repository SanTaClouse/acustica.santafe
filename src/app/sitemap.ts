import type { MetadataRoute } from "next";
import { getCatalog } from "@/content/catalog";
import { SITE_URL } from "@/content/site";

// La home lista sus fotos de producto para Google Imágenes.
export default function sitemap(): MetadataRoute.Sitemap {
  const { productos, kits } = getCatalog();
  const fotos = [...productos, ...kits].flatMap((p) =>
    p.imagen ? [`${SITE_URL}${p.imagen}`] : [],
  );
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/opengraph-image.jpg`, ...fotos],
    },
    {
      url: `${SITE_URL}/empresas`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/aislacion`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/lana-de-roca`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
