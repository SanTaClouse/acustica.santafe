import { getCatalog } from "@/content/catalog";
import { DesignPanel } from "@/components/cotizador/DesignPanel";
import { Section, SectionHead } from "@/components/ui/Section";

export function Configurator() {
  const { cotizador } = getCatalog();
  return (
    <Section id="a-medida">
      <SectionHead
        eyebrow="A medida"
        title="Diseñá tu panel a medida."
        lead="Elegí forma, medidas y dónde va. Ves cómo queda, lo sumás a tu consulta y te respondemos por WhatsApp."
      />
      <DesignPanel opciones={cotizador} />
    </Section>
  );
}
