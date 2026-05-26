import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import dateFormatter from "../../helpers/dateFormatter";
import deleteComment from "../../services/deleteComment";
import getComments from "../../services/getComments";
import toggleCommentLike from "../../services/toggleCommentLike";
import CommentAuthor from "./CommentAuthor";

function CommentList({ triggerUpdate, updateComments }) {
  const [comments, setComments] = useState([]);
  const { headers, isAuth, loggedUser } = useAuth();
  const { slug } = useParams();

  useEffect(() => {
    getComments({ slug }).then(setComments).catch(console.error);
  }, [slug, triggerUpdate]);

  const handleClick = (commentId) => {
    if (!isAuth) alert("You need to login first");

    const confirmation = window.confirm("Want to delete the comment?");
    if (!confirmation) return;

    deleteComment({ commentId, headers, slug })
      .then(updateComments)
      .catch(console.error);
  };

  const handleLike = (commentId, liked) => {
    if (!isAuth) return alert("You need to login first");

    toggleCommentLike({ commentId, liked, headers, slug })
      .then((updatedComment) => {
        setComments((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? { ...c, liked: updatedComment.liked, likesCount: updatedComment.likesCount }
              : c,
          ),
        );
      })
      .catch(console.error);
  };

  return comments?.length > 0 ? (
    comments.map(({ author, author: { username }, body, createdAt, liked, likesCount, id }) => {
      return (
        <div className="card" key={id}>
          <div className="card-block">
            <p className="card-text">{body}</p>
          </div>
          <div className="card-footer">
            <CommentAuthor {...author} />
            <span className="date-posted">{dateFormatter(createdAt)}</span>
            <span className="comment-like">
              {isAuth ? (
                <button
                  className={`btn btn-sm btn-outline-primary comment-like-btn ${liked ? "active" : ""}`}
                  onClick={() => handleLike(id, liked)}
                >
                  <i className="ion-heart"></i>
                  <span className="counter"> ({likesCount || 0})</span>
                </button>
              ) : (
                <span className="comment-like-count">
                  <i className="ion-heart"></i> ({likesCount || 0})
                </span>
              )}
            </span>
            {isAuth && loggedUser.username === username && (
              <button
                className="btn btn-sm btn-outline-secondary pull-xs-right"
                onClick={() => handleClick(id)}
              >
                <i className="ion-trash-a"></i>
              </button>
            )}
          </div>
        </div>
      );
    })
  ) : (
    <div>There are no comments yet...</div>
  );
}

export default CommentList;
