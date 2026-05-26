"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    // Create CommentLikes table
    await queryInterface.createTable("CommentLikes", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      commentId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Comments",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });

    // Add unique index for idempotency
    await queryInterface.addIndex("CommentLikes", ["userId", "commentId"], {
      unique: true,
      name: "comment_likes_user_comment_unique",
    });

    // Add likeCount to Comments table
    await queryInterface.addColumn("Comments", "likeCount", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Comments", "likeCount");
    await queryInterface.dropTable("CommentLikes");
  },
};
