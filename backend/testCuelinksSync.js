
require("dotenv").config();

const {
    syncCuelinksOffers
} = require("./services/cuelinksSyncService");


async function testSync() {
    try {

        // DRY RUN: No Firestore writes
        const result = await syncCuelinksOffers({
            dryRun: false
        });

        console.log("\nOffer Preview:");

        console.log(
            JSON.stringify(result.preview, null, 2)
        );

        console.log("\nFinal Summary:");
        console.log(result.summary);

    } catch (error) {
        console.error("Sync failed:", error.message);
    }
}

testSync();
