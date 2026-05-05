import  express from "express"
import dotenv from "dotenv"
import helmet from "helmet"
import cors from "cors"
import connectdb from "./config/db.js" 
import authRouters  from "./routers/auth.router.js"
dotenv.config()
let app = express()
app.use(helmet())
app.use(cors())
let version = process.env.DEV
let port = process.env.PORT||8000
app.get("/", (req,res)=>{
    res.send("<h1> todo server is runnning</h1>")

})
connectdb()


app.use('/${version}/user',authRouters)

app.listen(port, async()=>{
    console.log(`http://localhost:${port}/${version}/user`);
    console.log("server connect")
})