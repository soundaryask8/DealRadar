
import { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { reload } from "firebase/auth";
import { resendVerificationEmail } from "../services/authService";


import { auth } from "../config/firebase";


function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || auth.currentUser?.email;

  useEffect(() => {
    const checkVerification = async () => {
      const user = auth.currentUser;

      if (!user) {
        return;
      }

      try {
        await reload(user);

        if (user.emailVerified) {
          navigate("/", { replace: true });
        }
      } catch (error) {
        console.error("Verification check failed:", error);
      }
    };

    checkVerification();

    const interval = setInterval(checkVerification, 5000);

    return () => clearInterval(interval);
  }, [navigate]);

  const handleResend = async () => {
  try {
    await resendVerificationEmail();
    alert("Verification email sent again!");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div className="verify-container">
      <div className="verify-card">
        <div className="verify-icon">💌</div>

        <h1>Check your inbox!</h1>

        <p>We've sent a verification link to:</p>

        <h3>{email || "your email address"}</h3>

        <p>
          Please verify your email before accessing DealRadar.
        </p>

        <span className="verify-status">
          Waiting for verification...
        </span>

       <button onClick={handleResend}>
  Resend verification email
</button>

        <p>
          Already verified?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyEmail;
