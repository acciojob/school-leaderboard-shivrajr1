const { db } = require("./app");
const Leaderboard = require("./model");
const { data } = require("./data");

module.exports.refreshData = async () => {
  await Leaderboard.deleteMany({});
  // console.log(connection)
  await Leaderboard.insertMany(data);
  console.log("Data refreshed..");
};
// refreshAll();
