const { DataTypes, Sequelize } = require("sequelize");
const defineArticle = require("./Article");

describe("Article coverImage model field", () => {
  let sequelize;
  let Article;

  beforeEach(() => {
    sequelize = new Sequelize("postgres://user:pass@example.com:5432/db", {
      dialect: "postgres",
      logging: false,
    });
    Article = defineArticle(sequelize, DataTypes);
  });

  afterEach(async () => {
    await sequelize.close();
  });

  test("declares and serializes nullable coverImage values", () => {
    expect(Article.rawAttributes.coverImage).toMatchObject({
      type: expect.any(DataTypes.TEXT),
      allowNull: true,
      defaultValue: null,
    });

    const withoutCover = Article.build({
      slug: "without-cover",
      title: "Without cover",
      description: "No image",
      body: "Body",
    });
    const withCover = Article.build({
      slug: "with-cover",
      title: "With cover",
      description: "Has image",
      body: "Body",
      coverImage: "https://example.com/cover.png",
    });

    expect(withoutCover.toJSON()).toMatchObject({ coverImage: null });
    expect(withCover.toJSON()).toMatchObject({
      coverImage: "https://example.com/cover.png",
    });
  });
});
