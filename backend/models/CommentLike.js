"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class CommentLike extends Model {
    static associate({ User, Comment }) {
      this.belongsTo(User, { foreignKey: "userId" });
      this.belongsTo(Comment, { foreignKey: "commentId" });
    }
  }
  CommentLike.init(
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      commentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "CommentLike",
      timestamps: true,
      updatedAt: false,
      indexes: [
        {
          unique: true,
          fields: ["userId", "commentId"],
        },
      ],
    },
  );
  return CommentLike;
};
