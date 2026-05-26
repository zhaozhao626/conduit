import axios from "axios";
import errorHandler from "../helpers/errorHandler";

// prettier-ignore
async function getArticles({ author, headers, limit = 3, location, page = 0, status, tagName, username }) {
  try {
    const url = {
      favorites: `api/articles?favorited=${username}&&limit=${limit}&&offset=${page}`,
      feed: `api/articles/feed?limit=${limit}&&offset=${page}`,
      global: `api/articles?limit=${limit}&&offset=${page}`,
      profile: `api/articles?author=${username}&&limit=${limit}&&offset=${page}`,
      tag: `api/articles?tag=${tagName}&&limit=${limit}&&offset=${page}`,
    };

    // If status parameter is provided, use direct API call
    if (status) {
      const apiUrl = `api/articles?author=${author}&&status=${status}&&limit=${limit}&&offset=${page}`;
      const { data } = await axios({ url: apiUrl, headers });
      return data;
    }

    const { data } = await axios({ url: url[location], headers });

    return data;
  } catch (error) {
    errorHandler(error);
  }
}

export default getArticles;
