import { render, screen } from "@testing-library/react";
import Article from "./Article";

const routerState = vi.hoisted(() => ({
  locationState: null,
  navigate: vi.fn(),
}));

vi.mock("react-router-dom", () => ({
  Outlet: () => null,
  useLocation: () => ({ state: routerState.locationState }),
  useNavigate: () => routerState.navigate,
  useParams: () => ({ slug: "article-slug" }),
}));

vi.mock("markdown-to-jsx", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock("../../components/ArticleMeta", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock("../../components/ArticlesButtons", () => ({
  default: () => null,
}));
vi.mock("../../components/ArticleTags", () => ({
  default: () => null,
}));
vi.mock("../../components/BannerContainer", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: null, isAuth: false }),
}));
vi.mock("../../services/getArticle", () => ({
  default: vi.fn(),
}));

const baseArticle = {
  author: { username: "author" },
  body: "Article body",
  createdAt: "2026-06-06T00:00:00.000Z",
  tagList: [],
  title: "Article title",
};

describe("Article detail coverImage rendering", () => {
  test("renders an accessible cover image when present", () => {
    routerState.locationState = {
      ...baseArticle,
      coverImage: "https://example.com/cover.png",
    };

    render(<Article />);

    expect(screen.getByRole("img", { name: "Cover for Article title" })).toHaveAttribute(
      "src",
      "https://example.com/cover.png",
    );
  });

  test("does not render a cover image when absent", () => {
    routerState.locationState = { ...baseArticle, coverImage: null };

    render(<Article />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});

describe("Article detail readingTimeMinutes rendering", () => {
  test("renders reading time when present", () => {
    routerState.locationState = {
      ...baseArticle,
      readingTimeMinutes: 5,
    };

    render(<Article />);

    expect(screen.getByText("5 min read")).toBeInTheDocument();
  });

  test("does not render reading time when absent", () => {
    routerState.locationState = { ...baseArticle };

    render(<Article />);

    expect(screen.queryByText(/min read/)).not.toBeInTheDocument();
  });
});
