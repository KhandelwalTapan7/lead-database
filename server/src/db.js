import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI not set in .env");

  mongoose.set("strictQuery", true);

  if (uri === "memory") {
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri();
    await mongoose.connect(memUri);
    console.log("In-memory MongoDB connected:", memUri);
    return;
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
