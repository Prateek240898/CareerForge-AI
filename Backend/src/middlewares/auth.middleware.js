const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blacklist.model");

async function authUser(req, res, next) {
    const token = req.cookies.token;
    
    if (!token) {
        return res.status(401).json({
            status: false,
            message: "Token is missing"
        });
    }

    try {
        const isTokenBlacklisted = await tokenBlackListModel.findOne({ token });
        
        if (isTokenBlacklisted) {
            return res.status(401).json({
                status: false,
                message: "Invalid or Expired Token"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(401).json({
            status: false,
            message: "Invalid or Expired Token"
        });
    }
}

module.exports = { authUser };