import { Link } from "react-router-dom";
import dateFormatter, { isEdited } from "../../helpers/dateFormatter";
import Avatar from "../Avatar";

function ArticleMeta({ author, children, createdAt, updatedAt }) {
  const { bio, followersCount, following, image, username } = author || {};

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
      </div>
      {isEdited(createdAt, updatedAt) && (
        <span className="edited-info">
          <i className="ion-edit"></i> Edited {dateFormatter(updatedAt)}
        </span>
      )}
      {children}
    </div>
  );
}

export default ArticleMeta;
