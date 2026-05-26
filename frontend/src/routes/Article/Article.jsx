import Markdown from "markdown-to-jsx";
import { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import { useAuth } from "../../context/AuthContext";
import { relativeTimeFormatter } from "../../helpers/dateFormatter";
import wordCount from "../../helpers/wordCount";
import getArticle from "../../services/getArticle";

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, tagList, createdAt, updatedAt, author } = article || {};

  const { wordCount: count, readMinutes } = useMemo(() => {
    const count = wordCount(body);
    return { wordCount: count, readMinutes: Math.max(1, Math.ceil(count / 300)) };
  }, [body]);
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
        <ArticleMeta author={author} createdAt={createdAt} wordCount={count}>
          <ArticlesButtons article={article} setArticle={setArticle} />
        </ArticleMeta>
      </BannerContainer>

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            {article.coverImage && (
              <img
                className="article-cover-image"
                src={article.coverImage}
                alt={title}
              />
            )}
            {body && <Markdown options={{ forceBlock: true }}>{body}</Markdown>}
            <ArticleTags tagList={tagList} />
          </div>
        </div>

        <div className="article-word-count">
          本文共 {count} 字，预计阅读 {readMinutes} 分钟
        </div>

        {updatedAt && updatedAt !== createdAt && (
          <div className="article-last-edited">
            Last edited {relativeTimeFormatter(updatedAt)}
          </div>
        )}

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
