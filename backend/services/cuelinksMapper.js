
function mapCuelinksOffer(offer) {
    const categories = offer.categories || [];

    const hasFashion = categories.some(
        (category) => Number(category.id) === 1
    );

    const hasBeauty = categories.some(
        (category) => Number(category.id) === 8
    );

    if (!hasFashion && !hasBeauty) {
        return null;
    }

    const category = hasFashion ? "Fashion" : "Beauty";

    // Preserve the promotional wording from Cuelinks
displayDiscount: offer.percent_off != null
    ? `${offer.percent_off}% OFF`
    : offer.description || offer.title || "Special Offer",

    return {
        brand: offer.campaign_name,
        title: offer.title,
        description: offer.description || "",

        category,
        sourceUrl: offer.tracking_url,
        platform: "Cuelinks",

        // Numerical discount, if Cuelinks provides one
        discount: offer.percent_off ?? null,

        // Exact promotional wording for display
        displayDiscount,

        couponCode: offer.coupon_code || null,
        offerType: offer.offer_type || null,

        sourceOfferId: String(offer.id),
        campaignId: String(offer.campaign_id),

        originalPrice: offer.original_price ?? null,
        discountPrice: offer.discount_price ?? null,
        shippingCharge: offer.shipping_charge ?? null,

        status: offer.status,
        startDate: offer.start_date,
        endDate: offer.end_date,

        source: "Cuelinks"
    };
}

module.exports = {
    mapCuelinksOffer
};
