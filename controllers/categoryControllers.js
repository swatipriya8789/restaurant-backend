const categoryModel = require("../models/categoryModel");
const restaurantModel = require("../models/restaurantModel");

const createCategory = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    if (!title || !imageUrl) {
      return res.status(500).send({
        success: false,
        message: "please provide category title or image",
      });
    }

    const newCategory = new categoryModel({ title, imageUrl });
    await newCategory.save();
    res.status(200).send({
      success: true,
      message: "New Category created",
      newCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in category creation API",
      error,
    });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryModel.find({});
    if (!categories) {
      return res.status(404).send({
        success: false,
        message: "Can't find all categories",
      });
    }
    res.status(200).send({
      success: true,
      categories,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Can't fetch all the products",
      error,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;
    const { id } = req.params;

    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Item not found for update",
      });
    }

    

    const updatedCategory = await categoryModel.findByIdAndUpdate(
      id,
      { title, imageUrl },
      { new: true }
    );
    console.log("updated", updatedCategory);
    if (!updatedCategory) {
      return res.status(404).send({
        success: false,
        message: "No category found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Category updated successfully",
      updatedCategory,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Server error while updating",
      error,
    });
  }
};


const deleteCategory = async (req, res) => {
  try{
    const {id} = req.params;
      if(!id){
      return res.status(404).send({
        success: false,
        message: 'Item not found to delete'
      })
    }

    const category = await categoryModel.findById(id);
    if (!category) {
      return res.status(500).send({
        success: false,
        message: "No Category Found With this id",
      });
    }
    const deletedItem = await categoryModel.findByIdAndDelete(id);
    if(!deletedItem){
      return res.status(404).send({
        success: false,
        message: 'Error in deleting item'
      })
    }

    res.status(200).send({
    success: true,
    message: "Item deleted successfully",
    deletedItem
  })
  }
  
  catch(error){
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in deleting API"
    })
  }
}

module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};
