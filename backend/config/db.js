const mongoose = require("mongoose");

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URI) {
    const err = new Error("MONGO_URI environment variable is not defined");
    console.error(err.message);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw err;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
    return mongoose.connection;
  } catch (error) {
    console.error(error);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw error;
  }
};

module.exports = connectDB;
