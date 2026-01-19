import "./ArticlesList.css";
import NewsCard from "../NewsCard/NewsCard";
import { useState } from "react";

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
        saved.url === article.url && saved.publishedAt === article.publishedAt
    );
  };

  return (
    <section className="articles">
      <div className="articles__container">
        <div className="articles__grid">
          {visibleArticles.map((article, idx) => (
            <NewsCard
              key={`${article.url}-${idx}`}
              article={article}
              isSaved={isSaved(article)}
              onSaveClick={onSaveArticle}
              isLoggedIn={isLoggedIn}
            />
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

export default ArticlesList;
