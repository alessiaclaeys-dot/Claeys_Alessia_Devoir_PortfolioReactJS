import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4186, strictPort: true },
});
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const p = await browser.newPage();
  p.setDefaultTimeout(4500);
  let appels = 0;
  const erreurs = [];
  p.on("pageerror", (e) => erreurs.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") erreurs.push(m.text());
  });
  // Isoler la carte tierce pour vérifier le site sans dépendre de Google.
  await p.route("https://www.google.com/maps**", (r) =>
    r.fulfill({ body: "Carte" }),
  );
  p.on("request", (r) => {
    if (r.url().includes("api.github.com/users/")) appels++;
  });
  const response = await p.goto("http://127.0.0.1:4186/");
  assert.equal(response.headers()["x-robots-tag"], "noindex, nofollow");

  // Vérifier les styles réellement appliqués avant et pendant le survol.
  for (const lien of await p.locator("nav a, footer a:not(.social a)").all()) {
    await p.mouse.move(1, 1);
    const menu = await lien.evaluate((a) => Boolean(a.closest("nav")));
    const style = () =>
      lien.evaluate((a) =>
        a.closest("nav")
          ? getComputedStyle(a).textDecorationLine
          : getComputedStyle(a).fontWeight,
      );
    assert.equal(await style(), menu ? "none" : "400");
    await lien.hover();
    assert.equal(await style(), menu ? "underline" : "700");
  }
  await p.mouse.move(1, 1);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.getByText("En savoir plus").click();
  await p.locator("#github.show .list-group").waitFor();
  await p
    .locator("#github .modal-dialog")
    .evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
  await p.locator(".modal-footer button").click();
  await p.locator("#github").waitFor({ state: "hidden" });
  for (const width of [1440, 768, 375]) {
    await p.setViewportSize({ width, height: 900 });
    for (const path of [
      "/services",
      "/portfolio",
      "/contact",
      "/mentions-legales",
      "/",
    ]) {
      if (width < 992) await p.locator(".navbar-toggler").click();
      await p.locator('nav .nav-link[href="' + path + '"]').click();
      await p.waitForURL("**" + path);
      assert.equal(
        await p.locator("meta[name=robots]").getAttribute("content"),
        "noindex, nofollow",
      );
      await p
        .locator('nav .active[href="' + path + '"]')
        .waitFor({ state: "attached" });
      assert.equal(await p.locator(".nav-link.active").count(), 1);
      console.log(
        path,
        await p.evaluate(() => document.documentElement.scrollWidth),
      );
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (path === "/portfolio" || path === "/services")
        assert.equal(
          await p.locator(".card").count(),
          path === "/portfolio" ? 6 : 3,
        );
      if (path === "/contact") {
        await p.locator("form button").click();
        assert.equal(await p.locator("form :invalid").count(), 5);
        for (const [id, value] of Object.entries({
          nom: "Test",
          email: "test@example.com",
          telephone: "0102030405",
          sujet: "Essai",
          message: "Message de test",
        }))
          await p.locator("#" + id).fill(value);
        await p.locator("form button").click();
        await p.locator("main [role=status]").waitFor();
      }
      if (path === "/mentions-legales") {
        assert.match(
          await p.locator("meta[name=robots]").getAttribute("content"),
          /noindex/,
        );
        for (const id of ["hebergeur", "credits", "editeur"]) {
          await p.locator('[aria-controls="' + id + '"]').click();
          await p.locator("#" + id + ".show").waitFor();
          assert.equal(await p.locator(".accordion-collapse.show").count(), 1);
        }
      }
      console.log(width, path);
    }
  }
  assert.equal(appels, 1);
  assert.deepEqual(erreurs, []);
} finally {
  await browser?.close();
  server.httpServer.close();
}
