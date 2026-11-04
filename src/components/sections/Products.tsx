import { getCatalog } from "@/content/catalog";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { Section, SectionHead } from "@/components/ui/Section";

// Va justo después de la hero: es lo primero que busca quien llega por un reel.
export function Products() {
  const { productos, categorias, telas } = getCatalog();
  return (
    <Section id="productos" className="tema-claro">
      <SectionHead
        eyebrow="Productos"
        title="Paneles acústicos, fabricados a medida."
        lead="Elegí producto, medida y color de tela, y sumalo a tu consulta. Te respondemos por WhatsApp con el presupuesto."
      />
      <ProductCatalog
        productos={productos}
        categorias={categorias}
        telas={telas}
      />
    </Section>
  );
}
