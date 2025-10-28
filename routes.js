import express from "express";
import { login, logout, signup } from "./api/auth.js";
import {
  createpost,
  deleteAllPost,
  deletePost,
  getAllPost,
  postByUdserId,
  updatePost,
} from "./api/post.js";
import multer from "multer";
import { storag } from "./lib/multer.js";
import { verifyToken } from "./lib/tokenManagement.js";
const uploads = multer({ storage: storag });
export const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.get("/getPost", verifyToken, postByUdserId);
router.get("/getAllPost", getAllPost);
router.delete("/deletePostById", verifyToken, deletePost);
router.delete("/deleteAllPost", verifyToken, deleteAllPost);
router.patch(
  "/updatePost/:postId",
  verifyToken,
  uploads.single("image"),
  updatePost
);
router.post("/post", verifyToken, uploads.single("image"), createpost);
