import Navbar from "./components/Navbar"
import "./App.css"
import Hero from "./components/Hero"
import { useState, useRef, useEffect } from "react"
import OfferCard from "./components/OfferCard"
import { Routes, Route } from "react-router-dom"
import OfferDetails from "./pages/OfferDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Wishlist from "./pages/Wishlist"
import VerifyEmail from "./pages/VerifyEmail"
import { useAuth } from "./hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import { apiRequest, API_URL } from "./api";
import AdminDashboard from "./pages/AdminDashboard";
function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [wishlistOffers, setWishlistOffers] = useState([]);
  const [loadingWishlist, setLoadingWishlist] = useState(false);
  const [offers, setOffers] = useState([]);
  const [loadingOffers, setLoadingOffers] = useState(true);
  const [error, setError] = useState("");
  const { user, loading, logout } = useAuth();


  useEffect(() => {
    async function fetchOffers() {
      try {
        setLoadingOffers(true);
        setError("");

        const response = await fetch(`${API_URL}/offers`);
        if (!response.ok) {
          throw new Error("Failed to fetch offers");
        }

        const data = await response.json();

        setOffers(data);

      } catch (error) {
        console.error("Error fetching offers:", error);
        setError(error.message);

      } finally {
        setLoadingOffers(false);
      }
    }

    fetchOffers();

  }, []);

  useEffect(() => {
    async function fetchWishlist() {
      if (!user) {
        setWishlistOffers([]);
        return;
      }

      try {
        setLoadingWishlist(true);

        const data = await apiRequest("/wishlist", user);

        setWishlistOffers(data);

      } catch (error) {
        console.error("Failed to fetch wishlist:", error);

      } finally {
        setLoadingWishlist(false);
      }
    }

    fetchWishlist();
  }, [user]);

  const filteredOffers = offers.filter(function (offer) {
    const matchesSearch = offer.brand.toLowerCase().includes(search.toLowerCase()) ||
      offer.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || offer.category?.toLowerCase() === category.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const sortedOffers = [...filteredOffers].sort(function (a, b) {
    if (sortBy === "highest") {
      const discountA = parseFloat(a.discount);
      const discountB = parseFloat(b.discount);

      return discountB - discountA;
    }

    if (sortBy === "expiry") {
      return new Date(a.expiryDate) - new Date(b.expiryDate);
    }

    return 0;
  });


  async function removeFromWishlist(id) {
    try {
      await apiRequest(
        `/wishlist/${encodeURIComponent(id)}`,
        user,
        {
          method: "DELETE"
        }
      );

      setWishlistOffers((previous) =>
        previous.filter((offer) => offer.id !== id)
      );

      console.log("Offer removed from wishlist!");

    } catch (error) {
      console.error("Failed to remove offer:", error);
      alert(error.message);
    }
  }

  async function addToWishlist(offer) {
    try {
      const alreadySaved = wishlistOffers.some(
        (item) => item.id === offer.id
      );

      if (alreadySaved) {
        return;
      }

      await apiRequest("/wishlist", user, {
        method: "POST",
        body: JSON.stringify({
          offerId: offer.id
        })
      });

      setWishlistOffers((previous) => [
        ...previous,
        offer
      ]);

      console.log("Offer added to wishlist!");

    } catch (error) {
      console.error("Failed to add offer:", error);
      alert(error.message);
    }
  }


  const trendingRef = useRef(null);

  function scrollToTrending() {
    trendingRef.current.scrollIntoView({
      behavior: "smooth"
    });
  }



  console.log("Current user:", user);
  console.log("Loading:", loading);

  return (
    <Routes>

      <Route path="/"
        element={
          <div>
            <Navbar />
            <Hero search={search} setSearch={setSearch} />
            <div className="category-filters">
              <button onClick={() => { setCategory("All"); scrollToTrending(); }}>All</button>

              <button onClick={() => { setCategory("Fashion"); scrollToTrending(); }}>
                Fashion
              </button>

              <button onClick={() => { setCategory("Beauty"); scrollToTrending(); }}>
                Beauty
              </button>
            </div>

            <section className="trending-offers" ref={trendingRef}>

              <h2>Trending Deals</h2>

              <div className="sort-container">
                <label htmlFor="offer-sort">Sort by:</label>

                <select id="offer-sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option value="default">Default</option>
                  <option value="highest">Highest Discount</option>
                  <option value="expiry">Expiring Soon</option>
                </select>

              </div>


              <div className="offer-container">

                {loadingOffers ? (
                  <p>Loading offers...</p>

                ) : error ? (
                  <p>{error}</p>

                ) : sortedOffers.length > 0 ? (

                  sortedOffers.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      addToWishlist={addToWishlist}
                      isWishlisted={wishlistOffers.some(
                        (item) => item.id === offer.id
                      )}
                    />
                  ))

                ) : (
                  <p>No offers found.</p>
                )}

              </div>

            </section>

          </div>
        } />

      <Route path="/offer/:id"
        element={<OfferDetails offers={offers}
          loadingOffers={loadingOffers}
          error={error}
          addToWishlist={addToWishlist}
          wishlistOffers={wishlistOffers} />}
      />


      <Route path="/login"
        element={<Login />}
      />

      <Route path="/register"
        element={<Register />}
      />

      <Route element={<ProtectedRoute />}>

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlistOffers={wishlistOffers}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route path="/profile" element={<Profile />} />
          <Route
        path="/admin"
        element={<AdminDashboard />}
    />

      </Route>

      <Route path="/verify-email" element={<VerifyEmail />} />

    </Routes>
  );


}

export default App;