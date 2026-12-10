import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
await fs.mkdir("evidence", { recursive: true });
try {
  for (const [size, width, height] of [
    ["desktop", 1366, 900],
    ["mobile", 390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(process.argv[2] || "http://127.0.0.1:4651");
    await page.getByRole("heading", { name: "Foyer passage" }).waitFor();
    await page.getByText("Front stalls · F1 + F2").waitFor();
    await page.getByLabel("Two companions together").check();
    await page.getByRole("heading", { name: "East arcade" }).waitFor();
    await page.getByText("East stalls · E1 + E2 + E3").waitFor();
    await page.getByRole("img", { name: /95 metres/ }).waitFor();
    await page.evaluate(
      () => (window.print = () => (window.printCalled = true)),
    );
    await page.getByRole("button", { name: "Print route card" }).click();
    assert.ok(await page.evaluate(() => window.printCalled));
    await page.emulateMedia({ media: "print" });
    assert.equal(await page.locator(".print").isVisible(), false);
    assert.equal(await page.locator(".route").isVisible(), true);
    await page.emulateMedia({ media: "screen" });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "horizontal overflow at " + size,
    );
    assert.deepEqual(errors, []);
    await page.screenshot({
      path: "evidence/" + size + ".png",
      fullPage: true,
      animations: "disabled",
    });
    await page.close();
    console.log(size + " verified");
  }
} finally {
  await browser.close();
}

