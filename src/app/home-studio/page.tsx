import { RUBROS } from "@/content/rubros";
import { RubroPage, rubroMetadata } from "@/components/rubros/RubroPage";

export const metadata = rubroMetadata(RUBROS.homeStudio);

export default function HomeStudio() {
  return <RubroPage rubro={RUBROS.homeStudio} />;
}
