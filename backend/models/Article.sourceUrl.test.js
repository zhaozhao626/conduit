const Sequelize = require("sequelize");
const defineArticle = require("./Article");

describe("Article sourceUrl model field", () => {
  test("declares and serializes sourceUrl", () => {
    const sequelize = new Sequelize("database", "username", "password", {
      dialect: "postgres",
      logging: false,
    });
    const Article = defineArticle(sequelize, Sequelize.DataTypes);

    const article = Article.build({
      slug: "source-url",
      title: "Source URL",
      description: "A sourced article",
      body: "Body",
      sourceUrl: "https://example.com/source",
    });

    expect(Article.rawAttributes.sourceUrl).toBeDefined();
    expect(article.toJSON()).toMatchObject({
      slug: "source-url",
      sourceUrl: "https://example.com/source",
    });
  });
});
