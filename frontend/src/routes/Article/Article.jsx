import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import wordCount from "../../helpers/wordCount";
import { useAuth } from "../../context/AuthContext";
import getArticle from "../../services/getArticle";

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, tagList, createdAt, updatedAt, author, coverImage } = article || {};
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
        {article.status === "draft" && (
          <span className="draft-badge">Draft</span>
        )}
        <h1>{title || "Untitled Draft"}</h1>
        {coverImage && (
          <img
            className="article-cover-image"
            src={coverImage}
            alt={title}
            onError={(e) => e.target.style.display = 'none'}
          />
        )}
        <ArticleMeta author={author} createdAt={createdAt} updatedAt={updatedAt}>
          <ArticlesButtons article={article} setArticle={setArticle} />
        </ArticleMeta>
      </BannerContainer>

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            {body && <Markdown options={{ forceBlock: true }}>{body}</Markdown>}
            <ArticleTags tagList={tagList} />
            {body && (() => {
              const { words, readingTime } = wordCount(body);
              return (
                <div className="article-stats">
                  <span>本文共 {words} 字</span>
                  <span>·</span>
                  <span>预计阅读 {readingTime} 分钟</span>
                </div>
              );
            })()}
          </div>
        </div>

        <hr />

        <div className="article-actions">
          <ArticleMeta author={author} createdAt={createdAt} updatedAt={updatedAt}>
            <ArticlesButtons article={article} setArticle={setArticle} />
          </ArticleMeta>
        </div>

        <Outlet />
      </div>
    </div>
  );
}

export default Article;
