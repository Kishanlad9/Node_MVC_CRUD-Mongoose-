const router = require("express").Router();
const productController = require("./../controllers/productController");

router.get("/", productController.getProducts);
router.get("/:id", productController.getSingleProduct);
router.post("/", productController.createProduct);
router.delete("/:id", productController.deleteProduct);
router.patch("/:id", productController.updateProduct);
router.patch("/:id/disable", productController.disableProduct);
router.patch("/:id/restore", productController.restoreProduct);
module.exports = router;
