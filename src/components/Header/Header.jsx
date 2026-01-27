import "./Header.css";
import Navigation from "../Navigation/Navigation";
import { Link } from "react-router-dom";
import { useState } from "react";
import PropTypes from "prop-types";

function Header({ isLoggedIn, onLoginClick, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          NewsExplorer
        </Link>

        <button
          className="header__menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          ☰
        </button>

        <div className={`header__nav ${isMenuOpen ? "header__nav_open" : ""}`}>
          <Navigation
            isLoggedIn={isLoggedIn}
            onLoginClick={() => {
              setIsMenuOpen(false);
              onLoginClick();
            }}
            onLogout={() => {
              setIsMenuOpen(false);
              onLogout();
            }}
          />
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  isLoggedIn: PropTypes.bool.isRequired,
  onLoginClick: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default Header;
