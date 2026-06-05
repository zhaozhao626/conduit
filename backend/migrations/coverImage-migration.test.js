const migration = require("./20260606000001-add-coverImage-to-articles");

describe("coverImage migration", () => {
  test("adds and removes a nullable TEXT coverImage column", async () => {
    const queryInterface = {
      addColumn: vi.fn().mockResolvedValue(undefined),
      removeColumn: vi.fn().mockResolvedValue(undefined),
    };
    const Sequelize = { TEXT: "TEXT" };

    await migration.up(queryInterface, Sequelize);
    await migration.down(queryInterface, Sequelize);

    expect(queryInterface.addColumn).toHaveBeenCalledWith("Articles", "coverImage", {
      type: "TEXT",
      allowNull: true,
      defaultValue: null,
    });
    expect(queryInterface.removeColumn).toHaveBeenCalledWith("Articles", "coverImage");
  });
});
