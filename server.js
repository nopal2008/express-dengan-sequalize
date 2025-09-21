const express = require("express");
const dotenv = require("dotenv");
const userRoutes = require("./routes/users");

dotenv.config();

const app = express();
app.use(express.json());

// route user
app.use("/auth", userRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
