import Posts from "../models/post.js";

export const createpost = async (req, res) => {
  const { title, content } = req.body;
  const image = req.file?.filename;
  const user = req.user;
  console.log(user);
  try {
    if (!image || !title || !content) {
      return res
        .status(400)
        .json({ success: false, message: "All filled is required" });
    }
    const post = await Posts.create({
      title,
      image,
      content,
      userId: user.id,
    });

    return res
      .status(201)
      .json({ success: true, message: "Post successfully", post });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error });
  }
};
export const postByUdserId = async (req, res) => {
  const user = req.user;
  const id = user.id;
  try {
    const post = await Posts.findByPk(id);
    return res
      .status(200)
      .json({ success: true, message: "post geted successfully", post });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error });
  }
};
export const getAllPost = async (req, res) => {
  try {
    const post = await Posts.findAll();
    return res
      .status(200)
      .json({ success: true, message: "post geted successfully", post });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error });
  }
};
export const deletePost = async (req, res) => {
  const user = req.user;
  const userId = user.id;
  const { postId } = req.body;
  console.log(user)
  try {
    if (!postId) {
      return res.status(400).json({
        success: false,
        message: "Post id is required",
      });
    }
    const post = await Posts.findOne({ where: { id: postId } });
    if (!post) {
      return res.status(400).json({ success: false, message: "Post is not found" });
    }
    if (post.userId != userId) {
      return res.status(400).json({
        success: false,
        message: "Owner of this post can only able to delete",post
      });
    }
    const deleted = await Posts.destroy({ where: { id: postId } });
    return res
      .status(200)
      .json({ success: true, message: "Post deleted successfully", deleted });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
export const deleteAllPost = async (req, res) => {
  const user = req.user;
  const id = user.id;
  const { postId } = req.body;
  try {
    if (!postId) {
      return res.json.status({
        success: false,
        message: "Post id is required",
      });
    }
    const post = await Posts.findOne({ where: { id: postId } });
    if (!post) {
      return res.json.status({ success: false, message: "Post is not found" });
    }
    if (post.userId != id) {
      return res.json.status({
        success: false,
        message: "Owner of this post can obly delete",
      });
    }
    const deleted = await Posts.destroy({ where: { userId: id } });
    return res
      .status(200)
      .json({ success: true, message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePost = async (req, res) => {
  const user = req.user;
  const id = user.id;
  const { postId } = req.params;
  const updateData = req.body;
  try {
    if (!postId) {
      return res.json.status({
        success: false,
        message: "Post id is required",
      });
    }
    const post = await Posts.findOne({ where: { id: postId } });
    if (!post) {
      return res.json.status({ success: false, message: "Post is not found" });
    }
    if (post.userId != id) {
      return res.json.status({
        success: false,
        message: "Owner of this post can obly delete",
      });
    }
    await post.update(updateData);
    return res.status(201).json({
      success: true,
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
