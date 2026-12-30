import type { MetadataRoute } from "next";
import { getCatalog } from "@/content/catalog";
import { RUBROS } from "@/content/rubros";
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
    ...[...Object.values(RUBROS).map((r) => r.path), "/empresas"].map(
      (path) => ({
        url: `${SITE_URL}${path}`,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }),
    ),
    ...["/aislacion", "/lana-de-roca"].map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
