require("dotenv").config();

const { getAllOffers } = require("./services/cuelinksService");

async function testAllOffers() {
    try {
        const offers = await getAllOffers();

        console.log("\nTotal offers fetched:", offers.length);

        console.log("\nFirst 3 offers:");
        console.log(JSON.stringify(offers.slice(0, 3), null, 2));

    } catch (error) {
        console.error("Offer fetching failed:", error.message);
    }
}

testAllOffers();