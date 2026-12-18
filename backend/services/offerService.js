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


async function saveCuelinksOffer(newOffer) {
    // Check whether this Cuelinks offer was already saved
    const snapshot = await db.collection("offers")
        .where("sourceOfferId", "==", String(newOffer.sourceOfferId))
        .limit(10)
        .get();

    const existingOffer = snapshot.docs.find(
        (doc) => doc.data().source === "Cuelinks"
    );

    if (existingOffer) {
        return {
            id: existingOffer.id,
            created: false
        };
    }

    // Save only if it does not already exist
    const id = await createOffer(newOffer);

    return {
        id,
        created: true
    };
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
    saveCuelinksOffer,
    getOfferById,
    searchOffersByCategory,
    updateOffer,
    deleteOffer
};