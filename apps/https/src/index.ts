import express from "express"
const app = express()
import {prisma} from "db/prisma"

app.get('/',async (req,res)=>{
    res.status(200).json({msg : "site working"})
})
app.get('/users',async (req,res)=>{

  const user = await prisma.user.findMany()
    res.status(200).json({msg : "Users are",user})
})


app.listen(3001)