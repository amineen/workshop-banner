const { chromium } = require("playwright");
const path = require("path");

(async () => {
  console.log("Starting PDF conversion...");

  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Set viewport to A3 landscape dimensions
  await page.setViewportSize({ width: 1587, height: 1123 });

  // Load the HTML file
  const htmlPath = "file://" + path.resolve(__dirname, "index.html");
  console.log("Loading:", htmlPath);
  await page.goto(htmlPath, { waitUntil: "networkidle" });

  // Wait a bit for any fonts or images to load
  await page.waitForTimeout(1000);

  // Generate PDF - A3 landscape with fitting content
  await page.pdf({
    path: "workshop-banner.pdf",
    format: "A3",
    landscape: true,
    printBackground: true,
    margin: { top: "15px", right: "20px", bottom: "15px", left: "20px" },
    scale: 0.81,
    preferCSSPageSize: false,
  });

  await browser.close();
  console.log("✓ PDF created successfully: workshop-banner.pdf");
})();
