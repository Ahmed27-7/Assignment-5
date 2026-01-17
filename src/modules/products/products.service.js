const connection = require("../../database/connection");

const addProduct = (req, res) => {
  let { productName, price, stockQuantity, supplierID } = req.body;
  connection.query(
    `INSERT INTO products (productName, price, stockQuantity , supplierID)VALUES('${productName}','${price}', '${stockQuantity}','${supplierID}')`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "product add successfully" });
        } else {
          res.json({ message: "product not found" });
        }
      }
    }
  );
};

const updateProduct = (req, res) => {
  let { productID } = req.params;
  let { price } = req.body;
  connection.query(
    `UPDATE products SET price = '${price}' WHERE productID = '${productID}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "product updated successfully" });
        } else {
          res.json({ message: "product updated failed" });
        }
      }
    }
  );
};

const deleteProduct = (req, res) => {
  let { productID } = req.params;
  connection.query(
    `DELETE FROM products WHERE productID = ${productID}`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "product deleted" });
        } else {
          res.json({ message: "deleted failed" });
        }
      }
    }
  );
};

const getStockQuantity = (req, res) => {
  connection.query(
    `SELECT * FROM products ORDER BY stockQuantity DESC LIMIT 1`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({ message: "stock quntity fetched successfully", result });
      }
    }
  );
};

module.exports = { addProduct, updateProduct, deleteProduct, getStockQuantity };
