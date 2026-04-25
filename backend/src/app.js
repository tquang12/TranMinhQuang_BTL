const express = require("express");
const cors = require("cors");
const routes = require("./routes/web.js");
const connectDB = require("./config/index.js");

const app = express();

app.use(cors());
app.use(express.json());
connectDB();
// Gắn tất cả routes
app.use("/", routes);

module.exports = app;
