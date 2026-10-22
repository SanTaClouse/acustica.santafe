import { describe, expect, it } from "vitest";
import { buildPropuestaMessage, type PropuestaForm } from "./empresas";

const base: PropuestaForm = {
  empresa: "Estudio Norte SRL",
  nombre: "Laura Gómez",
  cargo: "",
  email: "",
  ciudad: "Rosario",
  espacio: "Oficinas y coworking",
  superficie: "",
  etapa: "",
  plazo: "",
  nota: "",
};

describe("buildPropuestaMessage", () => {
  it("arma el mensaje completo", () => {
    const msg = buildPropuestaMessage({
      ...base,
      cargo: "Gerenta de operaciones",
      email: "laura@estudionorte.com",
      superficie: "350",
      etapa: "Remodelación",
      plazo: "1 a 3 meses",
      nota: "Open space con 40 puestos y 3 salas de reunión",
    });
    expect(msg).toBe(
      [
        "Hola, Acústica Santa Fe. Quiero pedir una propuesta para un proyecto.",
        "Empresa: Estudio Norte SRL",
        "Contacto: Laura Gómez (Gerenta de operaciones)",
        "Email: laura@estudionorte.com",
        "Ciudad: Rosario",
        "",
        "Tipo de espacio: Oficinas y coworking",
        "Superficie aproximada: 350 m²",
        "Etapa: Remodelación",
        "Plazo: 1 a 3 meses",
        "",
        "Detalle: Open space con 40 puestos y 3 salas de reunión",
        "",
        "Enviado desde acusticasantafe.com/empresas",
      ].join("\n"),
    );
  });

  it("omite los opcionales vacíos y recorta espacios", () => {
    const msg = buildPropuestaMessage({ ...base, empresa: "  Café Sur  " });
    expect(msg).toBe(
      [
        "Hola, Acústica Santa Fe. Quiero pedir una propuesta para un proyecto.",
        "Empresa: Café Sur",
        "Contacto: Laura Gómez",
        "Ciudad: Rosario",
        "",
        "Tipo de espacio: Oficinas y coworking",
        "",
        "Enviado desde acusticasantafe.com/empresas",
      ].join("\n"),
    );
  });
});
