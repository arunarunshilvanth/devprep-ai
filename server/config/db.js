import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // WHY: mongoose.connect reads MONGO_URI from process.env loaded by dotenv
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // WHY: forces Node.js to use IPv4 DNS lookup on Windows
      // without this, Windows DNS resolver fails on SRV records
      family: 4
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;