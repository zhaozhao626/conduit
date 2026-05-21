"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("CommentLikes", {
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Users", key: "id" },
        onDelete: "CASCADE",
      },
      commentId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Comments", key: "id" },
        onDelete: "CASCADE",
      },
    });

    await queryInterface.addConstraint("CommentLikes", {
      fields: ["userId", "commentId"],
      type: "unique",
      name: "unique_comment_like",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("CommentLikes");
  },
};
