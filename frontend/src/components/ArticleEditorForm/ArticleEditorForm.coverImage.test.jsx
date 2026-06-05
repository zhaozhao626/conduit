import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ArticleEditorForm from "./ArticleEditorForm";
import setArticle from "../../services/setArticle";

const routerState = vi.hoisted(() => ({
  locationState: null,
  navigate: vi.fn(),
  params: {},
}));

vi.mock("react-router-dom", () => ({
  useLocation: () => ({ state: routerState.locationState }),
  useNavigate: () => routerState.navigate,
  useParams: () => routerState.params,
}));

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { authorization: "Token test" },
    isAuth: true,
    loggedUser: { username: "author" },
  }),
}));

vi.mock("../../services/getArticle", () => ({
  default: vi.fn(),
}));

vi.mock("../../services/setArticle", () => ({
  default: vi.fn().mockResolvedValue("created-slug"),
}));

describe("ArticleEditorForm coverImage submission", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    routerState.locationState = null;
    routerState.params = {};
  });

  test("submits the optional coverImage URL with article payload", async () => {
    const user = userEvent.setup();
    render(<ArticleEditorForm />);

    await user.type(screen.getByPlaceholderText("Article Title"), "Cover story");
    await user.type(
      screen.getByPlaceholderText("What's this article about?"),
      "A cover image article",
    );
    await user.type(
      screen.getByPlaceholderText("Cover image URL (optional)"),
      "https://example.com/cover.png",
    );
    await user.type(
      screen.getByPlaceholderText("Write your article (in markdown)"),
      "Article body",
    );
    await user.type(screen.getByPlaceholderText("Enter tags"), "cover");
    await user.click(screen.getByRole("button", { name: "Publish Article" }));

    expect(setArticle).toHaveBeenCalledWith(
      expect.objectContaining({
        body: "Article body",
        coverImage: "https://example.com/cover.png",
        description: "A cover image article",
        tagList: ["cover"],
        title: "Cover story",
      }),
    );
    expect(routerState.navigate).toHaveBeenCalledWith("/article/created-slug");
  });

  test("backfills an existing coverImage for editing", () => {
    routerState.locationState = {
      body: "Body",
      coverImage: "https://example.com/existing.png",
      description: "Description",
      tagList: [],
      title: "Existing article",
    };
    routerState.params = { slug: "existing-article" };

    render(<ArticleEditorForm />);

    expect(screen.getByPlaceholderText("Cover image URL (optional)")).toHaveValue(
      "https://example.com/existing.png",
    );
  });
});
