const express = require("express");
const router = express.Router();
const { addSupplier, findSupplier } = require("./suppliers.service");

router.post("/add-supplier", addSupplier);

router.get("/find-supplier", findSupplier);

module.exports = router;
