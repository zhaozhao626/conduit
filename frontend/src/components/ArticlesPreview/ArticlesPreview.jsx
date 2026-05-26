import { Link } from "react-router-dom";
import ArticleMeta from "../ArticleMeta";
import ArticleTags from "../ArticleTags";
import FavButton from "../FavButton";
import { getReadingCount } from "../../helpers/readingCount";

function ArticlesPreview({ articles, loading, showDraftBadge, updateArticles }) {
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
          {showDraftBadge && article.status === "draft" && (
            <span className="draft-badge">Draft</span>
          )}
          <ArticleMeta author={article.author} createdAt={article.createdAt}>
            <FavButton
              favorited={article.favorited}
              favoritesCount={article.favoritesCount}
              handler={handleFav}
              right
              slug={article.slug}
            />
          </ArticleMeta>
          <Link
            to={`/article/${article.slug}`}
            state={article}
            className="preview-link"
          >
            {article.image && (
              <img
                className="article-cover-thumb"
                src={article.image}
                alt={article.title}
              />
            )}
            <h1>{article.title}</h1>
            <p>{article.description}</p>
            <span>Read more...</span>
            <span className="reading-count">
              <i className="ion-eye"></i>
              <span className="counter"> ({getReadingCount(article.slug)}) </span>
            </span>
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
