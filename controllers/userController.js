const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");

const getUserController = async (req, res) => {
  try {
    const { id } = req?.body;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    //hide password
    user.password = undefined;
    res.status(200).send({
      success: true,
      message: "User get successfully",
      user,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Error in getting user API",
      err,
    });
  }
};

const updateUserController = async (req, res) => {
  try {
    // find user
    const user = await userModel.findById({ _id: req.body.id });
    //validation
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "user not found",
      });
    }
    //update
    const { userName, address, phone } = req.body;
    if (userName) user.userName = userName;
    if (address) user.address = address;
    if (phone) user.phone = phone;
    //save user
    await user.save();
    res.status(200).send({
      success: true,
      message: "USer Updated SUccessfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Udpate Userr API",
      error,
    });
  }
};

const updatePasswordController = async (req, res) => {
  try {
    console.log("Got the request")
    const user = await userModel.findById(req.body.id);
    if (!user) {
      return res.status(400).send({
        success: false,
        message: "Can't find the user",
      });
    }

    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(500).send({
        success: false,
        message: "Please Provide Old or New PasswOrd",
      });
    }
    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(500).send({
        success: false,
        message: "Invalid Old Password",
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(newPassword, salt);
    user.password = hashPassword;
    await user.save();
    res.status(200).send({
      success: true,
      message: "Password Updated!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in reseting password",
      error,
    });
  }
};

const resetPasswordController = async (req, res) => {
  try{
    const {email, newPassword, answer} = req.body;

    if(!email || !newPassword || !answer){
      return res.status(500).send({
        success: false,
        message: "Please provide all the field"
      })
    }

    const user = await userModel.findOne({email, answer});

    if(!user){
      return res.status(404).send({
        success: false,
        message: "User not found or invalid answer"
      })
    }
    
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(newPassword, salt);

    user.password = hashPassword;
    await user.save();
    user.password = undefined

    res.status(200).send({
      success: true,
      message: "Password changed successfully",
      user
    })
    
  }
  catch(error){
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Password reset API",
      error
    })
  }
}

const deleteUserProfileController = async (req, res) => {
  try{
    const deletedUser = await userModel.findByIdAndDelete(req.body.id);
    if (!deletedUser) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Your account has been deleted",
    });
  }
  catch(error){
    console.log(error);
    res.status(500).send({
      success: true,
      message: "Error in deleting Profile",
      error
    })
  }
}

module.exports = {
  getUserController,
  updateUserController,
  updatePasswordController,
  resetPasswordController,
  deleteUserProfileController
};
