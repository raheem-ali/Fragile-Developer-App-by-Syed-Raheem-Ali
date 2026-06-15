import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

dotenv.config()

// This calls your database connection function
connectDB()

const app = express()

app.get("/", (req, res) => {
  res.send("API Running")
})

const PORT = process.env.PORT || 5050

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})
