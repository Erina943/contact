const express = require("express");
const app = express();

require("dotenv").config();
const port = process.env.PORT;

app.use(express.json());

const contact = require("./routes/contact");
app.use("/contact", contact);

const user = require("./routes/user");
app.use("/user", user);

const connectDB = require("./config/dbConnection");
connectDB();

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/about", (req, res) => {
  res.send("About page!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
