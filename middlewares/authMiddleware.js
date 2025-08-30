const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, function (err, decoded) {
      if (err) {
        return res.status(400).send({
          success: false,
          message: "Error in loggin in",
        });
      } else {
// if you still want it in body, ensure body exists
        if (!req.body) req.body = {};
        req.body.id = decoded.id;
        next();
      }
    });
  } catch (err) {
    console.log("Error", err);
    res.status(500).send({
      success: false,
      message: "Error in Auth API",
      err,
    });
  }
};
