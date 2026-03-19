const mongoose = require("mongoose");

const CustomerSchema = mongoose.Schema({
  cust_id: { type: String, required: true, unique: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  country: String,
  city: String,
  address: String
});

const Customer = mongoose.model("customer", CustomerSchema);

const Database = {};

Database.getLatestCustomer = (result) => {
  Customer.findOne().sort({ cust_id: -1 }).exec((err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("customer:", res);
    result(null, res);
  });
};

Database.getCustomerByEmail = (email, result) => {
  Customer.findOne({ email: email }, (err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("customer:", res);
    result(null, res);
  });
};

Database.getCustomerByCustId = (cust_id, result) => {
  Customer.findOne({ cust_id: cust_id }, (err, res) => {
    if (err) {
      console.log("error:", err);
      result(null, err);
      return;
    }
    console.log("customer:", res);
    result(null, res);
  });
};

Database.createCustomer = (newCustomer, result) => {
  const customer = new Customer(newCustomer);
  customer.save((err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created customer: ", res);
    result(null, res);
  });
};

Database.updateCustomerAddress = (cust_id, new_address, result) => {
  Customer.findOneAndUpdate(
    { cust_id: cust_id },
    { address: new_address },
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
      console.log("updated customer address: ", res);
      result(null, res);
    }
  );
};

Database.updateCustomerCity = (cust_id, new_city, result) => {
  Customer.findOneAndUpdate(
    { cust_id: cust_id },
    { city: new_city },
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
      console.log("updated customer city: ", res);
      result(null, res);
    }
  );
};

module.exports = Database;
