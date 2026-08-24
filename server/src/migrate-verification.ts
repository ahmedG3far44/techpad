import mongoose from "mongoose";
import dotenv from "dotenv";
import userModel from "./models/user";

dotenv.config();

const migrate = async () => {
  await mongoose.connect(process.env.DATABASE_URL!);
  console.log("db connected success!");

  const legacyResult = await userModel.updateMany(
    { provider: { $exists: false } },
    { $set: { provider: "local", emailVerified: true, phoneVerified: false } }
  );
  console.log(`Legacy users marked emailVerified: ${legacyResult.modifiedCount}`);

  await mongoose.disconnect();
  console.log("migration done!");
};

migrate()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("migration failed:", err);
    process.exit(1);
  });