const {db} = require("../config/firebase");

async function getAllOffers() {
    const snapshot = await db.collection("offers").get();

    const offers = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }));

    return offers;
}

const { generateOfferKey } = require("../utils/offerIdentity");

async function createOffer(newOffer) {
    const offerKey = generateOfferKey(newOffer);

    const offerRef = db.collection("offers").doc(offerKey);

    await offerRef.create(newOffer);

    return offerKey;
}
async function getOfferById(id) {
    const doc = await db.collection("offers").doc(id).get();

    if (!doc.exists) {
        return null;
    }

    return {
        id: doc.id,
        ...doc.data()
    };
}

async function searchOffersByCategory(category) {
    const snapshot = await db.collection("offers")
        .where("category", "==", category)
        .get();

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }));
}

async function updateOffer(id, updates) {
    const offerRef = db.collection("offers").doc(id);

    const doc = await offerRef.get();

    if (!doc.exists) {
        return false;
    }

    await offerRef.update(updates);

    return true;
}
async function deleteOffer(id) {
    const offerRef = db.collection("offers").doc(id);

    const doc = await offerRef.get();

    if (!doc.exists) {
        return false;
    }

    await offerRef.delete();

    return true;
}


module.exports = {
    getAllOffers,
    createOffer,
    getOfferById,
    searchOffersByCategory,
    updateOffer,
    deleteOffer
};