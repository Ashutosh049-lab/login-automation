

const path = require("path");
const fs = require("fs");
const AdmZip = require("adm-zip");
const { Parser } = require("json2csv");
const xlsx = require("xlsx");

// ===============================
// 1️⃣ Setup download folder
// ===============================
async function setupDownload(page) {
  const downloadPath = path.resolve(__dirname, "../downloads");

  if (!fs.existsSync(downloadPath)) {
    fs.mkdirSync(downloadPath, { recursive: true });
  }

  const client = await page.createCDPSession();

  await client.send("Page.setDownloadBehavior", {
    behavior: "allow",
    downloadPath: downloadPath,
  });

  console.log("✅ Download path set:", downloadPath);
}

// ===============================
// 2️⃣ Click download button
// ===============================
async function clickDownload(page) {
  await page.waitForFunction(() =>
    [...document.querySelectorAll("button")]
      .some(btn => btn.textContent?.trim().includes("Download"))
  );

  const buttons = await page.$$("button");

  for (const btn of buttons) {
    const text = await btn.evaluate(el => el.textContent.trim());
    if (text.includes("Download")) {
      await btn.click();
      console.log("✅ Main Download button clicked");
      break;
    }
  }

  await new Promise(resolve => setTimeout(resolve, 1000));

  await page.waitForFunction(() =>
    [...document.querySelectorAll("a, button, li, span")]
      .some(el => el.textContent?.trim().includes("Download dataset as zip"))
  );

  const elements = await page.$$("a, button, li, span");

  let zipClicked = false;

  for (const el of elements) {
    const text = await el.evaluate(node => node.textContent.trim());

    if (text.includes("Download dataset as zip")) {
      await el.click();
      console.log("✅ Zip download option clicked");
      zipClicked = true;
      break;
    }
  }

  if (!zipClicked) {
    throw new Error("❌ Zip download option not found");
  }
}

// ===============================
// 3️⃣ Wait for file download
// ===============================
async function waitForDownload() {
  const downloadDir = path.resolve(__dirname, "../downloads");

  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error("❌ Download timed out after 60s"));
    }, 60000);

    const interval = setInterval(() => {
      const files = fs.readdirSync(downloadDir);

      if (files.some(f => f.endsWith(".crdownload"))) {
        console.log("📥 Download in progress...");
      }

      const zipFile = files.find(
        f => f.endsWith(".zip") && !f.endsWith(".crdownload")
      );

      if (zipFile) {
        clearInterval(interval);
        clearTimeout(timeout);
        console.log("✅ Download complete:", zipFile);
        resolve(path.join(downloadDir, zipFile));
      }
    }, 1000);
  });
}

// ===============================
// 4️⃣ Extract ZIP & Convert to CSV
// ===============================
async function extractAndConvert(zipPath) {
  const extractDir = zipPath.replace(".zip", "");

  if (!fs.existsSync(extractDir)) {
    fs.mkdirSync(extractDir, { recursive: true });
  }

  // 🔹 Extract ZIP
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(extractDir, true);
  console.log("✅ ZIP extracted to:", extractDir);

  const files = fs.readdirSync(extractDir);

  for (const file of files) {
    const fullPath = path.join(extractDir, file);

    // 🔹 JSON → CSV
    if (file.endsWith(".json")) {
      const jsonData = JSON.parse(fs.readFileSync(fullPath, "utf-8"));

      const parser = new Parser();
      const csv = parser.parse(jsonData);

      const csvPath = fullPath.replace(".json", ".csv");
      fs.writeFileSync(csvPath, csv);

      console.log("✅ JSON converted to CSV:", csvPath);
      return csvPath;
    }

    // 🔹 Excel → CSV
    if (file.endsWith(".xlsx") || file.endsWith(".xls")) {
      const workbook = xlsx.readFile(fullPath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const csv = xlsx.utils.sheet_to_csv(sheet);

      const csvPath = fullPath.replace(/\.(xlsx|xls)/, ".csv");
      fs.writeFileSync(csvPath, csv);

      console.log("✅ Excel converted to CSV:", csvPath);
      return csvPath;
    }

    // 🔹 Already CSV
    if (file.endsWith(".csv")) {
      console.log("✅ CSV file found:", fullPath);
      return fullPath;
    }
  }

  throw new Error("❌ No convertible file found inside ZIP");
}

module.exports = {
  setupDownload,
  clickDownload,
  waitForDownload,
  extractAndConvert,
};
