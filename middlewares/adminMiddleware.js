const userModel = require("../models/userModel");

const adminMiddleware = async (req, res, next) => {
  try {
    const userId = req.body.id; // coming from authMiddleware

    if (!userId) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized: No user id found in token",
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    if (user.userType !== "admin") {
      return res.status(403).send({
        success: false,
        message: "Access denied: Admins only",
      });
    }

    next();
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Not authorised",
      error,
    });
  }
};

module.exports = adminMiddleware;
