import "./Main.css";
import SearchForm from "../SearchForm/SearchForm";
import About from "../About/About";
import ArticlesList from "../ArticlesList/ArticlesList";
import Preloader from "../Preloader/Preloader";
import PropTypes from "prop-types";

function Main({
  onSearch,
  searchArticles,
  searchError,
  isLoading,
  isLoggedIn,
  savedArticles,
  onSaveArticle,
}) {
  return (
    <>
      <main className="main">
        <div className="main__overlay">
          <div className="main__content">
            <h1 className="main__title">What&apos;s going on in the world?</h1>
            <p className="main__subtitle">
              Find the latest news on any topic and save them in your personal
              account.
            </p>

            <div className="main__search">
              <SearchForm onSearch={onSearch} />
            </div>
          </div>
        </div>
      </main>
      <About />

      {(searchArticles.length > 0 || searchError || isLoading) && (
        <section className="results">
          <div className="results__container">
            {isLoading && <Preloader />}

            {!isLoading && searchError === "Nothing found" && (
              <div className="results__nothing-found">
                <h2>Nothing Found</h2>
                <p>Sorry, but nothing matched your search terms.</p>
              </div>
            )}

            {!isLoading && searchError && searchError !== "Nothing found" && (
              <div className="results__error">
                <h2>Sorry, something went wrong during the request.</h2>
                <p>Please try again later.</p>
              </div>
            )}

            {!isLoading && searchArticles.length > 0 && (
              <ArticlesList
                articles={searchArticles}
                isLoggedIn={isLoggedIn}
                savedArticles={savedArticles}
                onSaveArticle={onSaveArticle}
              />
            )}
          </div>
        </section>
      )}
    </>
  );
}

Main.propTypes = {
  onSearch: PropTypes.func.isRequired,
  searchArticles: PropTypes.arrayOf(PropTypes.object).isRequired,
  searchError: PropTypes.string,
  isLoading: PropTypes.bool.isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
  savedArticles: PropTypes.arrayOf(PropTypes.object).isRequired,
  onSaveArticle: PropTypes.func.isRequired,
};

export default Main;
