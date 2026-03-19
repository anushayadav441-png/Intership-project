const mongoose = require("mongoose");

const ProductCosmeticSchema = mongoose.Schema({
  product_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: Number,
  stock: Number,
  rating: Number,
  weight: Number,
  dimensions: String,
  color: String,
  age: String,
  category: String,
  brand: String
});
const ProductCosmetic = mongoose.model("product_cosmetic", ProductCosmeticSchema);

const TransactionSchema = mongoose.Schema({
  order_number: String,
  transaction_id: String,
  payment_type: String,
  cust_id: String,
  product_id: String,
  quantity: Number,
  unit_price: Number,
  total_price: Number,
  created_at: { type: Date, default: Date.now }
});
const Transaction = mongoose.model("transaction", TransactionSchema);

const Database = {};

Database.getAllProducts = (result) => {
  ProductCosmetic.find({}, (err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("products:", res);
    result(null, res);
  });
};

Database.insertTransaction = (
  order_number,
  transaction_id,
  payment_type,
  cust_id,
  product_id,
  quantity,
  unit_price,
  total_price,
  result
) => {
  const newTransaction = new Transaction({
    order_number,
    transaction_id,
    payment_type,
    cust_id,
    product_id,
    quantity,
    unit_price,
    total_price
  });
  newTransaction.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created transaction: ", res);
    result(null, res);
  });
};

module.exports = Database;
