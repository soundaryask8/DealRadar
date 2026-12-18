const offerService = require("../services/offerService");

async function getOffers(req, res, next) {
    try {
        const offers = await offerService.getAllOffers();

        res.json(offers);

    } catch (error) {
       next(error);
    }
}


async function createOffer(req, res,next) {
    try {
        const newOffer = req.body;

        const offerId = await offerService.createOffer(newOffer);

        res.status(201).json({
            message: "Offer created successfully!",
            id: offerId
        });

    } catch (error) {
        if (error.code === 6 || error.code === "already-exists") {
            error.statusCode = 409;
        }

       next(error);
       
    }
}

async function searchOffers(req, res) {
    try {
        const category = req.query.category;

        const offers = await offerService.searchOffersByCategory(category);

        res.status(200).json(offers);

    } catch (error) {
        next(error);
    }
}


async function getOfferById(req, res, next) {
    try {
        const id = req.params.id;

        const offer = await offerService.getOfferById(id);

        if (!offer) {
            const error=new Error("offer not found");
            error.statusCode=404;
            return next(error);
           
        }

        res.status(200).json(offer);

    } catch (error) {
       next(error);
    }
}

async function updateOffer(req, res,next) {
    try {
        const id = req.params.id;
        const updates = req.body;

        const updated = await offerService.updateOffer(id, updates);

        if (!updated) {
             const error = new Error("Offer not found");
            error.statusCode=404;
           return next(error);        }

        res.status(200).json({
            message: "Offer updated successfully!"
        });

    } catch (error) {
       next(error);
    }
}

async function deleteOffer(req, res,next) {
    try {
        const id = req.params.id;

        const deleted = await offerService.deleteOffer(id);

        if (!deleted) {
           const error = new Error("offer not found");
           error.statusCode=404;
           return next(error);
        }

        res.status(200).json({
            message: "Offer deleted successfully!"
        });

    } catch (error) {
        next(error);
       
    }
}


module.exports={
    getOffers,
    createOffer,
    searchOffers,
    getOfferById,
    updateOffer,
    deleteOffer
};