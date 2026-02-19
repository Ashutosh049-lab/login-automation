
const fs = require("fs");
const csv = require("csv-parser");
const Dataset = require("../models/Dataset");

async function insertCsvToDatabase(csvPath) {
  const results = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on("data", (row) => {
        results.push({
          gender: row["gender"],
          raceEthnicity: row["race/ethnicity"],
          parentalLevelOfEducation: row["parental level of education"],
          lunch: row["lunch"],
          testPreparationCourse: row["test preparation course"],
          mathScore: parseInt(row["math score"]),
          readingScore: parseInt(row["reading score"]),
          writingScore: parseInt(row["writing score"]),
        });
      })
      .on("end", async () => {
        try {
          await Dataset.bulkCreate(results);
          console.log(`✅ Inserted ${results.length} rows into database`);
          resolve();
        } catch (err) {
          reject(err);
        }
      })
      .on("error", reject);
  });
}

module.exports = insertCsvToDatabase;
