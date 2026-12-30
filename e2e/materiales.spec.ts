import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGINAS = [
  ["/aislacion", "Que se escuche menos del otro lado."],
  ["/lana-de-roca", "Lana de roca en Santa Fe, a pedido."],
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

test("la manta de piso se suma a la consulta", async ({ page }) => {
  await page.goto("/aislacion");
  await page
    .locator("#pisadas")
    .getByRole("button", { name: "Agregar a mi consulta" })
    .click();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("asf-cart")))
    .toContain("EcoFiber Floor");
});
