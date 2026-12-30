import Image from "next/image";
import banner from "@/assets/productos.jpg";
import { getCatalog } from "@/content/catalog";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { Section, SectionHead } from "@/components/ui/Section";

export function Products() {
  const { productos, categorias } = getCatalog();
  return (
    <Section id="productos">
      <SectionHead
        eyebrow="Productos"
        title="Fabricados a medida."
        lead="Cada uno con su dato acústico estimado. ¿No sabés cuál necesitás? Contanos tu proyecto y lo definimos nosotros."
      />
      <Image
        src={banner}
        alt="Línea Textil de Acústica Santa Fe: paneles rectangulares, hexagonal y triangular"
        sizes="(min-width: 1200px) 1200px, 100vw"
        placeholder="blur"
        className="mb-12 aspect-[16/9] w-full rounded-card object-cover object-[75%_50%] md:aspect-[21/9]"
      />
      <ProductCatalog productos={productos} categorias={categorias} />
    </Section>
  );
}
