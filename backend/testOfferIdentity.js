const { generateOfferKey } = require("./utils/offerIdentity");

const offer1 = {
    brand: "Nykaa",
    title: "20% OFF on Makeup",
    platform: "Nykaa",
    sourceUrl: "https://nykaa.com/offer"
};

const offer2 = {
    brand: "  nykaa ",
    title: "20% off   on makeup",
    platform: "Nykaa",
    sourceUrl: "https://nykaa.com/offer"
};

const key1 = generateOfferKey(offer1);
const key2 = generateOfferKey(offer2);

console.log("Key 1:", key1);
console.log("Key 2:", key2);

console.log("Are they duplicates?", key1 === key2);