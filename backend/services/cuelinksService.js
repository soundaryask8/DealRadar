
const CUELINKS_BASE_URL =
    "https://developers.cuelinks.com/pub_api/v3";

const CATEGORY_IDS = [1, 8]; // Fashion, Health & Beauty
const INDIA_COUNTRY_ID = 252;
const PER_PAGE = 500;

async function fetchCampaignPage(page = 1) {
    const apiKey = process.env.CUELINKS_API_KEY;

    if (!apiKey) {
        throw new Error("CUELINKS_API_KEY is not configured");
    }

    const url = new URL(`${CUELINKS_BASE_URL}/campaigns`);

    url.searchParams.set("country_id", INDIA_COUNTRY_ID);
    url.searchParams.set("page", page);
    url.searchParams.set("per_page", PER_PAGE);

    CATEGORY_IDS.forEach((id) => {
        url.searchParams.append("category_ids[]", id);
    });

    const response = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Token ${apiKey}`,
            Accept: "application/json"
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            `Cuelinks API error (${response.status}): ${
                result.message || JSON.stringify(result)
            }`
        );
    }

    return result;
}

async function getAllEligibleCampaigns() {
    const campaigns = [];
    let page = 1;

    while (true) {
        const result = await fetchCampaignPage(page);

        campaigns.push(...(result.data || []));

        console.log(
            `Fetched campaign page ${page}: ${
                result.data?.length || 0
            } campaigns`
        );

        if (!result.meta?.next_page) {
            break;
        }

        page = result.meta.next_page;
    }

    // Remove duplicate campaigns returned under multiple categories
    const uniqueCampaigns = [
        ...new Map(
            campaigns.map((campaign) => [campaign.id, campaign])
        ).values()
    ];

    return uniqueCampaigns;
}


/* =====================================================
   3. FILTER CAMPAIGNS BY ACCESS STATUS
===================================================== */

async function getAccessibleCampaigns() {
    // First, collect all matching campaigns
    const campaigns = await getAllEligibleCampaigns();

    // Keep campaigns that are currently open
    const accessibleCampaigns = campaigns.filter(
        (campaign) => campaign.access_status === "open"
    );

    // Display a summary
    console.log("\nCampaign Access Summary:");
    console.log("Total campaigns:", campaigns.length);
    console.log("Accessible campaigns:", accessibleCampaigns.length);
    console.log(
        "Campaigns requiring access:",
        campaigns.length - accessibleCampaigns.length
    );

    return accessibleCampaigns;
}



 const OFFERS_PER_PAGE = 30;
async function fetchOfferPage(page = 1) {
    const apiKey = process.env.CUELINKS_API_KEY;

    if (!apiKey) {
        throw new Error("CUELINKS_API_KEY is not configured");
    }

    const url = new URL(`${CUELINKS_BASE_URL}/offers`);

    CATEGORY_IDS.forEach((id) => {
        url.searchParams.append("category_ids[]", id);
    });

    url.searchParams.set("page", page);
    url.searchParams.set("per_page", OFFERS_PER_PAGE);
    url.searchParams.set(
        "valid_on",
        new Date().toISOString().slice(0, 10)
    );

    const response = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Token ${apiKey}`,
            Accept: "application/json"
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            `Cuelinks Offers API error (${response.status}): ${
                result.message || JSON.stringify(result)
            }`
        );
    }

    return result;
}

async function getAllOffers() {
    const offers = [];
    let page = 1;

    while (true) {
        const result = await fetchOfferPage(page);

        offers.push(...(result.data || []));

        console.log(
            `Fetched offer page ${page}: ${
                result.data?.length || 0
            } offers`
        );

        if (!result.meta?.next_page) {
            break;
        }

        page = result.meta.next_page;
    }

    return offers;
}


/* =====================================================
   5. GET OFFERS FROM ACCESSIBLE CAMPAIGNS
===================================================== */

async function getOffersFromAccessibleCampaigns() {

    // Fetch accessible campaigns
    const campaigns = await getAccessibleCampaigns();

    // Fetch all matching offers
    const offers = await getAllOffers();

    // Collect accessible campaign IDs
    const accessibleCampaignIds = new Set(
        campaigns.map((campaign) => String(campaign.id))
    );

    // Keep only offers belonging to accessible campaigns
    const accessibleOffers = offers.filter((offer) =>
        accessibleCampaignIds.has(String(offer.campaign_id))
    );

    console.log("\nOffer Matching Summary:");
    console.log("Accessible campaigns:", campaigns.length);
    console.log("All offers fetched:", offers.length);
    console.log("Offers from accessible campaigns:", accessibleOffers.length);

    return accessibleOffers;
}


module.exports = {
    fetchCampaignPage,
    getAllEligibleCampaigns,
    getAccessibleCampaigns,
    fetchOfferPage,
    getAllOffers,
    getOffersFromAccessibleCampaigns
};