
import { useParams, Link } from "react-router-dom";

function OfferDetails({ offers, loadingOffers, error, addToWishlist, wishlistOffers }) {

    const { id } = useParams();
    if (loadingOffers) {
        return <p>Loading offer details...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const selectedOffer = offers.find(
        (offer) => offer.id === id
    );

    if (!selectedOffer) {
        return (
            <div className="details-page">
                <h2>Offer not found!</h2>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    const isWishlisted = wishlistOffers.some(
        (item) => item.id === selectedOffer.id
    );

    return (
        <div className="details-page">

            <Link to="/" className="back-link">
                ← Back to Home
            </Link>

            <div className="details-card">

                <span className="details-category">
                    {selectedOffer.category}
                </span>

                <h1>{selectedOffer.brand}</h1>

                <h2>{selectedOffer.title}</h2>

                <div className="details-discount">
                    {selectedOffer.discount} OFF
                </div>

                <div className="details-info">

                    <p>
                        <strong>Brand:</strong> {selectedOffer.brand}
                    </p>

                    <p>
                        <strong>Platform:</strong> {selectedOffer.platform}
                    </p>

                    <p>
                        <strong>Category:</strong> {selectedOffer.category}
                    </p>
                      <p>
        <strong>Expiry Date:</strong>{" "}
        {selectedOffer.expiryDate || "Not specified"}
    </p>

                </div>

                <button
                    type="button"
                    className="wishlist-btn"
                    onClick={() => addToWishlist(selectedOffer)}
                    disabled={isWishlisted}
                >
                    {isWishlisted ? "Saved" : "Add to Wishlist"}
                </button>

                <a
                    href={selectedOffer.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shop-now-btn"
                >
                    Shop Now ↗
                </a>

                <p className="details-note">
                    Check the source website for offer availability and terms.
                </p>

            </div>
        </div>
    );
}

export default OfferDetails;
