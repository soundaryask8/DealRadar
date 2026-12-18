
import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
    const { user, loading, logout } = useAuth();
    const dropdownRef = useRef(null);
    const location = useLocation();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsDropdownOpen(false);
            }
        }


        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    useEffect(() => {
        setIsDropdownOpen(false);
    }, [location.pathname]);

    return (
        <header>
            <h2>DealRadar.</h2>

            <nav>
                <Link to="/">Home</Link>

                <Link to="/wishlist">💗Wishlist</Link>

                {!loading && (
                    <div className="dropdown" ref={dropdownRef} >

                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                            {user ? "Profile" : "Login"} ▾
                        </button>

                        {isDropdownOpen && (
                            <div className="dropdown-menu">

                                {user ? (
                                    <>
                                        <Link to="/profile" onClick={() => setIsDropdownOpen(false)}>
                                            My Profile
                                        </Link>

                                        <button onClick={() => {
                                            setIsDropdownOpen(false);
                                            logout();
                                        }}>
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" onClick={() => setIsDropdownOpen(false)}>
                                            Login
                                        </Link>

                                        <Link to="/register" onClick={() => setIsDropdownOpen(false)}>
                                            Register
                                        </Link>
                                    </>
                                )}

                            </div>
                        )}

                    </div>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
