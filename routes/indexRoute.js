const express = require("express");
const router = express.Router();
const userRoute = require("./userRoutes");
const productRoute = require("./productRoutes");

router.use("/users", userRoute);
router.use("/products", productRoute);

module.exports = router;
