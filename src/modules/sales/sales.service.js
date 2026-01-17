const connection = require("../../database/connection");

const saleProccess = (req, res) => {
  let { productID, quantitySold, saleDate } = req.body;
  connection.query(
    `INSERT INTO sales (productID, quantitySold, saleDate)VALUES('${productID}','${quantitySold}','${saleDate}')`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "sale process done" });
        } else {
          res.json({ message: "sale process failed" });
        }
      }
    }
  );
};

const quantitySold = (req, res) => {
  connection.query(
    `SELECT p.productName,p.productID,sum(QuantitySold) AS totalQuantitysold FROM products AS p JOIN sales AS s on p.productID = s.productID GROUP By p.productID`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({ message: "quntity sold fetched successfully", result });
      }
    }
  );
};

const neverBeenSold = (req, res) => {
  connection.query(
    `SELECT * FROM products WHERE productID NOT IN (SELECT productId FROM sales);`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({
          message: "quntity never been sold fetched successfully",
          result,
        });
      }
    }
  );
};

const allSales = (req, res) => {
  connection.query(
    `SELECT s.saleID AS saleId, p.productName AS productName, s.saleDate, s.quantitySold FROM sales s JOIN products p ON s.productId = p.productID`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({
          message: "quntity never been sold fetched successfully",
          result,
        });
      }
    }
  );
};

module.exports = { saleProccess, quantitySold, neverBeenSold, allSales };
