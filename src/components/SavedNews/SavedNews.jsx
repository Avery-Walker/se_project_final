import "./SavedNews.css";
import ArticlesList from "../ArticlesList/ArticlesList";
import PropTypes from "prop-types";


function SavedNews({ savedArticles, isLoggedIn, onSaveArticle }) {
  const getKeywords = () => {
    const keywords = new Set();
    savedArticles.forEach((article) => {
      const words = article.title
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length > 3);
      words.forEach((word) => keywords.add(word));
    });
    return Array.from(keywords).slice(0, 3);
  };

  const keywords = getKeywords();

  return (
    <main className="saved-news">
      <div className="saved-news__container">
        <div className="saved-news__header">
          <h1 className="saved-news__title">Saved articles</h1>
          <p className="saved-news__subtitle">
            {isLoggedIn && savedArticles.length > 0
              ? `You have ${savedArticles.length} saved article${
                  savedArticles.length !== 1 ? "s" : ""
                }`
              : "No saved articles yet."}
          </p>
          {keywords.length > 0 && (
            <p className="saved-news__keywords">
              By keywords: <strong>{keywords.join(", ")}</strong>
              {savedArticles.length > 3 && ", and other"}
            </p>
          )}
        </div>

        {savedArticles.length > 0 ? (
          <ArticlesList
            articles={savedArticles}
            isLoggedIn={isLoggedIn}
            savedArticles={savedArticles}
            onSaveArticle={onSaveArticle}
          />
        ) : (
          <div className="saved-news__empty">
            <p>Your saved articles will appear here.</p>
          </div>
        )}
      </div>
    </main>
  );
}

SavedNews.propTypes = {
  savedArticles: PropTypes.arrayOf(PropTypes.object).isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
  onSaveArticle: PropTypes.func.isRequired,
};


export default SavedNews;
