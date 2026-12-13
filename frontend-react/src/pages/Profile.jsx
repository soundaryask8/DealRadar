
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

function Profile() {
    const { user, loading, logout } = useAuth();

    if (loading) {
        return <p>Loading profile...</p>;
    }

    if (!user) {
        return <p>Please login to view your profile.</p>;
    }

    return (
        <div className="profile-page">
            <h1>My Profile</h1>

            <div className="profile-card">
                <div className="profile-avatar">
                    {(user.displayName || user.email || "U")
                        .charAt(0)
                        .toUpperCase()}
                </div>

                <h2>{user.displayName || "User"}</h2>

                <p>{user.email}</p>

                <span className="profile-verification">
                    {user.emailVerified
                        ? "✓ Email Verified"
                        : "Email Not Verified"}
                </span>

                <div className="profile-actions">
                    <Link to="/wishlist">
                        💗 My Wishlist
                    </Link>

                    <button onClick={logout}>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Profile;
