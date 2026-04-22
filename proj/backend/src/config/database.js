const mongoose = require('mongoose');
require('dotenv').config();

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scalable_api_db';

const connectDatabase = async () => {
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });
  return mongoose.connection;
};

module.exports = connectDatabase;
