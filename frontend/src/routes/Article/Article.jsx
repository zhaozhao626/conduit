import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta";
import ArticlesButtons from "../../components/ArticlesButtons";
import ArticleTags from "../../components/ArticleTags";
import BannerContainer from "../../components/BannerContainer";
import { useAuth } from "../../context/AuthContext";
import relativeTime from "../../helpers/relativeTime";
import { stripMarkdown, countWords, readingTimeMinutes } from "../../helpers/wordCount";
import getArticle from "../../services/getArticle";

function Article() {
  const { state } = useLocation();
  const [article, setArticle] = useState(state || {});
  const { title, body, image, tagList, createdAt, updatedAt, author } = article || {};
  const wordCount = countWords(stripMarkdown(body));
  const readTime = readingTimeMinutes(wordCount);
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
        <ArticleMeta author={author} createdAt={createdAt} updatedAt={updatedAt}>
          <ArticlesButtons article={article} setArticle={setArticle} />
        </ArticleMeta>
        {updatedAt && updatedAt !== createdAt && (
          <span className="article-edit-time">{relativeTime(updatedAt)}</span>
        )}
      </BannerContainer>

      <div className="container page">
        {image && (
          <div className="article-cover">
            <img src={image} alt={title} />
          </div>
        )}
        <div className="row article-content">
          <div className="col-md-12">
            {body && <Markdown options={{ forceBlock: true }}>{body}</Markdown>}
            <ArticleTags tagList={tagList} />
            <p className="article-word-count">
              <i className="ion-document"></i>
              {' '}本文共 {wordCount} 字，预计阅读 {readTime} 分钟
            </p>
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
