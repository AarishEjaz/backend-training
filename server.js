require('dotenv').config();
const express = require("express")
const connectDB = require("./db/connect")
const firstRoute = require('./routes/firstRoute')


const server = express()
server.use(express.json())

connectDB()
console.log(`Database connected successfully`)

server.use('/api',firstRoute)


server.listen(3000,()=>{
    console.log("server is listening on port 3000")

})
