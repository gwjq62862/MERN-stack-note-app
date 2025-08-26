import express from 'express'
import router from '../src/routes/Router.js'
import { mongoConnect } from './config/db.js'
import dotenv from'dotenv'
import rateLimiter from './middleware/ratelimter.js'
import cors from 'cors'
dotenv.config()
const app=express()
//middleware
app.use(cors({
    origin:"http://localhost:5173",
}))
app.use(express.json())
app.use(rateLimiter)
app.use('/api/notes',router)

mongoConnect().then(()=>{
 const PORT=process.env.PORT||5000
app.listen(PORT,console.log('your server is runnin on the port',PORT))
})
 


