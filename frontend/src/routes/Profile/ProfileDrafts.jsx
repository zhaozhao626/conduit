import { useParams } from "react-router-dom";
import ArticlesPreview from "../../components/ArticlesPreview/ArticlesPreview";
import useArticleList from "../../hooks/useArticles";

function ProfileDrafts() {
  const { username } = useParams();

  const { articles, articlesCount, loading, setArticlesData } = useArticleList({
    location: "drafts",
    username,
  });

  return loading ? (
    <div className="article-preview">
      <em>Loading {username} drafts...</em>
    </div>
  ) : articles.length > 0 ? (
    <>
      <ArticlesPreview
        articles={articles}
        loading={loading}
        updateArticles={setArticlesData}
      />
    </>
  ) : (
    <div className="article-preview">No drafts yet.</div>
  );
}

export default ProfileDrafts;
