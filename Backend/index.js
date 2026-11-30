import express from "express"
import cors from "cors"
import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from "./src/config/db"

const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT

const users = [
  {
    id: 1,
    name: "Tonoy Mazumder",
    email: "tonoy@example.com",
    age: 21,
    role: "admin",
    isActive: true,
  },
  {
    id: 2,
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    age: 24,
    role: "user",
    isActive: true,
  },
  {
    id: 3,
    name: "Sakib Hasan",
    email: "sakib@example.com",
    age: 22,
    role: "user",
    isActive: false,
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    age: 23,
    role: "moderator",
    isActive: true,
  },
  {
    id: 5,
    name: "Fahim Hossain",
    email: "fahim@example.com",
    age: 25,
    role: "user",
    isActive: true,
  },
];

  connectDB.then(() => {
    console.log('MongoDB connected')
    app.listen(port, () => {
      console.log("my server is running")
    });

  })
  .catch((err) => {
    console.log('MongoDB connection error:', err)
  })
app.get('/', (req, res) => {
  res.send("Hello server")
})

app.get('/about', (req, res) => {
  res.send("mern stack developer")
})

app.get('/users', (req, res) => {
  res.json(users)
})
