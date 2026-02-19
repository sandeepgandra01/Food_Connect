import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({

  name: { type: String, required: true},
  email: { type: String, required: true, unique: true, lowercase: true },
  password: {type: String, required: true },
  role: { type: String, enum: ["superadmin", "admin"], default: "admin"},
  phone: { type: String, required: true},
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date}

}, { timestamps: true });

export default mongoose.model("admin", adminSchema);
