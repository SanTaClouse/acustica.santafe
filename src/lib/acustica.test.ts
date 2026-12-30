import { describe, expect, it } from "vitest";
import data from "@/content/products.json";
import {
  absorcion,
  aislacion,
  difusion,
  resistividadLana,
  usoSegunNrc,
  type Armado,
  type Difusor,
  type Montaje,
} from "./acustica";

const de40 = (lana: number, aire = 0): Armado => ({ lana, aire, densidad: 40 });

describe("absorcion", () => {
  it("no supera tablas publicadas de lana de roca contra la pared (+0,1)", () => {
    // 50 mm y 60 kg/m³; 100 mm y 33 kg/m³, directo sobre mampostería.
    const tablas: [number, number[]][] = [
      [50, [0.11, 0.6, 0.96, 0.94, 0.92, 0.82]],
      [100, [0.35, 0.95, 0.98, 0.92, 0.9, 0.85]],
    ];
    for (const [mm, tabla] of tablas)
      absorcion(de40(mm), "pared").bandas.forEach((a, i) => {
        expect(a).toBeGreaterThan(0);
        expect(a).toBeLessThanOrEqual(tabla[i] + 0.105);
      });
  });

  it("más espesor absorbe más, sobre todo en graves", () => {
    const [a, b, c] = [25, 50, 100].map((mm) => absorcion(de40(mm), "pared"));
    expect([a.nrc, b.nrc, c.nrc]).toEqual([0.35, 0.65, 0.85]);
    expect(c.bandas[0]).toBeGreaterThan(b.bandas[0] * 2);
  });

  it("la cámara de aire suma graves sin llegar a la lana maciza", () => {
    const [sola, aire, maciza] = [de40(50), de40(50, 50), de40(100)].map((a) =>
      absorcion(a, "pared"),
    );
    expect(aire.bandas[1]).toBeGreaterThan(sola.bandas[1] * 1.4);
    expect(aire.nrc).toBeGreaterThan(sola.nrc);
    expect(aire.nrc).toBeLessThanOrEqual(maciza.nrc);
    // Una cámara mínima da lo mismo que apoyar el panel en la pared.
    absorcion(de40(50, 0.01), "pared").bandas.forEach((a, i) =>
      expect(a).toBeCloseTo(sola.bandas[i], 2),
    );
  });

  it("el foil contra la pared no cambia nada", () => {
    const sin = absorcion(de40(50), "pared").bandas;
    absorcion({ ...de40(50), foil: true }, "pared").bandas.forEach((a, i) =>
      expect(a).toBeCloseTo(sin[i], 6),
    );
  });

  it("varias capas iguales dan lo mismo que una sola", () => {
    const capas = [25, 50, 25].map((lana) => ({ lana, densidad: 40 }));
    const una = absorcion(de40(100), "libre").bandas;
    absorcion({ lana: 100, capas }, "libre").bandas.forEach((a, i) =>
      expect(a).toBeCloseTo(una[i], 6),
    );
  });

  it("un panel libre nunca informa más que contra la pared", () => {
    const pared = absorcion(de40(50), "pared").bandas;
    absorcion(de40(50), "libre").bandas.forEach((a, i) =>
      expect(a).toBeLessThanOrEqual(pared[i]),
    );
  });

  it("cruzado en la esquina absorbe más graves que contra la pared", () => {
    const esquina = absorcion({ ...de40(100), ancho: 600 }, "esquina");
    expect(esquina.bandas[0]).toBeGreaterThan(
      absorcion(de40(100), "pared").bandas[0] * 1.4,
    );
  });
});

it("más densidad, más resistencia al flujo", () => {
  expect(resistividadLana(40)).toBe(12_000);
  expect(resistividadLana(100)).toBeGreaterThan(40_000);
});

describe("difusion", () => {
  const qrd: Difusor = { modelo: "qrd", n: 7, modulo: 46, profundidad: 150 };

  it("una pieza sin relieve no difunde", () => {
    for (const x of difusion({ ...qrd, profundidad: 0.001 }).bandas)
      expect(x).toBeLessThan(0.001);
  });

  it("no difunde graves y, más profundo, empieza más abajo", () => {
    expect(difusion(qrd).bandas[0]).toBeLessThan(0.05);
    expect(difusion(qrd).desdeHz).toBeLessThan(
      difusion({ ...qrd, profundidad: 80 }).desdeHz,
    );
  });
});

it("ley de masas: 6 dB por octava", () => {
  const [a, b] = aislacion(5.4);
  expect(b - a).toBeCloseTo(6.02, 2);
});

it("solo los productos estéticos tienen absorción estética", () => {
  for (const p of data.productos) {
    const t = p.tecnico as {
      tipo: string;
      montaje: Montaje;
      armados: Armado[];
    };
    if (t.tipo !== "porosa") continue;
    for (const a of t.armados)
      expect([p.id, usoSegunNrc(absorcion(a, t.montaje).nrc)]).toEqual([
        p.id,
        p.categoria === "esteticos"
          ? "estetico"
          : expect.stringMatching(/tratamiento|voz/),
      ]);
  }
});
