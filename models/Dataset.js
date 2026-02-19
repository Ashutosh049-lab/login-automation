
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Dataset = sequelize.define("Dataset", {
  gender: {
    type: DataTypes.STRING,
  },
  raceEthnicity: {
    type: DataTypes.STRING,
  },
  parentalLevelOfEducation: {
    type: DataTypes.STRING,
  },
  lunch: {
    type: DataTypes.STRING,
  },
  testPreparationCourse: {
    type: DataTypes.STRING,
  },
  mathScore: {
    type: DataTypes.INTEGER,
  },
  readingScore: {
    type: DataTypes.INTEGER,
  },
  writingScore: {
    type: DataTypes.INTEGER,
  }
}, {
  tableName: "datasets",
  timestamps: false
});

module.exports = Dataset;
