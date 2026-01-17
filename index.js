const express = require("express");
const mysql = require("mysql2");
const suppliersRouter = require("./src/modules/suppliers/suppliers.controller")
const productsRouter = require("./src/modules/products/products.controller")
const salesRouter = require("./src/modules/sales/sales.controller")
const connection = require("./src/database/connection")
const app = express();

app.use(express.json());
app.use("/suppliers",suppliersRouter)
app.use("/products",productsRouter)
app.use("/sales",salesRouter)



//                                       suppliers


//------------------------------------------------------------------------------------
//                                   products



//--------------------------------------------------------------------------------------
//                                      sales


app.listen(3000, () => {
  console.log("server is running on port 3000");
});
