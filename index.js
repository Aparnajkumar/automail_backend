require("dotenv").config()

const express=require("express")

const cors=require("cors")

const routes=require("./routes")


const mailserver=express()

mailserver.use(cors())

mailserver.use(express.json())

 mailserver.use('/api/emails', routes);
// mailserver.use(routes)

const PORT = process.env.PORT || 4000;


mailserver.listen(PORT,()=>{
    console.log(`Server running successfully at port ${PORT}`);
    
})