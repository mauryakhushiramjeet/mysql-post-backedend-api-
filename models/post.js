import { DataTypes } from "sequelize";
import databaseConnection from "../dbConfig.js";
import User from "./User.js";
const Posts = databaseConnection.define("Post", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

User.hasMany(Posts, { foreignKey: "userId" });
Posts.belongsTo(User, { foreignKey: "userId" });
export default Posts;
