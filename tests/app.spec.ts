import { test, expect } from "@playwright/test";
import { unzipSync, strFromU8 } from "fflate";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { scenes, orders, titles, profile, parseLink } from "../src/taste";
test("share URLs accept only complete scoped profiles", () => {
  expect(parseLink("#v1/website/---")).toBeUndefined();
  expect(parseLink("#v1/store/aaaaaaaaaaaX")).toBeUndefined();
  expect(parseLink("#v1/website/------------")).toEqual({
    scene: "website",
    code: "------------",
  });
});
for (const scene of scenes) {
  test(
    scene + " pairs, edits, export and offline examples",
    async ({ page }, info) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await page.goto("./");
      const button = (name: string) =>
        page.getByRole("button", { name, exact: true });
      await button(titles[scene][0]).click();
      expect(new Set(orders[scene]).size).toBe(12);
      const answers = "ab-abababbba";
      for (const answer of answers) {
        const frames = page.locator(".choice .frame");
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map((i) => i.decode()));
        });
        const [left, right] = await Promise.all([
          frames.first().screenshot(),
          frames.last().screenshot(),
        ]);
        expect(left.equals(right)).toBe(false);
        await button(
          answer === "-" ? "No preference" : "Choose " + answer.toUpperCase(),
        ).click();
      }
      await page
        .getByRole("combobox", {
          name:
            orders[scene][0] === "type"
              ? "Headings"
              : orders[scene][0] === "space"
                ? "Density"
                : orders[scene][0] === "product"
                  ? "Gallery"
                  : "Cover",
        })
        .selectOption("b");
      await button("Share").click();
      const url = await page.getByRole("textbox").inputValue();
      const code = "b" + answers.slice(1);
      expect(url.endsWith("#v1/" + scene + "/" + code)).toBe(true);
      const png = page.waitForEvent("download");
      await button("Save PNG").click();
      expect((await readFile(await (await png).path())).readUInt32BE(0)).toBe(
        0x89504e47,
      );
      await button("Close").click();
      await button("View SKILL.md").click();
      const text = await page.locator("pre").innerText();
      await button("Close").click();
      const event = page.waitForEvent("download");
      await button("Download kit").click();
      const files = unzipSync(await readFile(await (await event).path()));
      const prefix = "tastelab-" + scene + "/";
      expect(strFromU8(files[prefix + "SKILL.md"])).toBe(text);
      expect(
        JSON.parse(strFromU8(files[prefix + "assets/design-tokens.json"]))
          .preferences,
      ).toEqual(profile(scene, code));
      for (const [path, bytes] of Object.entries(files)) {
        const target = info.outputPath(path);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, bytes);
      }
      await page.goto(
        pathToFileURL(info.outputPath(prefix + "examples/" + scene + ".html"))
          .href,
      );
      expect(
        await page
          .locator(".demo")
          .evaluate((el) =>
            getComputedStyle(el).getPropertyValue("--tl-ink").trim(),
          ),
      ).toMatch(/^#/);
      expect(
        await page.evaluate(() =>
          [...document.images].every((i) => i.naturalWidth > 0),
        ),
      ).toBe(true);
      expect(errors).toEqual([]);
    },
  );
}
test("mobile in Chinese keeps independent progress, skips, undo and reset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("./");
  await page.getByLabel("Language").selectOption("1");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("选择 A");
  await click("无偏好");
  await click("后台系统");
  await click("选择 B");
  await page.reload();
  await expect(page.locator(".progress b")).toHaveText("02");
  await click("品牌官网");
  await expect(page.locator(".progress b")).toHaveText("03");
  await click("撤销");
  await expect(page.locator(".progress b")).toHaveText("02");
  for (let i = 0; i < 11; i++) await page.keyboard.press("b");
  await expect(page.locator(".prefs select")).toHaveCount(12);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await page.goto("./#v1/website/bbbbbbbbbbbb");
  await expect(page.locator(".prefs select").first()).toHaveValue("b");
  await click("我的偏好");
  await page.getByRole("dialog").getByText("品牌官网").click();
  await expect(page.locator(".prefs select").first()).toHaveValue("a");
  await click("重测");
  await click("重新开始");
  await expect(page.locator(".progress b")).toHaveText("01");
  await click("后台系统");
  await expect(page.locator(".progress b")).toHaveText("02");
});
