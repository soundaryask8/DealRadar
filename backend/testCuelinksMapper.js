
const { mapCuelinksOffer } = require("./services/cuelinksMapper");

const sampleOffer = {
    id: 133972,
    title: "Unbeatable End Of Season Sale",
    description: "Enjoy up to 50% off on footwear.",
    coupon_code: "WELCOME10",
    offer_type: "coupon",
    campaign_id: 35231,
    campaign_name: "Lotto Sport",

    categories: [
        { id: 1, name: "Fashion" },
        { id: 18, name: "Entertainment" }
    ],

    tracking_url: "https://example.com/tracking",
    status: "live",
    start_date: "2026-12-16",
    end_date: "2026-12-31",

    original_price: null,
    discount_price: null,
    percent_off: null,
    shipping_charge: null
};

const mappedOffer = mapCuelinksOffer(sampleOffer);

console.log("Mapped DealRadar Offer:");
console.log(JSON.stringify(mappedOffer, null, 2));
