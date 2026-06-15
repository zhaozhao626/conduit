import { useParams } from "react-router-dom";
import ArticlesPagination from "../../components/ArticlesPagination";
import ArticlesPreview from "../../components/ArticlesPreview";
import useArticles from "../../hooks/useArticles";

function ProfileDrafts() {
  const { username } = useParams();
  const [{ articles, articlesCount }, updateArticles, loading] = useArticles({
    location: "drafts",
    username,
  });

  return (
    <div>
      <ArticlesPreview articles={articles} loading={loading} updateArticles={updateArticles} />
      <ArticlesPagination articlesCount={articlesCount} />
    </div>
  );
}

export default ProfileDrafts;
