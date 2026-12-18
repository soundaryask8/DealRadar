
require("dotenv").config();

const {
    getAccessibleCampaigns
} = require("./services/cuelinksService");

async function testAccessibleCampaigns() {
    try {
        console.log("Checking accessible campaigns...\n");

        const campaigns = await getAccessibleCampaigns();

        console.log("\nAccessible Campaign Details:");

        console.log(
            JSON.stringify(
                campaigns.slice(0, 10).map((campaign) => ({
                    id: campaign.id,
                    name: campaign.name,
                    access_status: campaign.access_status
                })),
                null,
                2
            )
        );

    } catch (error) {
        console.error("Campaign test failed:", error.message);
    }
}

testAccessibleCampaigns();
