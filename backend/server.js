const express = require("express");
const cors= require("cors");
const offerRoutes=require("./routes/offerRoutes");
const errorMiddleware=require("./middleware/errorMiddleware");
const app=express();
const wishlistRoutes = require("./routes/wishlistRoutes");

app.use(cors());
app.use(express.json());
app.use("/offers", offerRoutes);
app.use("/wishlist", wishlistRoutes);

app.get("/", (req,res)=>{
    res.send("Welcome to DealRadar Backend!");
});

app.use(errorMiddleware);


app.listen(5000, ()=>{
    console.log("servre is running on port 5000");
});
