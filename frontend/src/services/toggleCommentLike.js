import axios from "axios";

async function toggleCommentLike({ slug, commentId, liked, headers }) {
  const { data } = await axios({
    method: liked ? "DELETE" : "POST",
    url: `api/articles/${slug}/comments/${commentId}/like`,
    headers,
  });
  return data.comment;
}

export default toggleCommentLike;
