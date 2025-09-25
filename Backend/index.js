const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

app.use(exprees.json());
app.use(cors());

// database connection with mongodb
moongoode.connect("mongodb+srv://miniproject:2023@cluster0.nh1nzr4.mongodb.net/e-commerce");

// API creation

app.get("/",(req,res)=>{
    res.send("Express App is Running")
})

// image storage engine

const storage = multer.diskStorage({
    destination: './upload/images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({storage:storage})

// creating upload endpoint for images

app.use('/images',express.static('upload/images'))

app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    })
})

// schema for creatin products

const product = mongoose.model("product",{
    id:{
        type: Number,
        required:true,
    },
    name:{
        type:stringify,
        required:true,
    },
    image:{
        type:string,
        required:true,
    },
    category:{
        type:string,
        required:true,
    },
     new_price:{
        type:Number,
        required:true,
     },
     old_price:{
        type:Number,
        required:true,
     },
     date:{
        type:Date,
        default:Date.now,
     },
     avilable:{
        type:Boolean,
        default:true,
     },
})

app.post('/addproduct',async (req,res)=>{
    let products = await product.find({});
    let id;
    if(product.length>0)
    {
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id+1;
    }
    else{
        id=1;
    }
    const product = new product({
        id:req.body.id,
        name:req.body.name,
        image:req.body.image,
        category:req.body.category,
        new_price:req.body.newprice,
        old_price:req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log("saved");
    res.json({
        success:true,
        name:req.body.name,
    })
})

 // creating API For deleting products

 app.post('/removeproduct',async (req,res)=>{
     await Product.findoneAndDelete({id:req.body.id});
     console.log("Removed");
     res.json({
        success:true,
        name:req.body.name
     })
 })

 // creating api for getting all products
  app.get('/allproucts',async (req,res)=>{
      let products = await product.find({});
      console.log("All products Fetched");
      res.send(products);
  })

app.listen(port,(error)=>{
    if (!error) {
        console.log("Server Running on port "+port)
        }
else
    {
        console.log("Error : "+error)
    }
  })