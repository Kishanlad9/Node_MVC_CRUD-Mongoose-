const productModel = require("./../models/productModel");
exports.getProducts = async (req, res) => {
  try {
    const products = await productModel.find({ isDeleted: false });
    console.log(products);
    res.status(200).json({
      success: true,
      message: "Products fetched successfully...",
      data: products || [],
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Error in fetching products...",
      data: [],
    });
  }
};

exports.getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const findedProduct = await productModel.findById(id);
    if (!findedProduct || findedProduct.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found...",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Product founded successfully...",
      data: findedProduct,
    });
  } catch (error) {
    console.log("Error in getting product...", err);
    res.status(400).json({
      success: false,
      message: "Error in product getting...",
      data: [],
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const newProduct = await productModel.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully...",
      data: newProduct,
    });
  } catch (err) {
    console.log("Error in creating product...", err);
    res.status(400).json({
      success: false,
      message: "Error in product adding...",
      data: [],
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await productModel.findById(id);
    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found...",
        data: null,
      });
    }
    await productModel.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully...",
      data: deletedProduct,
    });
  } catch (err) {
    console.log("Error in deleting product...", err);
    res.status(500).json({
      success: true,
      message: "Error in product deleting...",
      data: null,
    });
  }
};

exports.disableProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const checkProduct = await productModel.findById(id);
    console.log(checkProduct);
    if (!checkProduct) {
      return res.status(404).json({
        success: true,
        message: "Product not found",
        data: null,
      });
    }
    if (checkProduct.isDeleted) {
      return res.status(200).json({
        success: true,
        message: "Product is already disable.",
        data: checkProduct,
      });
    } else {
      const disableData = await productModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );
      return res.status(200).json({
        success: true,
        message: "Product is disabled.",
        data: disableData,
      });
    }
  } catch (error) {
    console.log("Error in disabling product...", error);
    res.status(500).json({
      success: false,
      message: "Error in product disabling...",
      data: null,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const checkRecord = await productModel.findById(id);
    if (!checkRecord) {
      return res.status(404).json({
        success: true,
        message: "Product not found",
        data: null,
      });
    }
    // here new true means ig gives real time update of record in response
    const updatedRecord = await productModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      message: "Product updated successfully...",
      data: updatedRecord,
    });
  } catch (error) {
    console.log("Error in deleting product...", error);
    res.status(500).json({
      success: false,
      message: "Error in product deleting...",
      data: null,
    });
  }
};

exports.restoreProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const findedProduct = await productModel.findById(id);
    if (!findedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found...",
        data: null,
      });
    }
    if (!findedProduct.isDeleted) {
      return res.status(200).json({
        success: true,
        message: "Product already restored...",
        data: [],
      });
    }
    const restoreData = await productModel.findByIdAndUpdate(
      id,
      { isDeleted: false },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "Product restore successfully...",
      data: restoreData,
    });
  } catch (error) {
    console.log("Error in restoring product...", error);
    res.status(500).json({
      success: false,
      message: "Error in product restoring...",
      data: null,
    });
  }
};
