const mongoose = require("mongoose");

const ShippingSchema = mongoose.Schema({
  shipping_number: { type: String, required: true, unique: true },
  shipping_company: String,
  sender_name: String,
  sender_city: String,
  sender_address: String,
  receiver_name: String,
  receiver_city: String,
  receiver_address: String,
  shipping_type: String,
  product_weight: Number,
  shipping_fee: Number,
  created_at: { type: Date, default: Date.now }
});
const Shipping = mongoose.model("shipping", ShippingSchema);

const Database = {};

Database.getLatestShipping = (result) => {
  Shipping.findOne().sort({ created_at: -1 }).exec((err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("shipping:", res);
    result(null, res);
  });
};

Database.insertShipping = (
  shipping_number,
  shipping_company,
  sender_name,
  sender_city,
  sender_address,
  receiver_name,
  receiver_city,
  receiver_address,
  shipping_type,
  product_weight,
  shipping_fee,
  result
) => {
  const newShipping = new Shipping({
    shipping_number,
    shipping_company,
    sender_name,
    sender_city,
    sender_address,
    receiver_name,
    receiver_city,
    receiver_address,
    shipping_type,
    product_weight,
    shipping_fee
  });
  newShipping.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created shipping: ", res);
    result(null, res);
  });
};

module.exports = Database;
