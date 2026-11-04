import { RUBROS } from "@/content/rubros";
import { RubroPage, rubroMetadata } from "@/components/rubros/RubroPage";

export const metadata = rubroMetadata(RUBROS.streaming);

export default function SalasDeStreaming() {
  return <RubroPage rubro={RUBROS.streaming} />;
}
