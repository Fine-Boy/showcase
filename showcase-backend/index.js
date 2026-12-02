import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import contactRoute from "./routes/contact.router.js"
import authRoute from "./routes/auth.route.js"
import userRoute from "./routes/user.route.js"
import analyticsRoute from "./routes/analytics.routes.js"
import cors from "cors"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001


app.use(express.json())
app.use(cors({origin: ["http://localhost:5173"]}))
app.get("/", (req, res)=> {
    res.send("Welcome")
})
app.use("/api/contact", contactRoute)
app.use("/api/auth", authRoute)
app.use('/api/user', userRoute)
app.use('/api/user/analytics', analyticsRoute)


const start = async() => {
    await mongoose.connect(process.env.MONGO_URI)

    console.log("conneted to MongoDB");
    app.listen(PORT, ()=> {
        console.log(`Server is running on ${PORT}`);
        
    })
    

}

start()