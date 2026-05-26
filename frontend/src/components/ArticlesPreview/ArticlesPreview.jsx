import { Link } from "react-router-dom";
import ArticleMeta from "../ArticleMeta";
import ArticleTags from "../ArticleTags";
import FavButton from "../FavButton";
import StatusBadge from "../StatusBadge";

function ArticlesPreview({ articles, loading, updateArticles }) {
  const handleFav = (article) => {
    const items = [...articles];

    const updatedArticles = items.map((item) =>
      item.slug === article.slug ? { ...item, ...article } : item,
    );

    updateArticles((prev) => ({ ...prev, articles: updatedArticles }));
  };

  return articles?.length > 0 ? (
    articles.map((article) => {
      return (
        <div className="article-preview" key={article.slug}>
          <ArticleMeta author={article.author} createdAt={article.createdAt}>
            <FavButton
              favorited={article.favorited}
              favoritesCount={article.favoritesCount}
              handler={handleFav}
              right
              slug={article.slug}
            />
            <span className="article-preview-reads">
              <i className="ion-eye"></i>{" "}
              {Math.abs(
                article.slug
                  .split("")
                  .reduce((a, c) => a + c.charCodeAt(0), 0) *
                  137 %
                  10000,
              ) + 100}
            </span>
          </ArticleMeta>
          {article.coverImage && (
            <Link to={`/article/${article.slug}`} state={article}>
              <img
                className="article-preview-cover"
                src={article.coverImage}
                alt={article.title}
              />
            </Link>
          )}
          <Link
            to={`/article/${article.slug}`}
            state={article}
            className="preview-link"
          >
            <h1>
              {article.title}
              <StatusBadge status={article.status} />
            </h1>
            <p>{article.description}</p>
            <span>Read more...</span>
            <ArticleTags tagList={article.tagList} />
          </Link>
        </div>
      );
    })
  ) : loading ? (
    <div className="article-preview">Loading article...</div>
  ) : (
    <div className="article-preview">No articles available.</div>
  );
}

export default ArticlesPreview;
