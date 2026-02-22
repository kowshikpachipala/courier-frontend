import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="glass-navbar">
      <ul className="nav-links">
        <li>Home</li>
        <li>About Us</li>
        <li>Services</li>
        <li>Find Courier</li>
        <li>Contact</li>
      </ul>

      <div className="auth-buttons">
        <button onClick={() => navigate("/login")} className="login-btn">
          Login
        </button>
        <button onClick={() => navigate("/signup")} className="signup-btn">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
