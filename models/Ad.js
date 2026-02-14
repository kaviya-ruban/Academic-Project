// import mongoose from "mongoose";

// const adSchema = new mongoose.Schema({
//   image: { type: String, required: true },   
//   link: { type: String, required: true },    
//   title: { type: String },                   
//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("Ad", adSchema);


const mongoose = require("mongoose");

const adSchema = new mongoose.Schema({
  image: { type: String, },
  link: { type: String, required: true },
  title: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Ad = mongoose.model("Ad", adSchema);

module.exports = Ad;   

