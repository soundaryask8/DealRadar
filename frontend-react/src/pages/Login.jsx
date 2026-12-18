
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../services/authService";
import { googleLogin } from "../services/authService";


function Login() {
const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
        await googleLogin();

        navigate(from, { replace: true });

    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
};


    const navigate = useNavigate();
    const location = useLocation();

const from = location.state?.from?.pathname || "/";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await loginUser(email, password);

            navigate(from, { replace: true });

        } catch (error) {
            if (error.message.includes("verify your email")) {
                setError(error.message);
            } else if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/user-not-found" ||
                error.code === "auth/wrong-password"
            ) {
                setError("Invalid email or password.");
            } else if (error.code === "auth/too-many-requests") {
                setError("Too many attempts. Please try again later.");
            } else {
                setError(error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>Welcome Back</h1>
                <p>Login to your DealRadar account</p>

               <button
    type="button"
    className="google-btn"
    onClick={handleGoogleLogin}
    disabled={loading}
>
    <span className="google-icon">G</span>
    Continue with Google
</button>

                <div className="auth-divider">
                    <span>OR</span>
                </div>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p>
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
