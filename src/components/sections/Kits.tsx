import { getCatalog } from "@/content/catalog";
import { KitCard } from "@/components/products/KitCard";
import { Section, SectionHead } from "@/components/ui/Section";

// Aparece sola cuando products.json tiene al menos un kit con "publicado": true.
export function Kits() {
  const { kits } = getCatalog();
  if (!kits.length) return null;
  return (
    <Section id="kits">
      <SectionHead
        eyebrow="Kits"
        title="Armados para empezar."
        lead="Cada kit dice exactamente qué trae. Si tu sala pide otra cosa, lo ajustamos."
      />
      <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {kits.map((k) => (
          <KitCard key={k.id} kit={k} />
        ))}
      </div>
    </Section>
  );
}
