const migration = require("./20260606000003-add-sourceUrl-to-articles");

describe("sourceUrl migration", () => {
  test("adds and removes a nullable sourceUrl column", async () => {
    const queryInterface = {
      addColumn: vi.fn().mockResolvedValue(),
      removeColumn: vi.fn().mockResolvedValue(),
    };
    const Sequelize = {
      STRING: vi.fn((length) => ({ key: "STRING", length })),
    };

    await migration.up(queryInterface, Sequelize);
    await migration.down(queryInterface, Sequelize);

    expect(queryInterface.addColumn).toHaveBeenCalledWith(
      "Articles",
      "sourceUrl",
      {
        allowNull: true,
        type: { key: "STRING", length: 2048 },
      },
    );
    expect(queryInterface.removeColumn).toHaveBeenCalledWith(
      "Articles",
      "sourceUrl",
    );
  });
});
