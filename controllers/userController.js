const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const dotEnv = require("dotenv");
 

const User = require('../models/User');

dotEnv.config();
const secretKey = process.env.MY_SECRET_KEY;

const userRegister = async (req, res) => {
    const { username, email, password, gender, address } = req.body;

    try {
        const userEmail = await User.findOne({ email });
        if (userEmail) {
            return res.status(400).json("Email already taken");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            gender,
            address
        });

        await newUser.save();
        res.status(200).json({ message: "User register successfully" });
        console.log("registered");

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const userLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        const token = jwt.sign({ userId: user._id }, secretKey, { expiresIn: "80h" });

        const userId = user._id;
        res.status(200).json({ success: "Login successful", token, userId });
        console.log(`login email ${email}`);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};



const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password"); // hide password
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};



module.exports = { userRegister, userLogin, getUserProfile };
