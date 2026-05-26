'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await Promise.all([
      queryInterface.addColumn('Articles', 'image', {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
      }),
      queryInterface.addColumn('Articles', 'status', {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'published',
      }),
    ]);
  },

  async down(queryInterface, Sequelize) {
    await Promise.all([
      queryInterface.removeColumn('Articles', 'image'),
      queryInterface.removeColumn('Articles', 'status'),
    ]);
  },
};
