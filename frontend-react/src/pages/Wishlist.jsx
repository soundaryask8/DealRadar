import OfferCard from "../components/OfferCard";

function Wishlist({wishlistOffers, removeFromWishlist})
{
    return(
    <div className="wishlist-page">
        <h1>My Wishlist</h1>
        <p>Your favourite deals, all in one place.</p>

        {wishlistOffers.length>0?(
            <div className="offer-container">
                {wishlistOffers.map((offer)=>(
                    <div className="wishlist-item" key={offer.id}>
                        <OfferCard  offer={offer} isWishlisted={true}/>

                        <button className="remove-btn" onClick={()=> removeFromWishlist(offer.id)}>
                            X
                        </button>
                    </div>
                ))}
            </div>

        ):(
            <div className="empty-wishlist">
                <h2>Your Wishlist is empty!</h2>
                <p>Save your favourite deals and find them here.</p>
            </div>

        )}
    </div>
    );
}

export default Wishlist;