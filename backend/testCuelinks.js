
require("dotenv").config();

const API_URL = "https://developers.cuelinks.com/pub_api/v3";

async function testOffers() {
    try {
        const url = new URL(`${API_URL}/offers`);

        url.searchParams.set("campaign_id", "13566");
        url.searchParams.set("page", "1");
        url.searchParams.set("per_page", "5");

        // Today's date in YYYY-MM-DD format
        url.searchParams.set(
            "valid_on",
            new Date().toISOString().slice(0, 10)
        );

        const response = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Token ${process.env.CUELINKS_API_KEY}`,
                Accept: "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                `Cuelinks error ${response.status}: ${
                    JSON.stringify(result)
                }`
            );
        }

        console.log("\nAMIRO offers:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Offer test failed:", error.message);
    }
}

testOffers();
