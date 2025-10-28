import { Sequelize } from "sequelize";
const databaseConnection = new Sequelize(
  "mysql_database",
  "root",
  "Khushi@32111",
  {
    host: "localhost",
    dialect: "mysql",
  }
);
export default databaseConnection;
