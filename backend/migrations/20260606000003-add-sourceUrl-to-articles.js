"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Articles", "sourceUrl", {
      allowNull: true,
      type: Sequelize.STRING(2048),
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("Articles", "sourceUrl");
  },
};
