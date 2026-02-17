import { Schema, model } from "mongoose";
import mongoose from "mongoose";

const foodDonationSchema = new Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "donor", required: true },
  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  description: { type: String },
  cookedTime: { type: String, required: true },
  address: { type: String, required: true },

  image: {
    type: String,
    required: false,
  },

  // ⭐ UPDATED STATUS FLOW
  status: { 
    type: String, 
    enum: ["available", "requested", "accepted", "completed"], 
    default: "available" 
  },

  // NGO who requested
  requestedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "user" 
  },

  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: "ngo" },
  requestedAt: { type: Date },

  // ⭐ NEW: NGO accepted pickup
  acceptedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "user" 
  },

  acceptedAt: { type: Date },

  // Pickup done
  pickupTime: { type: Date },

  // Feedback after delivery
  rating: { type: Number, min: 1, max: 5 },
  review: { type: String }

}, { timestamps: true });

export default model("donation", foodDonationSchema);
