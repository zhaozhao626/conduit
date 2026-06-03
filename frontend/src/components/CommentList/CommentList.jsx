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

  const handleLike = (comment) => {
    if (!isAuth) return alert("You need to login first");

    const liked = comment.likedByMe;

    toggleCommentLike({ slug, commentId: comment.id, liked, headers })
      .then(() => {
        setComments((prev) =>
          prev.map((c) => {
            if (c.id !== comment.id) return c;
            const newLiked = !liked;
            const newLikeCount = (c.likeCount || 0) + (newLiked ? 1 : -1);
            return { ...c, likedByMe: newLiked, likeCount: Math.max(0, newLikeCount) };
          }),
        );
      })
      .catch(console.error);
  };

  return comments?.length > 0 ? (
    comments.map(({ author, author: { username }, body, createdAt, id, ...rest }) => {
      const liked = rest.likedByMe;
      return (
        <div className="card" key={id}>
          <div className="card-block">
            <p className="card-text">{body}</p>
          </div>
          <div className="card-footer">
            <CommentAuthor {...author} />
            <span className="date-posted">{dateFormatter(createdAt)}</span>
            <button
              className="btn btn-sm btn-outline-primary pull-xs-right"
              onClick={() => handleLike({ id, likedByMe: rest.likedByMe, likeCount: rest.likeCount })}
            >
              <i className={liked ? "ion-heart" : "ion-heart-outline"}></i> {rest.likeCount || 0}
            </button>
            {isAuth && loggedUser.username === username && (
              <button
                className="btn btn-sm btn-outline-secondary pull-xs-right"
                style={{ marginRight: "0.5rem" }}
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
