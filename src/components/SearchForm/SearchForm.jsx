import "./SearchForm.css";
import { useState } from "react";
import PropTypes from "prop-types";

function SearchForm({ onSearch }) {
  const [searchInput, setSearchInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!searchInput.trim()) {
      setError("Please enter a keyword");
      return;
    }

    onSearch(searchInput.trim());
    setSearchInput("");
  };

  return (
    <>
      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search__input"
          placeholder="Enter topic"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="search__button">
          Search
        </button>
      </form>
      {error && <p className="search__error">{error}</p>}
    </>
  );
}

SearchForm.propTypes = {
  onSearch: PropTypes.func.isRequired,
};


export default SearchForm;
