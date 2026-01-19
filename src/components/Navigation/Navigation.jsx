import "./Navigation.css";
import { NavLink } from "react-router-dom";

function Navigation({ isLoggedIn, onLoginClick, onLogout }) {
  return (
    <nav className="nav">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "nav__link nav__link_active" : "nav__link"
        }
      >
        Home
      </NavLink>
      {isLoggedIn && (
        <NavLink
          to="/saved-news"
          className={({ isActive }) =>
            isActive ? "nav__link nav__link_active" : "nav__link"
          }
        >
          Saved News
        </NavLink>
      )}
      {isLoggedIn ? (
        <button className="nav__button" onClick={onLogout}>
          Sign out
        </button>
      ) : (
        <button className="nav__button" onClick={onLoginClick}>
          Sign in
        </button>
      )}
    </nav>
  );
}

export default Navigation;
