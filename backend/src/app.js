const express = require("express");
const cors = require("cors");

const mstRoutes = require("./routes/mstRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/mst", mstRoutes);

app.get("/", (req, res) => {
    res.send("MST Backend is running");
});

module.exports = app;
