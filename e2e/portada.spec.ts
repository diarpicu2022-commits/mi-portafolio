import { expect, test } from "@playwright/test";

const SECCIONES = ["estudios", "trabajo", "productos", "tecnologias", "reconocimientos", "contacto"];

test("the menu travels smoothly to every section", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/");
  for (const id of SECCIONES) {
    const boton = page.locator(".cm-menu-boton");
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    if (await boton.isVisible()) await boton.click();
    await page.locator(`.cm-menu a[href="#${id}"]`).click();
    await expect.poll(() => page.locator(`#${id}`).evaluate((e) => Math.abs(Math.round(e.getBoundingClientRect().top))), { timeout: 8000 }).toBeLessThanOrEqual(2);
  }
});

test("a technology shows the projects where it was used and links to the case study", async ({ page }) => {
  await page.goto("/#tecnologias");
  await page.getByRole("button", { name: "NestJS" }).click();
  const uso = page.locator(".cm-bento-uso");
  await expect(uso).toContainText("NestJS");
  await uso.getByRole("link", { name: "HidroMon" }).click();
  await expect(page).toHaveURL(/\/proyectos\/hidromon$/);
});

test("contact links point to the real profiles", async ({ page }) => {
  await page.goto("/");
  const poste = page.locator(".cm-poste");
  await expect(poste.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", /linkedin\.com\/in\/diego-armando/);
  await expect(poste.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/diarpicu2022-commits");
  await expect(poste.getByRole("link", { name: /Correo/ })).toHaveAttribute("href", /^mailto:/);
});

test("the cover has no horizontal scroll, starts with the skip link and the preview address redirects", async ({ page }) => {
  await page.goto("/camino");
  await expect(page).toHaveURL(/\/$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
});

test("without JavaScript the technologies and testimonials are readable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("button", { name: "TypeScript" })).toBeVisible();
  const tapa = await page.evaluate(() => {
    const t = document.querySelector(".cm-bento-tapa")!.getBoundingClientRect();
    return t.left >= document.querySelector(".cm-bento-caja")!.getBoundingClientRect().right;
  });
  expect(tapa).toBe(true);
  await expect(page.getByText("Germán Obando")).toBeVisible();
  await context.close();
});

test("the day and night button changes the theme and remembers it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const tema = () => page.evaluate(() => document.documentElement.dataset.tema);
  expect(await tema()).toBe("claro");
  await page.getByRole("button", { name: "Cambiar entre día y noche" }).click();
  expect(await tema()).toBe("oscuro");
  await page.reload();
  expect(await tema()).toBe("oscuro");
});
