import axios from "axios";
import errorHandler from "../helpers/errorHandler";

async function likeComment({ commentId, headers, slug }) {
  try {
    const { data } = await axios({
      headers,
      method: "POST",
      url: `api/articles/${slug}/comments/${commentId}/like`,
    });

    return data.comment;
  } catch (error) {
    errorHandler(error);
  }
}

export default likeComment;
