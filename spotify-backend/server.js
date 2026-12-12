require('dotenv').config();
const app = require("./src/app")
const connectDB = require("./src/db/db.js")

connectDB()

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Soundify Backend is running!",
    timestamp: new Date().toISOString()
  });
});

app.listen(3000,() => {
    console.log("server is runnning on port 3000")
})
