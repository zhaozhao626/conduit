import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import { useAuth } from "../../context/AuthContext";
import relativeTimeFormatter from "../../helpers/relativeTimeFormatter";
import wordCount from "../../helpers/wordCount";
import getArticle from "../../services/getArticle";

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, coverImage, tagList, createdAt, updatedAt, author } = article || {};
  const { charCount, readMinutes } = body ? wordCount(body) : { charCount: 0, readMinutes: 0 };
  const showLastEdited = updatedAt && createdAt && updatedAt !== createdAt;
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

      {coverImage && (
        <div className="row">
          <div className="col-md-12">
            <img src={coverImage} alt={title} className="article-cover-image" />
          </div>
        </div>
      )}

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            {body && <Markdown options={{ forceBlock: true }}>{body}</Markdown>}
            <ArticleTags tagList={tagList} />
            {charCount > 0 && (
              <p className="article-stats">
                本文共 {charCount} 字，预计阅读 {readMinutes} 分钟
              </p>
            )}
            {showLastEdited && (
              <p className="article-stats">
                <i className="ion-edit"></i> 最后编辑于{" "}
                {relativeTimeFormatter(updatedAt)}
              </p>
            )}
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
