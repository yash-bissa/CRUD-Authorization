const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  createpostController,
  getMyPostsController,
  updatePostController,
  deletePostController,
} = require("../controller/post.controller");

const router = express.Router();

router.post("/", authMiddleware ,createpostController);
router.get("/",authMiddleware,getMyPostsController);
router.put("/:id",authMiddleware,updatePostController);
router.delete("/:id",authMiddleware,deletePostController)

module.exports = router;