const restaurantModel = require("../models/restaurantModel");

const createRestaurants = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Please Login First",
      });
    }

    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    } = req.body;

    if (!title || !coords) {
      return res.status(500).send({
        success: false,
        message: "please provide title and address",
      });
    }

    const newResturant = new restaurantModel({
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    });

    await newResturant.save();

    res.status(201).send({
      success: true,
      message: "New Resturant Created successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in creating Restaurants",
      error,
    });
  }
};

const getAllRestaurants = async (req, res) => {
  try {
    const allRestaurants = await restaurantModel.find({});
    if (!allRestaurants) {
      return res.status(404).send({
        success: false,
        message: "No Restaurant Found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Restaurant Found",
      totalRestaurants: allRestaurants.length,
      allRestaurants,
    });
  } catch (error) {
    console.log(error);
    return res.status(404).send({
      success: false,
      message: "Error in getting all restaurants",
      error,
    });
  }
};

const getRestaurantByID = async (req, res) => {
  try {
    const id = req.params.id;
    if(!id){
        return res.status(404).send({
            success: false,
            message: 'Please provide correct restaurant id'
        })
    }
    const restaurant = await restaurantModel.findById(id);
    if (!restaurant) {
      return res.status(400).send({
        success: false,
        message: "Restaurant not found",
      });
    }
    res.status(200).send({
      success: true,
      restaurant,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting restaurant by id API",
      error,
    });
  }
};

const deletedRestaurant = async (req, res) => {
    try{
        const id = req.params.id;
        if(!id){
            return res.status(400).send({
                success: false,
                message: "Restaurant not found"
            })
        }

        const deleted = await restaurantModel.findByIdAndDelete(id);
        res.status(200).send({
            success: true,
            message: "Restaurant Deleted"    
        })
    }
    catch(error){
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in deleting Restaurant API",
            error
        }) 
    }
}
module.exports = {
  createRestaurants,
  getAllRestaurants,
  getRestaurantByID,
  deletedRestaurant
};
