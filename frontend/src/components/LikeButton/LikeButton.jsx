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
      const comment = await toggleCommentLike({ slug, commentId, liked, headers });
      handler(comment);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`btn btn-sm btn-outline-primary${liked ? " active" : ""}`}
      disabled={loading}
      onClick={handleClick}
    >
      <i className="ion-heart" /> <span className="counter">({likeCount})</span>
    </button>
  );
}

export default LikeButton;
