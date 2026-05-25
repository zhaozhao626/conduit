import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticleMeta from "../../components/ArticleMeta/ArticleMeta";

const author = {
  username: "jane",
  image: "",
  bio: "Writer",
  followersCount: 2,
  following: false,
};

function renderArticleMeta(props = {}) {
  return render(
    <MemoryRouter>
      <ArticleMeta
        author={author}
        createdAt="2020-01-01T12:11:08.212Z"
        {...props}
      />
    </MemoryRouter>,
  );
}

it("should display article word count when provided", () => {
  renderArticleMeta({ wordCount: 42 });

  expect(screen.getByText("42 words")).toBeInTheDocument();
});

it("should display singular word count", () => {
  renderArticleMeta({ wordCount: 1 });

  expect(screen.getByText("1 word")).toBeInTheDocument();
});

it("should not display word count when it is not provided", () => {
  renderArticleMeta();

  expect(screen.queryByText(/words?/)).not.toBeInTheDocument();
});
