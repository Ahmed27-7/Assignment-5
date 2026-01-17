const express = require("express");
const {
  addProduct,
  updateProduct,
  deleteProduct,
  getStockQuantity,
} = require("./products.service");
const router = express.Router();

router.post("/add-product", addProduct);

router.patch("/update-product/:productID", updateProduct);

router.delete("/delete-product/:productID", deleteProduct);

router.get("/get-stockQuantity", getStockQuantity);

module.exports = router;
