const { chromium } = require("playwright");
const path = require("path");

(async () => {
  console.log("Starting portrait PDF conversion...");

  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Set viewport to match the banner dimensions
  await page.setViewportSize({ width: 800, height: 2000 });

  // Load the HTML file
  const htmlPath = "file://" + path.resolve(__dirname, "index2.html");
  console.log("Loading:", htmlPath);
  await page.goto(htmlPath, { waitUntil: "networkidle" });

  // Wait a bit for any fonts or images to load
  await page.waitForTimeout(1000);

  // Generate PDF - Portrait format matching content
  await page.pdf({
    path: "workshop-banner-portrait.pdf",
    width: "800px",
    height: "2000px",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    scale: 1,
    preferCSSPageSize: false,
  });

  await browser.close();
  console.log(
    "✓ Portrait PDF created successfully: workshop-banner-portrait.pdf"
  );
})();
