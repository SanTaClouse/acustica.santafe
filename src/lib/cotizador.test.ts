import { describe, expect, it } from "vitest";
import type { Cotizador } from "@/content/catalog";
import { designItem, disenoValido, formatARS, type Diseno } from "./cotizador";

const opciones: Cotizador = {
  espesores: [{ nombre: "50 mm" }],
  formas: [
    { id: "rect", nombre: "Rectangular" },
    { id: "hex", nombre: "Hexagonal" },
  ],
  medidaMin: 40,
  medidaMax: 300,
};

const base: Diseno = {
  forma: "rect",
  ancho: 120,
  alto: 60,
  espesor: "50 mm",
  ubicacion: "pared",
};

describe("panel a medida", () => {
  it("rechaza medidas fuera de rango y espesores que no existen", () => {
    expect(disenoValido(base, opciones)).toBe(true);
    expect(disenoValido({ ...base, ancho: 39 }, opciones)).toBe(false);
    expect(disenoValido({ ...base, alto: 301 }, opciones)).toBe(false);
    expect(disenoValido({ ...base, ancho: Number.NaN }, opciones)).toBe(false);
    expect(disenoValido({ ...base, espesor: "7 mm" }, opciones)).toBe(false);
    // En hexágonos el alto no se usa.
    expect(disenoValido({ ...base, forma: "hex", alto: 0 }, opciones)).toBe(
      true,
    );
  });

  it("arma el ítem de la consulta con el detalle y sin precio", () => {
    const detalle =
      "Rectangular · 60 × 120 cm · 50 mm · Color a elección · Pared, vertical";
    expect(designItem({ ...base, ancho: 60, alto: 120 }, opciones, 3)).toEqual({
      key: `diseno|${detalle}`,
      nombre: "Panel a medida",
      detalle,
      qty: 3,
    });
    expect(designItem({ ...base, ancho: 10 }, opciones, 1)).toBeNull();
  });

  it("en techo aclara que lleva el kit de suspensión", () => {
    expect(
      designItem({ ...base, ubicacion: "techo" }, opciones, 1)?.detalle,
    ).toContain("Techo, con kit de suspensión");
  });

  it("formatea pesos argentinos sin decimales", () => {
    expect(formatARS(1234567)).toBe("$ 1.234.567");
  });
});
