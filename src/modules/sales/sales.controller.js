const express = require("express");
const {
  saleProccess,
  quantitySold,
  neverBeenSold,
  allSales,
} = require("./sales.service");
const router = express.Router();

router.post("/sale-process", saleProccess);

router.get("/quantity-sold", quantitySold);

router.get("/never-been-sold", neverBeenSold);

router.get("/all-sales", allSales);

module.exports = router;
