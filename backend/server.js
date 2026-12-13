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


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
