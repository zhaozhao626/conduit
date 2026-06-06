const migration = require("./20260606000002-add-readingTimeMinutes-to-articles");

describe("readingTimeMinutes migration", () => {
  test("adds and removes a required INTEGER readingTimeMinutes column", async () => {
    const queryInterface = {
      addColumn: vi.fn().mockResolvedValue(undefined),
      removeColumn: vi.fn().mockResolvedValue(undefined),
    };
    const Sequelize = { INTEGER: "INTEGER" };

    await migration.up(queryInterface, Sequelize);
    await migration.down(queryInterface, Sequelize);

    expect(queryInterface.addColumn).toHaveBeenCalledWith(
      "Articles",
      "readingTimeMinutes",
      {
        type: "INTEGER",
        allowNull: false,
        defaultValue: 1,
      },
    );
    expect(queryInterface.removeColumn).toHaveBeenCalledWith(
      "Articles",
      "readingTimeMinutes",
    );
  });
});
