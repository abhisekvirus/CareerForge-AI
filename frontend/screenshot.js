import puppeteer from 'puppeteer';

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    console.log("Navigating to landing page...");
    await page.goto('http://localhost:5173/');
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'C:\\Users\\msii\\.gemini\\antigravity\\brain\\32f63e60-bab2-49f3-b0d2-410de4b537b4\\landing.png' });

    console.log("Navigating to dashboard...");
    await page.goto('http://localhost:5173/dashboard');
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'C:\\Users\\msii\\.gemini\\antigravity\\brain\\32f63e60-bab2-49f3-b0d2-410de4b537b4\\dashboard.png' });

    console.log("Navigating to login...");
    await page.goto('http://localhost:5173/login');
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'C:\\Users\\msii\\.gemini\\antigravity\\brain\\32f63e60-bab2-49f3-b0d2-410de4b537b4\\login.png' });

    await browser.close();
    console.log("Screenshots captured successfully.");
  } catch (error) {
    console.error("Error capturing screenshots:", error);
  }
})();
