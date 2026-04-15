const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const indexRoute = require("./routes/indexRoute");

app.use(express.json());
dotenv.config({ quiet: true });
connectDB();

app.use("/api", indexRoute);

app.listen(process.env.PORT, (err) => {
  if (err) console.log("Error in server connection...");
});
