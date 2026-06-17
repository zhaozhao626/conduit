import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import toggleCommentLike from "../../services/toggleCommentLike";

function LikeButton({ liked, likeCount, handler, slug, commentId }) {
  const [loading, setLoading] = useState(false);
  const { headers, isAuth } = useAuth();

  const handleClick = async () => {
    if (!isAuth) return alert("You need to login first");

    setLoading(true);
    try {
      const updatedComment = await toggleCommentLike({
        slug,
        commentId,
        liked,
        headers,
      });
      handler(updatedComment);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`btn btn-sm btn-outline-primary${liked ? " active" : ""}`}
      onClick={handleClick}
      disabled={loading}
    >
      <i className="ion-heart"></i>
      <span className="counter"> ({likeCount})</span>
    </button>
  );
}

export default LikeButton;
