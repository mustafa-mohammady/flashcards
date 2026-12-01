import "dotenv/config"; // load .env first
import mongoose from "mongoose";
import { app } from "./app.js";

const PORT = Number(process.env.PORT ?? 3001);

await mongoose.connect(process.env.MONGODB_URI!);
console.log("Connected to MongoDB");

app.listen(PORT, (error?: Error) => {
  if (error) {
    console.error(`Failed to start server on port ${PORT}:`, error.message);
    process.exit(1);
  }
  console.log(`Server is running on port ${PORT}`);
});
