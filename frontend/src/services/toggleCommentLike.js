import axios from "axios";
import errorHandler from "../helpers/errorHandler";

async function toggleCommentLike({ slug, commentId, liked, headers }) {
  try {
    const url = `api/articles/${slug}/comments/${commentId}/like`;
    if (liked) {
      await axios.delete(url, { headers });
    } else {
      await axios.post(url, {}, { headers });
    }
  } catch (error) {
    errorHandler(error);
  }
}

export default toggleCommentLike;
