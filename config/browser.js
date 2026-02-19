

const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");

// 🔥 Enable stealth mode
puppeteer.use(StealthPlugin());

async function launchBrowser() {
  return await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: [
       "--no-sandbox",
      "--disable-gpu",
      "--start-maximized",
      // "--window-size=1200,800",
      "--disable-blink-features=AutomationControlled"
    ],
  });
}

module.exports = launchBrowser;
