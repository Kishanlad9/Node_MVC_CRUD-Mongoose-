const express = require("express");
const userController = require("./../controllers/userController");
const { validateBody } = require("../middlewares/validateBody");
const router = express.Router();

router.get("/", userController.getUsers);
router.post("/", validateBody, userController.createUser);

module.exports = router;
