import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getArticle from "../../services/getArticle";
import setArticle from "../../services/setArticle";
import FormFieldset from "../FormFieldset";

const emptyForm = { title: "", description: "", body: "", tagList: "", coverImage: "" };

function ArticleEditorForm() {
  const { state } = useLocation();
  const [{ title, description, body, tagList, coverImage }, setForm] = useState(
    state || emptyForm,
  );
  const [articleStatus, setArticleStatus] = useState(state?.status || "published");
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const { isAuth, headers, loggedUser } = useAuth();

  const navigate = useNavigate();
  const { slug } = useParams();

  useEffect(() => {
    const redirect = () => navigate("/", { replace: true, state: null });
    if (!isAuth) return redirect();

    if (state || !slug) return;

    getArticle({ headers, slug })
      .then(({ author: { username }, body, description, tagList, title, coverImage, status }) => {
        if (username !== loggedUser.username) redirect();

        setForm({ body, description, tagList, title, coverImage: coverImage || "" });
        setArticleStatus(status || "published");
      })
      .catch(console.error);

    return () => {
      setForm(emptyForm);
      setArticleStatus("published");
    };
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

  const handleSaveDraft = () => {
    setSaving(true);
    setErrorMessage("");

    setArticle({ headers, slug, body, description, tagList, title, coverImage, status: "draft" })
      .then((slug) => navigate(`/article/${slug}`))
      .catch(setErrorMessage)
      .finally(() => setSaving(false));
  };

  const formSubmit = (e) => {
    e.preventDefault();

    setArticle({ headers, slug, body, description, tagList, title, coverImage, status: "published" })
      .then((slug) => navigate(`/article/${slug}`))
      .catch(setErrorMessage);
  };

  return (
    <form onSubmit={formSubmit}>
      <fieldset>
        {errorMessage && <span className="error-messages">{errorMessage}</span>}
        <FormFieldset
          placeholder="Article Title"
          name="title"
          value={title}
          handler={inputHandler}
        ></FormFieldset>

        <FormFieldset
          name="coverImage"
          placeholder="Cover image URL (optional)"
          value={coverImage}
          handler={inputHandler}
        ></FormFieldset>

        <FormFieldset
          normal
          placeholder="What's this article about?"
          name="description"
          value={description}
          handler={inputHandler}
        ></FormFieldset>

        <fieldset className="form-group">
          <textarea
            className="form-control"
            rows="8"
            placeholder="Write your article (in markdown)"
            name="body"
            value={body}
            onChange={inputHandler}
          ></textarea>
        </fieldset>

        <FormFieldset
          normal
          placeholder="Enter tags"
          name="tags"
          value={tagList}
          handler={tagsInputHandler}
        >
          <div className="tag-list"></div>
        </FormFieldset>

        <div className="article-editor-buttons">
          {slug && articleStatus !== "draft" ? (
            <button className="btn btn-lg pull-xs-right btn-primary" type="submit">
              Update Article
            </button>
          ) : (
            <>
              <button
                className="btn btn-lg btn-outline-secondary"
                type="button"
                onClick={handleSaveDraft}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Draft"}
              </button>
              <button className="btn btn-lg pull-xs-right btn-primary" type="submit">
                Publish Article
              </button>
            </>
          )}
        </div>
      </fieldset>
    </form>
  );
}

export default ArticleEditorForm;
