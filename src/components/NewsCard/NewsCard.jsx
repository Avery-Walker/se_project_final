import "./NewsCard.css";
import PropTypes from "prop-types";

function NewsCard({ article, isSaved, onSaveClick, isLoggedIn }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="news-card">
      <div className="news-card__image-wrapper">
        <img
          src={article.urlToImage || "placeholder.jpg"}
          alt={article.title}
          className="news-card__image"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x200?text=No+Image";
          }}
        />
        <button
          className={`news-card__save-btn ${
            isSaved ? "news-card__save-btn_active" : ""
          }`}
          onClick={() => onSaveClick(article)}
          title={
            isLoggedIn
              ? isSaved
                ? "Remove from saved"
                : "Save article"
              : "Sign in to save articles"
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={isSaved ? "#2f71e5" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
        </button>
        {!isLoggedIn && (
          <div className="news-card__tooltip">Sign in to save articles</div>
        )}
      </div>

      <div className="news-card__content">
        <p className="news-card__source">
          {article.source?.name || "Unknown Source"}
        </p>
        <h3 className="news-card__title">{article.title}</h3>
        <p className="news-card__description">
          {article.description || "No description available"}
        </p>
        <p className="news-card__date">{formatDate(article.publishedAt)}</p>
      </div>
    </div>
  );
}

NewsCard.propTypes = {
  article: PropTypes.shape({
    urlToImage: PropTypes.string,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    publishedAt: PropTypes.string.isRequired,
    source: PropTypes.shape({
      name: PropTypes.string,
    }),
    url: PropTypes.string,
  }).isRequired,
  isSaved: PropTypes.bool.isRequired,
  onSaveClick: PropTypes.func.isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
};


export default NewsCard;
