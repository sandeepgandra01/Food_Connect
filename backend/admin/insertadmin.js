import mongoose from "mongoose";
import bcrypt from "bcrypt";
import admin from "../schema/adminModel.js";

mongoose.connect("mongodb+srv://bommaanusha04_db_user:xwS587XGLU8ELw5t@cluster0.0vhjd1i.mongodb.net/food_connect");

const createAdmin = async () => {
  try {
    const hashedPassword = await bcrypt.hash("thanuja@123", 10);

    await admin.create({
      name: "sandeep",
      email: "sandeep01@gmail.com",
      phone: "8297529475",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin created successfully");
    process.exit();
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};

createAdmin();
