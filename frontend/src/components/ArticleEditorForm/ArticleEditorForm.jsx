import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getArticle from "../../services/getArticle";
import setArticle from "../../services/setArticle";
import FormFieldset from "../FormFieldset";

const emptyForm = { title: "", description: "", body: "", coverImage: "", tagList: "", status: "published" };

function ArticleEditorForm() {
  const { state } = useLocation();
  const [{ title, description, body, coverImage, tagList, status }, setForm] =
    useState(state || emptyForm);
  const [errorMessage, setErrorMessage] = useState("");
  const { isAuth, headers, loggedUser } = useAuth();

  const navigate = useNavigate();
  const { slug } = useParams();

  useEffect(() => {
    const redirect = () => navigate("/", { replace: true, state: null });
    if (!isAuth) return redirect();

    if (state || !slug) return;

    getArticle({ headers, slug })
      .then(({ author: { username }, body, coverImage, description, status, tagList, title }) => {
        if (username !== loggedUser.username) redirect();

        setForm({ body, description, coverImage, status, tagList, title });
      })
      .catch(console.error);

    return () => setForm(emptyForm);
  }, [headers, isAuth, loggedUser.username, navigate, slug, state]);

  const inputHandler = (e) => {
    const type = e.target.name;
    const value = e.target.value;

    setForm((form) => ({ ...form, [type]: value }));
  };

  const tagsInputHandler = (e) => {
    const value = e.target.value;

    setForm((form) => ({ ...form, tagList: value.split(/,| /) }));
  };

  const submitArticle = (targetStatus) => {
    setArticle({
      headers,
      slug,
      body,
      coverImage,
      description,
      status: targetStatus,
      tagList,
      title,
    })
      .then((slug) => navigate(targetStatus === "draft" ? "/" : `/article/${slug}`))
      .catch(setErrorMessage);
  };

  const formSubmit = (e) => {
    e.preventDefault();
    submitArticle("published");
  };

  const handleSaveDraft = () => {
    submitArticle("draft");
  };

  return (
    <form onSubmit={formSubmit}>
      <fieldset>
        {errorMessage && <span className="error-messages">{errorMessage}</span>}
        {status === "draft" && (
          <div className="draft-badge">
            <i className="ion-edit"></i> 草稿
          </div>
        )}
        <FormFieldset
          placeholder="Article Title"
          name="title"
          value={title}
          handler={inputHandler}
        ></FormFieldset>

        <FormFieldset
          normal
          placeholder="What's this article about?"
          name="description"
          required
          value={description}
          handler={inputHandler}
        ></FormFieldset>

        <fieldset className="form-group">
          <textarea
            className="form-control"
            rows="8"
            placeholder="Write your article (in markdown)"
            name="body"
            required
            value={body}
            onChange={inputHandler}
          ></textarea>
        </fieldset>

        <FormFieldset
          normal
          placeholder="Cover image URL"
          name="coverImage"
          type="url"
          value={coverImage}
          handler={inputHandler}
        />

        <FormFieldset
          normal
          placeholder="Enter tags"
          name="tags"
          value={tagList}
          handler={tagsInputHandler}
        >
          <div className="tag-list"></div>
        </FormFieldset>

        <button
          className="btn btn-lg pull-xs-right btn-outline-secondary"
          type="button"
          onClick={handleSaveDraft}
        >
          Save Draft
        </button>
        <button className="btn btn-lg pull-xs-right btn-primary" type="submit">
          {slug && status === "draft" ? "Publish" : slug ? "Update Article" : "Publish Article"}
        </button>
      </fieldset>
    </form>
  );
}

export default ArticleEditorForm;
