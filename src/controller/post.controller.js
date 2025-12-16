const postModel = require("../models/post.model");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

async function postController(req,res){

    const {title,content} = req.body;
}