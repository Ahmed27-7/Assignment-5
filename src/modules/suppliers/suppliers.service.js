const connection=require('../../database/connection');



const addSupplier = (req, res) => {
  let { supplierName, contactNumber } = req.body;
  connection.query(
    `INSERT INTO suppliers (supplierName , contactNumber)VALUES('${supplierName}', '${contactNumber}')`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "supplier added successfully" });
        } else {
          res.json({ message: "supplier not found" });
        }
      }
    }
  );
};
 const findSupplier = (req, res) => {
    connection.query(
      `SELECT * FROM suppliers WHERE supplierName LIKE "f%"`,
      (err, result) => {
        if (err) {
          console.log(err);
          res.json({ message: "internal server errror" });
        } else {
          res.json({ message: "supplier is found", result });
        }
      }
    );
  }


  module.exports={addSupplier,findSupplier}