const { chromium } = require("playwright");

const GROUP_URL = "https://m.facebook.com/groups/1443672949202765";
const KEYWORDS = [""];

// -------- helpers --------
function containsKeyword(text) {
  const lower = text.toLowerCase();
  return KEYWORDS.some(k => lower.includes(k.toLowerCase()));
}

function extractTimeInfo(text) {
  const m = text.match(/(\d+)\s*m/i);
  if (m) return { unit: "minute", value: +m[1] };

  const h = text.match(/(\d+)\s*h/i);
  if (h) return { unit: "hour", value: +h[1] };

  return null;
}

function isWithinLastHour(timeInfo) {
  if (!timeInfo) return false;
  if (timeInfo.unit === "minute") return true;
  if (timeInfo.unit === "hour" && timeInfo.value <= 1) return true;
  return false;
}

// -------- main --------
(async () => {
  const context = await chromium.launchPersistentContext(
    "./pw_profile_mobile",
    {
      headless: false,
      viewport: { width: 375, height: 667 },
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 12_5 like Mac OS X) " +
        "AppleWebKit/605.1.15 (KHTML, like Gecko) " +
        "Version/12.1 Mobile/15E148 Safari/604.1"
    }
  );

  const page = await context.newPage();

  console.log("Opening group...");
  await page.goto(GROUP_URL, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(4000);

  console.log("Scrolling...");
 const SCROLL_ROUNDS = 15;

for (let i = 0; i < SCROLL_ROUNDS; i++) {
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(2500);
}


  const divs = await page.$$("div");
  let matched = 0;

  for (const el of divs) {
    let text;
    try {
      text = (await el.innerText()).replace(/\s+/g, " ").trim();
    } catch {
      continue;
    }

    if (!text) continue;

    const looksLikePost =
      text.includes("Write a comment") &&
      /\d+\s*(m|h)/.test(text) &&
      !text.includes("created the group");

    if (!looksLikePost) continue;

    const timeInfo = extractTimeInfo(text);
    if (!isWithinLastHour(timeInfo)) continue;
    if (!containsKeyword(text)) continue;

    matched++;
    console.log(`\n=== POST ${matched} (MATCH) ===`);
    console.log(text);
    const postText = text;


    // 🔥 הקליק הקריטי – על גוף הפוסט
    console.log("Opening post by clicking post body...");
    try {
      await el.click({ force: true });
    } catch {
      console.log("Click failed");
      continue;
    }

    await page.waitForTimeout(4000);

    // ----- extract comments -----
   // טקסט הפוסט עצמו (כדי לא לכלול אותו כתגובה)
const postTextClean = postText
  .replace(/\s+/g, " ")
  .trim();

// שליפת כל הטקסטים בעמוד
const rawTexts = await page.$$eval("div", divs =>
  divs.map(d => d.innerText.replace(/\s+/g, " ").trim())
);

// סינון חכם – רק תגובות אמיתיות
const comments = rawTexts.filter(t =>
  t &&
  t.length <= 10 &&                         // תגובות קצרות (מאוד חשוב)
  /[a-zA-Zא-ת0-9]/.test(t) &&               // חייב להיות תוכן אמיתי
  !t.includes("Write a comment") &&
  !t.includes("Most relevant") &&
  !t.includes("Admin") &&
  !t.includes("Author") &&
  !t.includes("Like") &&
  !t.includes("Reply") &&
  !t.includes("Use Facebook") &&
  !t.includes("Safari") &&
  !t.includes("Chrome") &&
  !t.includes("󰍸") &&
  !t.includes("󰍹") &&
  !t.includes(postTextClean)                // לא טקסט הפוסט עצמו
);

// ניקוי כפילויות
const uniqueComments = [...new Set(comments)];

console.log("COMMENTS:");
if (uniqueComments.length === 0) {
  console.log("(no comments found)");
} else {
  uniqueComments.forEach((c, i) => {
    console.log(`${i + 1}. ${c}`);
  });
}




    console.log("---------------------------");

    await page.goBack();
    await page.waitForTimeout(3000);
  }

  console.log("\nSUMMARY");
  console.log("Total matched posts (last hour + keyword):", matched);
  console.log("Browser stays open.");

  await new Promise(() => {});
})();
