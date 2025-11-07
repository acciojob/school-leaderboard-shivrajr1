const express = require("express");
const app = express();
const {refreshData}=require('./createDatabase')

const config = require("./config.json");

//== connect to database
const mongoURI =
  config.MONGODB_URI || "mongodb://localhost:27017" + "/newsFeed";

let mongoose = require("mongoose");
const Leaderboard = require("./model");

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", (err) => console.log(err));
db.once("open", () => {console.log("connected to database");refreshData()});

const onePageArticleCount = 20;

// Parse JSON bodies (as sent by API clients)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("hello world!");
});

// your code here!
app.get('/topRankings',async(req,res)=>{
  let {limit , offset}=req.query;
  try{
  let data=await Leaderboard.find({}).skip(offset).limit(limit)
  res.send(data)
  }catch(err){
    console.log(err)
    res.send("something went wrong")
  }
})
// ==end==

module.exports = { app, db };
