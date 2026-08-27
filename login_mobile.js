const { chromium } = require("playwright");

(async () => {
  const context = await chromium.launchPersistentContext(
    "./pw_profile_mobile",
    {
      headless: false,
      viewport: { width: 375, height: 667 },
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 12_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1 Mobile/15E148 Safari/604.1"
    }
  );

  const page = await context.newPage();

  await page.goto("https://m.facebook.com", {
    waitUntil: "domcontentloaded"
  });

  console.log("👉 Please log in manually, then close the browser.");

  // משאיר פתוח
  await new Promise(() => {});
})();
