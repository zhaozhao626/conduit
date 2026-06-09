import { Link } from "react-router-dom";
import dateFormatter from "../../helpers/dateFormatter";
import { relativeTime } from "../../helpers/relativeTime";
import Avatar from "../Avatar";

function ArticleMeta({ author, children, createdAt, updatedAt }) {
  const { bio, followersCount, following, image, username } = author || {};
  const lastEdited = relativeTime(updatedAt);
  const editedAfterCreation = createdAt && updatedAt &&
    (new Date(updatedAt).getTime() - new Date(createdAt).getTime()) > 60000;

  return (
    <div className="article-meta">
      <Link
        state={{ bio, followersCount, following, image }}
        to={`/profile/${username}`}
      >
        <Avatar alt={username} src={image} />
      </Link>
      <div className="info">
        <Link
          className="author"
          state={{ bio, followersCount, following, image }}
          to={`/profile/${username}`}
        >
          {username}
        </Link>
        <span className="date">{dateFormatter(createdAt)}</span>
        {lastEdited && editedAfterCreation && (
          <span className="article-last-edited">最后编辑于 {lastEdited}</span>
        )}
      </div>
      {children}
    </div>
  );
}

export default ArticleMeta;
