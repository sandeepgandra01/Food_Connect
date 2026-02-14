import { Schema, model } from "mongoose";

import mongoose from "mongoose";

const foodDonationSchema = new Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "donor", required: true },
  foodName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true }, 
  description: { type: String },
  cookedTime: { type: Date, required: true },
  address: { type:String, required: true},
  status: { 
    type: String, 
    enum: ["available", "requested", "completed"], 
    default: "available" 
  },

  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: "ngo" },
  requestedAt: { type: Date },
  pickupTime: { type: Date },

  rating: { type: Number, min: 1, max: 5 },
  review: { type: String }

}, { timestamps: true });


export default model('donation', foodDonationSchema)