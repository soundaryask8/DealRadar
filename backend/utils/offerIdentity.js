
const crypto = require("crypto");

// Make text consistent before comparing it
function normalizeText(value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}

// Generate a unique identity for an offer
function generateOfferKey(offer) {
    const identity = [
        normalizeText(offer.brand),
        normalizeText(offer.title),
        normalizeText(offer.platform),
        offer.sourceUrl.trim().toLowerCase()
    ].join("|");

    return crypto
        .createHash("sha256")
        .update(identity)
        .digest("hex");
}

module.exports = { generateOfferKey };
