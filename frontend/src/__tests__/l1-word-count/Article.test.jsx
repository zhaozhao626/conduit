import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AuthProvider from "../../context/AuthContext";
import Article from "../../routes/Article/Article";

const article = {
  title: "Word count article",
  body: "# Heading\n\nThis article has **five** words.",
  tagList: ["test"],
  createdAt: "2020-01-01T12:11:08.212Z",
  favoritesCount: 0,
  favorited: false,
  slug: "word-count-article",
  author: {
    username: "jane",
    image: "",
    bio: "Writer",
    followersCount: 0,
    following: false,
  },
};

it("should show computed word count on the article page", () => {
  render(
    <AuthProvider>
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/article/word-count-article",
            state: article,
          },
        ]}
      >
        <Routes>
          <Route path="/article/:slug" element={<Article />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

  expect(screen.getAllByText("6 words")).toHaveLength(2);
});
