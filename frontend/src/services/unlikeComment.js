import axios from "axios";
import errorHandler from "../helpers/errorHandler";

async function unlikeComment({ slug, commentId, headers }) {
  try {
    const { data } = await axios({
      method: "DELETE",
      url: `api/articles/${slug}/comments/${commentId}/like`,
      headers,
    });
    return data.comment;
  } catch (error) {
    errorHandler(error);
  }
}

export default unlikeComment;
