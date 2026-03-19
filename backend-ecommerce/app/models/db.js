const mongoose = require("mongoose");
const dbConfig = require("../config/db.config.js");

mongoose.Promise = global.Promise;

const db = {};
db.mongoose = mongoose;
db.url = dbConfig.url;

// In a real migration, we would define models here or in separate files.
// For now, we're setting up the connection logic.

module.exports = db;
