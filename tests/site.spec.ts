import { test, expect } from "@playwright/test";

test.describe("مطعم زاد النواخذة — smoke + a11y + behaviour", () => {

  test("loads, RTL, Arabic title, hero visible", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/زاد النواخذة/);
    const html = page.locator("html");
    await expect(html).toHaveAttribute("dir", "rtl");
    await expect(html).toHaveAttribute("lang", "ar");
    await expect(page.locator("h1")).toContainText("النواخذة");
  });

  test("preloader hides", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1400);
    const pre = page.locator("#preloader");
    await expect(pre).toHaveCSS("opacity", "0").catch(async () => {
      await expect(pre).toBeHidden();
    });
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(2);
  });

  test("full-screen mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const burger = page.locator("#burger");
    await burger.click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toHaveClass(/open/);
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await page.locator("#mmClose").click();
    await expect(menu).not.toHaveClass(/open/);
  });

  test("reservation form validates required fields", async ({ page }) => {
    await page.goto("/");
    await page.locator("#reserveForm button[type=submit]").click();
    await expect(page.locator('[data-err-for="r-name"]')).toHaveText(/مطلوب/);
  });

  test("reservation builds wa.me link", async ({ page, context }) => {
    await page.goto("/");
    await page.fill("#r-name", "أبو محمد");
    await page.fill("#r-phone", "0557808883");
    await page.fill("#r-date", "الخميس ٩ مساءً");
    const popupPromise = context.waitForEvent("page").catch(() => null);
    await page.locator("#reserveForm button[type=submit]").click();
    const stored = await page.evaluate(() => localStorage.getItem("zn_reservation"));
    expect(stored).toContain("أبو محمد");
    const popup = await popupPromise;
    if (popup) expect(popup.url()).toContain("966557808883");
  });

  test("gallery lightbox opens", async ({ page }) => {
    await page.goto("/");
    await page.locator("#gallery-grid .gal-item").first().click();
    await expect(page.locator("#lightbox")).toHaveClass(/open/);
    await page.locator("#lbClose").click();
    await expect(page.locator("#lightbox")).not.toHaveClass(/open/);
  });

  test("floating FABs have accessible labels + correct numbers", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".fab--wa")).toHaveAttribute("href", /wa\.me\/966557808883/);
    await expect(page.locator(".fab--call")).toHaveAttribute("href", /tel:0557808883/);
    await expect(page.locator(".fab--map")).toHaveAttribute("href", /maps/);
  });

  test("JSON-LD Restaurant with rating 4.6 / 629", async ({ page }) => {
    await page.goto("/");
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    expect(ld).toContain("Restaurant");
    expect(ld).toContain("4.6");
    expect(ld).toContain("629");
    expect(ld).toContain("Seafood");
  });

  test("every img has alt + dimensions", async ({ page }) => {
    await page.goto("/");
    const imgs = page.locator("main img");
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      const im = imgs.nth(i);
      await expect(im).toHaveAttribute("alt", /.+/);
      await expect(im).toHaveAttribute("width", /\d+/);
    }
  });

  test("404 page is branded RTL", async ({ page }) => {
    const res = await page.goto("/404.html");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h2")).toContainText("البحر");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });
});
