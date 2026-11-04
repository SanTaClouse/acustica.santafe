import { RUBROS } from "@/content/rubros";
import { RubroPage, rubroMetadata } from "@/components/rubros/RubroPage";

export const metadata = rubroMetadata(RUBROS.estudios);

export default function EstudiosDeGrabacion() {
  return <RubroPage rubro={RUBROS.estudios} />;
}
