
const { db } = require("../config/firebase");


async function getWishlist(req, res, next) {
    try {
        const userId = req.user.uid;

        const snapshot = await db
            .collection("users")
            .doc(userId)
            .collection("wishlist")
            .get();

        const wishlist = await Promise.all(
            snapshot.docs.map(async (doc) => {
                const offerDoc = await db
                    .collection("offers")
                    .doc(doc.id)
                    .get();

                if (!offerDoc.exists) {
                    return null;
                }

                return {
                    id: offerDoc.id,
                    ...offerDoc.data(),
                    addedAt: doc.data().addedAt
                };
            })
        );

        res.status(200).json(
            wishlist.filter((offer) => offer !== null)
        );

    } catch (error) {
        next(error);
    }
}


async function addToWishlist(req, res, next) {
    try {
        const userId = req.user.uid;
        const offerId = req.body.offerId;

        if (!offerId) {
            return res.status(400).json({
                message: "Offer ID is required"
            });
        }

        // Check whether the offer exists
        const offerDoc = await db
            .collection("offers")
            .doc(offerId)
            .get();

        if (!offerDoc.exists) {
            return res.status(404).json({
                message: "Offer not found"
            });
        }

        const wishlistRef = db
            .collection("users")
            .doc(userId)
            .collection("wishlist")
            .doc(offerId);

        // Save the offer in the user's wishlist
        await wishlistRef.set({
            offerId: offerId,
            addedAt: new Date()
        });

        res.status(201).json({
            message: "Offer added to wishlist"
        });

    } catch (error) {
        next(error);
    }
}



async function removeFromWishlist(req, res, next) {
    try {
        const userId = req.user.uid;
        const offerId = req.params.offerId;

        const wishlistRef = db
            .collection("users")
            .doc(userId)
            .collection("wishlist")
            .doc(offerId);

        const wishlistDoc = await wishlistRef.get();

        if (!wishlistDoc.exists) {
            return res.status(404).json({
                message: "Offer not found in wishlist"
            });
        }

        await wishlistRef.delete();

        res.status(200).json({
            message: "Offer removed from wishlist"
        });

    } catch (error) {
        next(error);
    }
}


module.exports = {
    getWishlist,
    addToWishlist,
    removeFromWishlist
};