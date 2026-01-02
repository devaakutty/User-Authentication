const express = require("express");
const router = express.Router();
const User = require("../models/User");


//Register in user

router.post("/", async (req,  res) =>{
  try{
    const user = new User(req.body);
    const saved = user.save();

    res.status(201).json({
      message: "User register",
      user:{
        id : saved._id,
        name : saved.name,
        email : saved.email,
      },
    });
  }catch(err){
    if(err.code === 11000){
      return res.status(400).json({error:"Email already exists"});
    }
    res.status(500).json({error :err.message});
  }
});

// CREATE USER Login
router.post("/login", async (req, res) => {
  try {
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({error:"user not found"});
    }
    if(user.password !==password){
      return res.status(401).json({error:"invalid password"})
    }

    res.status(200).json({
      message:"Login Successful",
      user:{
        id:user.id,
        name :user.name,
        email:user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL USERS
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE USER
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE USER
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
