
require("dotenv").config();

const {
    getOffersFromAccessibleCampaigns
} = require("./services/cuelinksService");

const {
    mapCuelinksOffer
} = require("./services/cuelinksMapper");

const {
    createOffer
} = require("./services/offerService");


async function testSaveOneOffer() {
    try {
        console.log("Fetching accessible offers...\n");

        const rawOffers = await getOffersFromAccessibleCampaigns();

        // Find the first offer that our mapper supports
        const rawOffer = rawOffers.find(
            (offer) => mapCuelinksOffer(offer) !== null
        );

        if (!rawOffer) {
            console.log("No suitable offer found.");
            return;
        }

        // Convert it into DealRadar format
        const mappedOffer = mapCuelinksOffer(rawOffer);

        console.log("Offer selected:");
        console.log(JSON.stringify(mappedOffer, null, 2));

        // Save one offer to Firestore
        const savedId = await createOffer(mappedOffer);

        console.log("\nOffer saved successfully!");
        console.log("Firestore document ID:", savedId);

    } catch (error) {
        if (
            error.code === 6 ||
            error.code === "already-exists"
        ) {
            console.log("\nThis offer already exists in Firestore.");
        } else {
            console.error("\nSave failed:", error.message);
        }
    }
}

testSaveOneOffer();
