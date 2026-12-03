import express from "express"
import cors from "cors"
import 'dotenv/config'
import connectDB from "./src/config/db.js"


const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT


 const startServer = async () =>{
  try{
    await connectDB()
    app.listen(port,(req,res)=>{
      console.log('server running')
    })
  }
  catch(error){
    console.log(error)
  }
 }
 startServer()
app.get('/', (req, res) => {
  res.send("Hello server")
})

