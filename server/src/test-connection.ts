import mongoose from 'mongoose';

const uri = "mongodb+srv://harshithsai597_db_user:22may2007@cluster0.dqxobbb.mongodb.net/myDatabase?retryWrites=true&w=majority";

async function run() {
  try {
    console.log("Attempting to connect with URI:", uri.replace(/:([^:@]{3,})@/, ':***@')); // Hide password
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("✅ Successfully connected to MongoDB Atlas!");
    
    // Test a simple query to ensure read/write access
    const result = await mongoose.connection.db?.admin().ping();
    console.log("Ping result:", result);
    
  } catch (error) {
    console.error("❌ Connection failed!");
    console.error(error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected.");
    process.exit(0);
  }
}

run();
