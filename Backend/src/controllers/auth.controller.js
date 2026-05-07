const userModel = require("../models/user.model");
const tokenBlackListModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


/**
 * @name registerUser
 * @description registers a new user, expects username, email and password in request body
 * @access public
 */
async function registerUser(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            status: false,
            message: "Please provide username, email and password"
        });
    }

    const userExists = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (userExists) {
        return res.status(400).json({
            status: false,
            message: "User already exists with this email address or username"
        });
    }

    try {
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            username,
            email,
            password: hashPassword
        });

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        return res.status(201).json({
            status: true,
            message: "User registered successfully",
            user: {
                id: user._id, username: user.username, email: user.email
            },
            token
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Error creating user",
            details: err.message
        });
    }
}

/**
 * @name loginUser
 * @description logins a user, expects email and password in request body 
 * @access public
 */
async function loginUser(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            status: false,
            message: "Please provide email and password to login"
        });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        
        return res.status(200).json({
            status: true,
            message: "User logged-in successfully",
            user: {
                id: user._id, username: user.username, email: user.email
            },
            token
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Error logging-in user",
            details: err.message
        });
    }
}

/**
 * @name logoutUser
 * @description clears token from user cookie and add token in blacklist
 * @access public 
 */
async function logoutUser(req, res) {
    const token = req.cookies.token;

    try {
        if (token) {
            await tokenBlackListModel.create({ token });
        }

        res.clearCookie("token");

        return res.status(200).json({
            status: true,
            message: "User logged-out successfully",
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Error logging-out user",
            details: err.message
        });
    }
}

/**
 * @name getUserDetails
 * @description get the current logged-in user details
 * @access private 
 */
async function getUserDetails(req, res) {
    try {
        const user = await userModel.findById(req.user.id);

        return res.status(200).json({
            status: true,
            message: "User details fetched successfully",
            user: {
                id: user._id, username: user.username, email: user.email
            }
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Error fetching user details",
            details: err.message
        });
    }
}

module.exports = { registerUser, loginUser, logoutUser, getUserDetails }
