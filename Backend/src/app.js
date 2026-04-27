const express = require("express")
const postModel = require("./models/post.model")
const uploadFile = require('./services/storage.service')
const multer = require('multer')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors())
const upload = multer({storage: multer.memoryStorage()})



app.post("/create-post", upload.single("image"), async (req,res)=>{
    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    return res.status(201).json({
        message: "Post created Successfully",
        post:post
    })   
})

app.get("/posts", async (req,res)=>{
    const posts = await postModel.find()

    return res.status(201).json({
        message:"Posts fetched Successfully",
        post:posts
    })
})



module.exports = app