
import { Link } from "react-router-dom";

function OfferCard({ offer, addToWishlist, isWishlisted }) {
    const getDiscountLabel = () => {
        if (offer.discount != null && offer.discount !== "") {
            return `${offer.discount}% OFF`;
        }

        const text = `${offer.title || ""} ${offer.description || ""}`;

        const amountMatch = text.match(
            /(?:Rs\.?|₹|INR)\s*([\d,]+(?:\.\d+)?)/i
        );

        if (amountMatch) {
            return `Starting at ₹${amountMatch[1]}`;
        }

        const percentMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);

        if (percentMatch) {
            return `${percentMatch[1]}% OFF`;
        }

        if (/free gifts?|buy \d+|extra \d+/i.test(text)) {
            return "Special Offer";
        }

        return "Explore Deal";
    };

    return (
        <div className="offer-card">

            <div className="offer-card-header">
                <span className="offer-brand">{offer.brand}</span>
                <span className="offer-category">{offer.category}</span>
            </div>

            <h3>{offer.title}</h3>

            <div className="offer-discount">
                {getDiscountLabel()}
            </div>


            <div className="offer-card-actions">
                <Link to={`/offer/${offer.id}`} className="details-btn">
                    View Details
                </Link>

                {addToWishlist && (
                    <button
                        type="button"
                        className="wishlist-btn"
                        onClick={() => addToWishlist(offer)}
                        disabled={isWishlisted}
                    >
                        {isWishlisted ? "♥ Saved" : "♡ Wishlist"}
                    </button>
                )}
            </div>

        </div>
    );
}

export default OfferCard;
