const mongoose = require("mongoose");

// Cart Schema
const CartSchema = mongoose.Schema({
  cust_id: { type: String, required: true },
  product_id: { type: String, required: true },
  quantity: { type: Number, required: true }
});
CartSchema.index({ cust_id: 1, product_id: 1 }, { unique: true });
const Cart = mongoose.model("cart", CartSchema);

// Seller Schema
const SellerSchema = mongoose.Schema({
  seller_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  // add other fields as seen in SQL if needed
});
const Seller = mongoose.model("seller", SellerSchema);

// Order Schema
const OrderSchema = mongoose.Schema({
  order_number: { type: String, required: true, unique: true },
  cust_id: { type: String, required: true },
  total_payment: { type: Number, required: true },
  transaction_id: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
});
const Order = mongoose.model("order", OrderSchema);

// OrderPerSeller Schema
const OrderPerSellerSchema = mongoose.Schema({
  order_number: { type: String, required: true },
  cust_id: { type: String, required: true },
  seller_id: { type: String, required: true },
  shipping_id: { type: String, required: true },
  payment_amount: { type: Number, required: true }
});
const OrderPerSeller = mongoose.model("order_per_seller", OrderPerSellerSchema);

// OrderDetail Schema
const OrderDetailSchema = mongoose.Schema({
  order_number: { type: String, required: true },
  product_id: { type: String, required: true },
  quantity: { type: Number, required: true },
  total_price: { type: Number, required: true }
});
const OrderDetail = mongoose.model("order_detail", OrderDetailSchema);

const Database = {};

Database.getCustomerCart = (cust_id, result) => {
  Cart.find({ cust_id: cust_id }, (err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("cart info:", res);
    result(null, res);
  });
};

Database.updateCartQuantity = (cust_id, product_id, quantity, result) => {
  Cart.findOneAndUpdate(
    { cust_id: cust_id, product_id: product_id },
    { quantity: quantity },
    { new: true },
    (err, res) => {
      if (err) {
        console.log("error: ", err);
        result(null, err);
        return;
      }
      if (!res) {
        result({ kind: "not_found" }, null);
        return;
      }
      console.log("updated cart: ", res);
      result(null, res);
    }
  );
};

Database.addCartQuantity = (cust_id, product_id, add_quantity, result) => {
  // spUpdateCart1 logic: increment quantity if exists, else insert
  Cart.findOneAndUpdate(
    { cust_id: cust_id, product_id: product_id },
    { $inc: { quantity: add_quantity } },
    { upsert: true, new: true },
    (err, res) => {
      if (err) {
        console.log("error: ", err);
        result(null, err);
        return;
      }
      console.log("updated cart: ", res);
      result(null, res);
    }
  );
};

Database.deleteCart = (cust_id, product_id, result) => {
  Cart.deleteOne({ cust_id: cust_id, product_id: product_id }, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    if (res.deletedCount == 0) {
      result({ kind: "not_found" }, null);
      return;
    }
    console.log("deleted cart entry");
    result(null, res);
  });
};

Database.getAllSellers = (result) => {
  Seller.find({}, (err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("sellers:", res);
    result(null, res);
  });
};

Database.getLatestOrder = (result) => {
  Order.findOne().sort({ created_at: -1 }).exec((err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("order:", res);
    result(null, res);
  });
};

Database.insertOrder = (order_number, cust_id, total_payment, transaction_id, result) => {
  const newOrder = new Order({
    order_number: order_number,
    cust_id: cust_id,
    total_payment: total_payment,
    transaction_id: transaction_id
  });
  newOrder.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created order: ", res);
    result(null, res);
  });
};

Database.insertOrderPerSeller = (order_number, cust_id, seller_id, shipping_id, payment_amount, result) => {
  const newOrderPerSeller = new OrderPerSeller({
    order_number: order_number,
    cust_id: cust_id,
    seller_id: seller_id,
    shipping_id: shipping_id,
    payment_amount: payment_amount
  });
  newOrderPerSeller.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created order per seller: ", res);
    result(null, res);
  });
};

Database.insertOrderDetail = (order_number, product_id, quantity, total_price, result) => {
  const newOrderDetail = new OrderDetail({
    order_number: order_number,
    product_id: product_id,
    quantity: quantity,
    total_price: total_price
  });
  newOrderDetail.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created order detail: ", res);
    result(null, res);
  });
};

module.exports = Database;
