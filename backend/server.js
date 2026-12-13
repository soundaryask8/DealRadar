const express = require("express");
const cors= require("cors");
const offerRoutes=require("./routes/offerRoutes");
const errorMiddleware=require("./middleware/errorMiddleware");
const app=express();
const wishlistRoutes = require("./routes/wishlistRoutes");



const allowedOrigins = [
    "http://localhost:5173",
    "https://deal-radar-bice.vercel.app"
];

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`CORS blocked origin: ${origin}`));
        }
    },
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));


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
