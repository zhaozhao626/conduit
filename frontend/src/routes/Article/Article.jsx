import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import { useAuth } from "../../context/AuthContext";
import relativeTime from "../../helpers/relativeTime";
import getArticle from "../../services/getArticle";

function getArticleWordCount(content = "") {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_~\-]+/g, " ")
    .replace(/<[^>]+>/g, " ");

  const cjkCharacters = plainText.match(/[\u3400-\u9fff]/g) || [];
  const wordTokens =
    plainText
      .replace(/[\u3400-\u9fff]/g, " ")
      .match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)*/g) || [];

  return cjkCharacters.length + wordTokens.length;
}

function getReadingMinutes(wordCount) {
  return Math.max(1, Math.ceil(wordCount / 300));
}

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, coverImage, tagList, createdAt, updatedAt, author } =
    article || {};
  const wordCount = getArticleWordCount(body || "");
  const readingMinutes = getReadingMinutes(wordCount);
  const { headers, isAuth } = useAuth();
  const navigate = useNavigate();
  const { slug } = useParams();

  useEffect(() => {
    if (state) return;

    getArticle({ slug, headers })
      .then(setArticle)
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      });
  }, [isAuth, slug, headers, state, navigate]);

  return (
    <div className="article-page">
      <BannerContainer>
        <h1>{title}</h1>
        <ArticleMeta author={author} createdAt={createdAt}>
          <ArticlesButtons article={article} setArticle={setArticle} />
        </ArticleMeta>
      </BannerContainer>

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            {coverImage && (
              <img className="article-cover-image" src={coverImage} alt={title} />
            )}
            {body && <Markdown options={{ forceBlock: true }}>{body}</Markdown>}
            {body && (
              <p className="article-reading-stats">
                本文共 {wordCount} 字，预计阅读 {readingMinutes} 分钟
                {updatedAt && updatedAt !== createdAt && (
                  <span className="article-last-edited">
                    · 最后编辑于 {relativeTime(updatedAt)}
                  </span>
                )}
              </p>
            )}
            <ArticleTags tagList={tagList} />
          </div>
        </div>

        <hr />

        <div className="article-actions">
          <ArticleMeta author={author} createdAt={createdAt}>
            <ArticlesButtons article={article} setArticle={setArticle} />
          </ArticleMeta>
        </div>

        <Outlet />
      </div>
    </div>
  );
}

export default Article;
