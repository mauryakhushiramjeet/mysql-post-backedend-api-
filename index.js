import express from "express";
import databaseConnection from "./dbConfig.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { router } from "./routes.js";
const app = express();
const port = 8085;
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, // allow cookie to be send with request
  })
);
databaseConnection
  .sync({ alter: true })
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log(`Database connection failed ${error.message}`);
  });
app.listen(port, () => {
  console.log(`server is listen on port ${port}`);
});
app.use("/api", router);
app.get("/", (req, res) => {
  res.send("server is run sucessfully");
});
