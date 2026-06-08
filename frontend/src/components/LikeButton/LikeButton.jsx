import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import toggleCommentLike from "../../services/toggleCommentLike";

function LikeButton({ liked, likeCount, handler, slug, commentId }) {
  const [loading, setLoading] = useState(false);
  const { headers, isAuth } = useAuth();

  const buttonStyle = liked ? "active" : "";

  const handleClick = () => {
    if (!isAuth) return alert("You need to login first");

    setLoading(true);

    toggleCommentLike({ slug, commentId, liked, headers })
      .then(handler)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  return (
    <button
      className={`btn btn-sm btn-outline-primary ${buttonStyle}`}
      disabled={loading}
      onClick={handleClick}
    >
      <i className="ion-heart"></i>{" "}
      <span className="counter">( {likeCount} )</span>
    </button>
  );
}

export default LikeButton;
