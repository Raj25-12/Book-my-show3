const express = require("express");
const app = express();
const connectDB = require('./dbConnection')
const cors = require("cors");

app.use(cors());
//Middleware for parsing Json
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const startServer = async () => {
  try {
    //Connecting to Database
    await connectDB();
    // creating an api and seperating it.
    app.use("/api", require("./routes"));

    app.listen(8080, () => {
      console.log("App listening to port 8080");
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
