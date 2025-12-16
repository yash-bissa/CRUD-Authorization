const postModel = require("../models/post.model");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

async function createpostController(req,res){

    try{const {title,content} = req.body;

    if(!title || !content){
        return res.status(400).json({
            message:"title and content required"
        })
    };

    const post = await postModel.create({
        title,content,user: req.user._id
    })

    return res.status(201).json({
        message:"Post created Successfully",
        post
    })
    }catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Server error"
    });
}

 };

 async function getMyPostsController(req, res){
    try{
        const posts = await postModel.find({
            user: req.user._id
        })

        return res.status(201).json({
            message:"your post is this",
            posts
        })
    }catch(err){
        console.log(err);
        
    }
    
 }

 async function updatePostController(req,res){
    try{
        const postId = req.params.id;
        const {title,content} = req.body;

        const post = await postModel.findById(postId);

        if(!post){
            return res.status(400).json({
                message:"post not found"
            })
        }

        if(post.user.toString() !== req.user._id.toString()){
            return res.status(400).json({
                message:"you are not allowed to update this post"
            })
        }

        post.title = title || post.title;
        post.content = content || post.content;

        await post.save();

        return res.status(201).json({
            message:"post updated successfully"
        })


     }catch(err){
        console.log(err);
        return res.status(500).json({
          message: "Server error"
         });
    }

 }

 async function deletePostController(req,res){

    try{
        const postId = req.params.id;

        const post = await postModel.findById(postId);

        if(!post){
            return res.status(404).json({
                message:"post not found"
            })
        }

        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                message:"You are not allowed to delete this Post"
            })
        }

        await post.deleteOne();

        return res.status(200).json({
            message:"Post Deleted Successfully"
        });
    }catch(err){
        console.log(err);
        return res.status(500).json({
          message: "Server error"
         });
    }

 }

 module.exports = {
    createpostController,getMyPostsController,updatePostController,deletePostController
 }