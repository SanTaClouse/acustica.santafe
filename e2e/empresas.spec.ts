import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("tiene canónica, título y datos estructurados propios", async ({
  page,
}) => {
  await page.goto("/empresas");
  await expect(page).toHaveTitle(
    "Acústica para empresas: oficinas, restaurantes y auditorios | Acústica Santa Fe",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://acusticasantafe.com/empresas",
  );
  const ld = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const tipos = ld.flatMap((t) =>
    JSON.parse(t)["@graph"].map((n: { "@type": string }) => n["@type"]),
  );
  expect(tipos).toEqual(["Service", "BreadcrumbList", "FAQPage"]);
});

test("el formulario arma el pedido de propuesta para WhatsApp", async ({
  page,
  context,
}) => {
  await page.goto("/empresas");
  const form = page.locator("#propuesta");
  // Sin los obligatorios no se envía.
  await form
    .getByRole("button", { name: "Pedir propuesta por WhatsApp" })
    .click();
  await expect(form.getByRole("status")).not.toContainText("Se abrió");

  await form.getByLabel("Empresa o institución").fill("Café Sur");
  await form.getByLabel("Ciudad").fill("Paraná");
  await form.getByLabel("Tu nombre").fill("Juan");
  await form
    .getByLabel("Tipo de espacio")
    .selectOption("Restaurante, bar o café");
  await form.getByLabel(/Superficie/).fill("180");

  const popup = context.waitForEvent("page");
  await form
    .getByRole("button", { name: "Pedir propuesta por WhatsApp" })
    .click();
  const url = new URL((await popup).url());
  expect(url.searchParams.get("text")).toBe(
    [
      "Hola, Acústica Santa Fe. Quiero pedir una propuesta para un proyecto.",
      "Empresa: Café Sur",
      "Contacto: Juan",
      "Ciudad: Paraná",
      "",
      "Tipo de espacio: Restaurante, bar o café",
      "Superficie aproximada: 180 m²",
      "",
      "Enviado desde acusticasantafe.com/empresas",
    ].join("\n"),
  );
  await expect(form.getByRole("status")).toContainText("Se abrió WhatsApp");
});

test("la home lleva a /empresas", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Cómo trabajamos con empresas" })
    .click();
  await expect(page).toHaveURL(/\/empresas$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Acústica para empresas",
  );
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`sin violaciones de accesibilidad (tema ${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/empresas");
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      ),
    ).toEqual([]);
  });
}
