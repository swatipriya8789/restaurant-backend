const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");
const createFood = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      imageUrl,
      foodTag,
      code,
      isAvailabe,
      restaurant,
      rating,
      ratingCount,
    } = req.body;

    if (!title || !description || !price) {
      return res.status(400).send({
        success: false,
        message: "Title, description, price, and category are required",
      });
    }

    const newFood = await new foodModel({
      title,
      description,
      price,
      imageUrl,
      foodTag,
      code,
      isAvailabe,
      restaurant,
      rating,
      ratingCount,
    }).save();

    res.status(201).send({
      success: true,
      message: "food is added successfully",
      data: newFood,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in create food API",
      error,
    });
  }
};

const getAllFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }
    res.status(201).send({
      success: true,
      data: foods,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in all food api",
    });
  }
};

const getSingleFood = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Please the id of food",
      });
    }

    const food = await foodModel.findById(id);

    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Error in finding food",
      });
    }

    res.status(201).send({
      success: true,
      message: "Found the message",
      data: food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in find food API",
    });
  }
};

const getFoodByRestaurant = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Provide id of restaurant",
      });
    }
    const rest = await foodModel.find({});
    console.log(rest);
    const food = await foodModel.find({ restaurant: id });
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food not found for the restaurant",
      });
    }

    res.status(200).send({
      success: true,
      data: food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in finding food by restaurant",
      error,
    });
  }
};

const updateFood = async (req, res) => {
  try {
    const foodID = req.params.id;
    if (!foodID) {
      return res.status(404).send({
        success: false,
        message: "id of the food is not found",
      });
    }

    const food = await foodModel.findById(foodID);
    if (!food) {
      return res.status(404).send({
        success: true,
        message: "Food not found",
      });
    }

    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      catgeory,
      code,
      isAvailabe,
      resturnat,
      rating,
    } = req.body;

    const updateFood = await foodModel.findByIdAndUpdate(
      foodID,
      {
        title,
        description,
        price,
        imageUrl,
        foodTags,
        catgeory,
        code,
        isAvailabe,
        resturnat,
        rating,
      },
      { new: true }
    );

    res.status(200).send({
      success: true,
      message: "Food Item Was Updated",
      updateFood,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in creating update food API",
      error,
    });
  }
};

const deleteFood = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(404).send({
        success: false,
        message: "Please provide the id of the food",
      });
    }

    const food = await foodModel.findById(foodId);
    if (!food) {
      return res.status(400).send({
        success: false,
        message: "Food not found",
      });
    }

    const isDeleted = await foodModel.findByIdAndDelete(food);
    console.log(isDeleted);
    res.status(200).send({
      success: true,
      message: "Food Item Dleeted ",
    });
  } catch (error) {}
};

const placeOrder = async (req, res) => {
  try {
    const { cart } = req.body;
    if (!cart) {
      return res.status(500).send({
        success: false,
        message: "please food cart or payemnt method",
      });
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const newOrder = new orderModel({
      foods: cart,
      payment: total,
      buyer: req.body.id,
    });
    await newOrder.save();
    res.status(201).send({
      success: true,
      message: "Order Placed successfully",
      newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erorr In Place Order API",
      error,
    });
  }
};

const orderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;
    
    const newOrder = await orderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).send({
      success: true,
      message: "Order updated successfully",
      newOrder,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in ordering API",
      error,
    });
  }
};
module.exports = {
  createFood,
  getAllFood,
  getSingleFood,
  getFoodByRestaurant,
  updateFood,
  deleteFood,
  placeOrder,
  orderStatus
};
