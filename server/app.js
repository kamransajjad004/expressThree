import express from "express"
import dotenv from "dotenv"
dotenv.config()

let app = express()
let PORT = process.env.PORT

app.get("/",(req,res) => {
    try {
        res.status(200).json({msg: "HELLO CFI"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: error})
    }
})
app.get("/class",(req,res) => {
    try {
      res.status(200).json({msg:"hello cfi class"})
    } catch (error) {
       res.status(500).json({msg: error})
    }
})
app.listen(PORT,()=> {
    console.log(`Server Chalu hogaya http://localhost:${PORT}`);
})