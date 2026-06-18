import ArticlesPagination from "../../components/ArticlesPagination";
import ArticlesPreview from "../../components/ArticlesPreview";
import useArticleList from "../../hooks/useArticles";

function ProfileDrafts() {
  const { articles, articlesCount, loading, setArticlesData } = useArticleList({
    location: "drafts",
    tabName: "drafts",
  });

  return loading ? (
    <div className="article-preview">
      <em>Loading drafts...</em>
    </div>
  ) : articles.length > 0 ? (
    <>
      <ArticlesPreview
        articles={articles}
        loading={loading}
        updateArticles={setArticlesData}
      />

      <ArticlesPagination
        articlesCount={articlesCount}
        location="drafts"
        updateArticles={setArticlesData}
      />
    </>
  ) : (
    <div className="article-preview">No drafts yet.</div>
  );
}

export default ProfileDrafts;
