'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Check if column already exists to make migration idempotent
    const tableDescription = await queryInterface.describeTable('Articles');
    if (!tableDescription.coverImage) {
      await queryInterface.addColumn('Articles', 'coverImage', {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null
      });
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Articles', 'coverImage');
  }
};