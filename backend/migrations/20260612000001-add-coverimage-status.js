'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Articles', 'coverImage', {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn('Articles', 'status', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'published',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Articles', 'coverImage');
    await queryInterface.removeColumn('Articles', 'status');
  },
};
