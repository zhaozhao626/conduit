import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import { useAuth } from "../../context/AuthContext";
import getArticle from "../../services/getArticle";
import wordCount from "../../helpers/wordCount";
import relativeTimeFormatter from "../../helpers/relativeTimeFormatter";

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, tagList, createdAt, updatedAt, author, coverImage } =
    article || {};
  const { charCount, readMinutes } = wordCount(body);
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

  const showLastEdited =
    updatedAt && createdAt && updatedAt !== createdAt;

  return (
    <div className="article-page">
      <BannerContainer>
        <h1>{title}</h1>
        <ArticleMeta author={author} createdAt={createdAt}>
          <ArticlesButtons article={article} setArticle={setArticle} />
        </ArticleMeta>
      </BannerContainer>

      <div className="container page">
        {coverImage && (
          <div className="row">
            <div className="col-md-12">
              <img
                src={coverImage}
                alt={title}
                className="article-cover-image"
              />
            </div>
          </div>
        )}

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
