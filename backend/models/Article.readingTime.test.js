const { DataTypes, Sequelize } = require("sequelize");
const defineArticle = require("./Article");

describe("Article readingTimeMinutes model field", () => {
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

  test("declares and serializes readingTimeMinutes with a default value", () => {
    expect(Article.rawAttributes.readingTimeMinutes).toMatchObject({
      type: expect.any(DataTypes.INTEGER),
      allowNull: false,
      defaultValue: 1,
    });

    const article = Article.build({
      slug: "reading-time",
      title: "Reading time",
      description: "Shows time",
      body: "Body",
    });

    expect(article.toJSON()).toMatchObject({ readingTimeMinutes: 1 });
  });
});
