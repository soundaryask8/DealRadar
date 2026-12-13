const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router=express.Router();
const {getOffers, createOffer, searchOffers, getOfferById, updateOffer, deleteOffer}= require("../controllers/offerController");
const {validateOffer} = require("../middleware/validateOffer");
const {validateOfferUpdate} = require("../middleware/validateOfferUpdate");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", getOffers);
router.post("/", authMiddleware,adminMiddleware, validateOffer,createOffer);
router.get("/search",searchOffers);
router.get("/:id", getOfferById);
router.patch("/:id",authMiddleware, adminMiddleware, validateOfferUpdate,updateOffer);
router.delete("/:id",authMiddleware,adminMiddleware, deleteOffer);

module.exports=router;