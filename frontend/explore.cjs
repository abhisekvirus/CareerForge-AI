const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  // Set viewport to a nice desktop resolution
  await page.setViewport({ width: 1440, height: 900 });

  const routes = [
    { url: 'http://localhost:5173/dashboard/resume', name: 'resume' },
    { url: 'http://localhost:5173/dashboard/interview', name: 'interview' },
    { url: 'http://localhost:5173/dashboard/roadmap', name: 'roadmap' },
    { url: 'http://localhost:5173/dashboard/coding', name: 'coding' }
  ];

  for (const route of routes) {
    console.log(`Navigating to ${route.name}...`);
    try {
      await page.goto(route.url, { waitUntil: 'networkidle2' });
      await page.screenshot({ path: `C:\\Users\\msii\\.gemini\\antigravity\\brain\\32f63e60-bab2-49f3-b0d2-410de4b537b4\\${route.name}.png` });
      console.log(`Captured ${route.name}.png`);
    } catch (e) {
      console.error(`Failed to capture ${route.name}:`, e);
    }
  }

  await browser.close();
  console.log("Screenshots captured successfully.");
})();
