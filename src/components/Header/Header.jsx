import "./Header.css";
import Navigation from "../Navigation/Navigation";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function Header({ isLoggedIn, onLoginClick, onLogout }) {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          NewsExplorer
        </Link>
        <Navigation
          isLoggedIn={isLoggedIn}
          onLoginClick={onLoginClick}
          onLogout={onLogout}
        />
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
