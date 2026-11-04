import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const RUBROS = [
  {
    path: "/estudios-de-grabacion",
    titulo:
      "Acústica para estudios de grabación y control rooms | Acústica Santa Fe",
    tarjeta: /Estudios de grabación/,
    espacio: "Estudio de grabación",
    boton: "Consultar por mi estudio",
  },
  {
    path: "/salas-de-streaming",
    titulo: "Acústica para salas de streaming y podcast | Acústica Santa Fe",
    tarjeta: /Salas de streaming/,
    espacio: "Sala de streaming",
    boton: "Consultar por una sala de streaming",
  },
  {
    path: "/home-studio",
    titulo: "Paneles acústicos para home studio | Acústica Santa Fe",
    tarjeta: /Home studio/,
    espacio: "Home studio",
    boton: "Consultar por mi home studio",
  },
  {
    path: "/iglesias",
    titulo: "Acústica para iglesias y templos | Acústica Santa Fe",
    tarjeta: /Iglesias y templos/,
    espacio: "Iglesia o templo",
    boton: "Consultar por mi iglesia",
  },
];

for (const r of RUBROS) {
  test(`${r.path}: canónica, título y datos estructurados propios`, async ({
    page,
  }) => {
    await page.goto(r.path);
    await expect(page).toHaveTitle(r.titulo);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://acusticasantafe.com${r.path}`,
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const ld = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const tipos = ld.flatMap((t) =>
      JSON.parse(t)["@graph"].map((n: { "@type": string }) => n["@type"]),
    );
    expect(tipos).toEqual(["Service", "BreadcrumbList", "FAQPage"]);
  });

  test(`${r.path}: se llega desde la home y la consulta sale con el espacio`, async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator("#espacios")
      .getByRole("link", { name: r.tarjeta })
      .click();
    await expect(page).toHaveURL(new RegExp(`${r.path}$`));
    await page.getByRole("button", { name: r.boton }).first().click();
    await expect(
      page
        .getByRole("dialog", { name: "Mi consulta" })
        .getByLabel("Tipo de espacio"),
    ).toHaveValue(r.espacio);
  });
}

for (const colorScheme of ["light", "dark"] as const) {
  for (const r of RUBROS) {
    test(`${r.path}: sin violaciones de accesibilidad (tema ${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(r.path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map(
          (v) =>
            `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
        ),
      ).toEqual([]);
    });
  }
}
