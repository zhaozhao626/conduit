import axios from "axios";
import errorHandler from "../helpers/errorHandler";

export default async function unlikeComment({ commentId, headers, slug }) {
  try {
    const { data } = await axios({
      headers,
      method: "DELETE",
      url: `api/articles/${slug}/comments/${commentId}/like`,
    });
    return data.comment;
  } catch (error) {
    errorHandler(error);
  }
}
