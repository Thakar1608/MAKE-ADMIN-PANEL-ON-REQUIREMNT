import User from "../models/User.js";
import jwt from "jsonwebtoken";


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key_123', {
    expiresIn: '30d',
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists.!!" });
    }

    
    const userCount = await User.countDocuments({});
    const role = userCount === 0 ? 'admin' : 'user';

    const user = await User.create({
      name,
      email,
      password, 
      role
    });

    res.status(201).json({
      message: "User Registered successfully.!",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};


export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists.!!" });
    }

    const user = await User.create({
      name,
      email,
      password, 
      role: role || 'user'
    });

    res.status(201).json({ message: "User created successfully!", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password.!!" });
    }

    
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password.!!" });
    }

    res.status(200).json({
      message: "Logged in successfully.!",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.status(200).json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};


export const updateUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    
    user.role = user.role === 'admin' ? 'user' : 'admin';
    await user.save();

    res.status(200).json({ message: "User role updated successfully!", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};


export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete your own admin account" });
    }

    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error.!" });
  }
};
