
async function goToDataset(page) {
  await page.goto("https://www.kaggle.com/datasets", {
    waitUntil: "networkidle2",
  });

  // Wait until dataset cards are visible
  await page.waitForSelector("a", { visible: true });

  // Click dataset by exact text
  await page.evaluate(() => {
    const links = [...document.querySelectorAll("a")];

    const datasetLink = links.find(link =>
      link.innerText.trim().includes("Students Performance in Exams")
    );

    if (datasetLink) {
      datasetLink.click();
    } else {
      throw new Error("Dataset not found");
    }
  });

  await page.waitForNavigation({ waitUntil: "networkidle2" });

  console.log("Dataset page opened");
}


module.exports = goToDataset;
