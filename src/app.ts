import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import router from "./routes/book.routes"

const app = express()

app.use(express.json())
app.use(cors())
app.use(helmet())
app.use(morgan("dev"))
app.use('/books',router);
app.get("/", (req, res) => {
  res.json({ message: "Book Management API is running 🚀" })
})

export default app
