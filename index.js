

require("dotenv").config();

const launchBrowser = require("./config/browser");
const login = require("./services/loginService");
const goToDataset = require("./services/datasetService");

const {
  setupDownload,
  clickDownload,
  waitForDownload,
  extractAndConvert
} = require("./services/downloadService");

const { connectDB, sequelize } = require("./config/db");
const insertCsvToDatabase = require("./services/csvToDbService");

async function start() {

  // 🔹 1️⃣ Connect to PostgreSQL
  await connectDB();
  await sequelize.sync();

  const browser = await launchBrowser();
  const page = await browser.newPage();

  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });
  });

  try {
    // 🔹 2️⃣ Web Automation
    await login(page);
    await goToDataset(page);

    await setupDownload(page);
    await clickDownload(page);

    const zipPath = await waitForDownload();
    console.log("📦 ZIP downloaded at:", zipPath);

    const csvPath = await extractAndConvert(zipPath);
    console.log("🎉 Final CSV ready at:", csvPath);

    // 🔹 3️⃣ Insert CSV into PostgreSQL
    await insertCsvToDatabase(csvPath);
    console.log("🎯 Data inserted into PostgreSQL successfully");

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await browser.close();
  }
}

start();
