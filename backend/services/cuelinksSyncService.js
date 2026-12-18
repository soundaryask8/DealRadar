
const {
    getOffersFromAccessibleCampaigns
} = require("./cuelinksService");

const {
    mapCuelinksOffer
} = require("./cuelinksMapper");

const {
    saveCuelinksOffer
} = require("./offerService");


async function syncCuelinksOffers({ dryRun = true } = {}) {

    console.log("\nStarting Cuelinks offer sync...\n");

    // 1. Fetch offers from accessible campaigns
    const rawOffers = await getOffersFromAccessibleCampaigns();

    const summary = {
        fetched: rawOffers.length,
        mapped: 0,
        saved: 0,
        skipped: 0,
        failed: 0,
        dryRun
    };

    const preview = [];

    // 2. Map and process each offer
    for (const rawOffer of rawOffers) {

        const mappedOffer = mapCuelinksOffer(rawOffer);

        if (!mappedOffer) {
            summary.skipped++;
            continue;
        }

        summary.mapped++;

        if (preview.length < 3) {
            preview.push(mappedOffer);
        }

        // 3. Stop here during dry run
        if (dryRun) {
            continue;
        }

        // 4. Save to Firestore
        try {
            const result = await saveCuelinksOffer(mappedOffer);

            if (result.created) {
                summary.saved++;
            } else {
                summary.skipped++;
            }

        } catch (error) {

    if (
        error.code === 6 ||
        error.code === "already-exists"
    ) {
        summary.skipped++;

        console.log(
            `Skipping existing offer: ${rawOffer.id}`
        );

    } else {
        summary.failed++;

        console.error(
            `Failed to save offer ${rawOffer.id}:`,
            error.message
        );
    }
}
    }

    console.log("\nCuelinks Sync Summary:");
    console.log(summary);

    return {
        summary,
        preview
    };
}


module.exports = {
    syncCuelinksOffers
};
