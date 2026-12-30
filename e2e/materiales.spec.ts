import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGINAS = [
  ["/aislacion", "Que se escuche menos del otro lado."],
  ["/lana-de-roca", "Lana de roca en Santa Fe."],
] as const;

for (const [ruta, titulo] of PAGINAS) {
  test(`${ruta}: canónica, título y nada de costos ni proveedor`, async ({
    page,
  }) => {
    await page.goto(ruta);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(titulo);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://acusticasantafe.com${ruta}`,
    );
    await expect(page.locator("main")).not.toContainText(
      /\$|[ií]ndigo|distribuidor/i,
    );
    // Sin desborde horizontal.
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });

  for (const colorScheme of ["light", "dark"] as const)
    test(`${ruta}: sin violaciones de accesibilidad (tema ${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(ruta);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map(
          (v) =>
            `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
        ),
      ).toEqual([]);
    });
}

test("la manta aluminizada se suma a la consulta", async ({ page }) => {
  await page.goto("/aislacion");
  await page
    .locator("#flex")
    .getByRole("button", { name: "Agregar a mi consulta" })
    .click();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("asf-cart")))
    .toContain("EcoFiber Flex");
});

test("la lana de roca se pide por WhatsApp con el mensaje preparado", async ({
  page,
}) => {
  await page.goto("/lana-de-roca");
  const href = await page
    .getByRole("link", { name: "Pedir Lana de roca de 50 kg/m³ por WhatsApp" })
    .getAttribute("href");
  const texto = new URL(href!).searchParams.get("text");
  expect(texto).toContain("Presentación: Lana de roca de 50 kg/m³");
  expect(texto).toContain("Ciudad de entrega:");
  await expect(page.locator("main")).not.toContainText(/stock|a pedido/i);
});

test("las fotos de materiales no llevan rótulo y la aislación va con proyecto", async ({
  page,
}) => {
  await page.goto("/aislacion");
  await expect(page.locator("main")).not.toContainText(/imagen ilustrativa/i);
  await expect(
    page.locator("#materiales").getByRole("button", {
      name: "Sumar a mi proyecto",
    }),
  ).toHaveCount(5);
});
