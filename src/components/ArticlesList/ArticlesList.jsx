import "./ArticlesList.css";
import NewsCard from "../NewsCard/NewsCard";
import { useState } from "react";
import PropTypes from "prop-types";

function ArticlesList({ articles, isLoggedIn, savedArticles, onSaveArticle }) {
  const [visibleCount, setVisibleCount] = useState(3);

  const visibleArticles = articles.slice(0, visibleCount);
  const hasMore = visibleCount < articles.length;

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const isSaved = (article) => {
    return savedArticles.some(
      (saved) =>
        saved.url === article.url && saved.publishedAt === article.publishedAt,
    );
  };

  return (
    <section className="articles">
      <div className="articles__container">
        <div className="articles__grid">
          {visibleArticles.map((article, idx) => (
            <a
              key={`${article.url}-${idx}`}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="articles__card-link"
            >
              <NewsCard
                article={article}
                isSaved={isSaved(article)}
                onSaveClick={onSaveArticle}
                isLoggedIn={isLoggedIn}
              />
            </a>
          ))}
        </div>

        {hasMore && (
          <div className="articles__more-wrapper">
            <button className="articles__more-btn" onClick={handleShowMore}>
              Show more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

ArticlesList.propTypes = {
  articles: PropTypes.arrayOf(PropTypes.object).isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
  savedArticles: PropTypes.arrayOf(PropTypes.object).isRequired,
  onSaveArticle: PropTypes.func.isRequired,
};

export default ArticlesList;
