
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { googleRegister } from "../services/authService";


function Register() {
    const handleGoogleRegister = async () => {
    setError("");
    setLoading(true);

    try {
        await googleRegister();

        navigate("/", { replace: true });

    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
};


  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await registerUser(name, email, password);

      navigate("/verify-email", {
        state: { email: result.email }
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p>Join DealRadar today!</p>

        <button
    type="button"
    className="google-btn"
    onClick={handleGoogleRegister}
    disabled={loading}
>
    <span className="google-icon">G</span>
    Continue with Google
</button>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
