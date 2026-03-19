const mongoose = require("mongoose");

const PaymentSchema = mongoose.Schema({
  fraud_status: String,
  gross_amount: Number,
  order_id: String,
  payment_type: String,
  pdf_url: String,
  status_code: String,
  status_message: String,
  transaction_id: String,
  transaction_status: String,
  transaction_time: Date,
  created_at: { type: Date, default: Date.now }
});
const Payment = mongoose.model("payment", PaymentSchema);

const Database = {};

Database.insertPayment = (
  fraud_status,
  gross_amount,
  order_id,
  payment_type,
  pdf_url,
  status_code,
  status_message,
  transaction_id,
  transaction_status,
  transaction_time,
  result
) => {
  const newPayment = new Payment({
    fraud_status,
    gross_amount,
    order_id,
    payment_type,
    pdf_url,
    status_code,
    status_message,
    transaction_id,
    transaction_status,
    transaction_time
  });
  newPayment.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created payment: ", res);
    result(null, res);
  });
};

module.exports = Database;
