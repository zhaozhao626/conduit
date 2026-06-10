'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('CommentLikes', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      commentId: {
        type: Sequelize.INTEGER,
        references: { model: 'Comments', key: 'id' },
        onDelete: 'CASCADE',
      },
      userId: {
        type: Sequelize.INTEGER,
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE',
      },
      createdAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('CommentLikes', ['commentId', 'userId'], { unique: true });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('CommentLikes');
  },
};
