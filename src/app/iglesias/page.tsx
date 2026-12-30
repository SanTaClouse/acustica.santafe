import { RUBROS } from "@/content/rubros";
import { RubroPage, rubroMetadata } from "@/components/rubros/RubroPage";

export const metadata = rubroMetadata(RUBROS.iglesias);

export default function Iglesias() {
  return <RubroPage rubro={RUBROS.iglesias} />;
}
