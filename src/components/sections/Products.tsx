import { getCatalog } from "@/content/catalog";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { Section, SectionHead } from "@/components/ui/Section";

export function Products() {
  const { productos, categorias } = getCatalog();
  return (
    <Section id="productos" className="tema-claro">
      <SectionHead
        eyebrow="Productos"
        title="Fabricados a medida."
        lead="Cada uno con su dato acústico estimado. ¿No sabés cuál necesitás? Contanos tu proyecto y lo definimos nosotros."
      />
      <ProductCatalog productos={productos} categorias={categorias} />
    </Section>
  );
}
