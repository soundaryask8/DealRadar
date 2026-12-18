
require("dotenv").config();

const {
    getOffersFromAccessibleCampaigns
} = require("./services/cuelinksService");

async function testMatchedOffers() {
    try {
        const offers = await getOffersFromAccessibleCampaigns();

        console.log("\nFirst 5 matched offers:");

        console.log(
            JSON.stringify(offers.slice(0, 5), null, 2)
        );

    } catch (error) {
        console.error("Matching failed:", error.message);
    }
}

testMatchedOffers();
