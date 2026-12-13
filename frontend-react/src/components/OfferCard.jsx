
import { Link } from "react-router-dom";

function OfferCard({ offer, addToWishlist, isWishlisted }) {
    return (
        <div className="offer-card">

            <div className="offer-card-header">
                <span className="offer-brand">{offer.brand}</span>
                <span className="offer-category">{offer.category}</span>
            </div>

            <h3>{offer.title}</h3>

            <div className="offer-discount">
                {offer.discount} OFF
            </div>

            <p className="offer-platform">
                Available on <strong>{offer.platform}</strong>
            </p>
            <p className="offer-expiry">
    Expires on: <strong>{offer.expiryDate}</strong>
</p>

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
