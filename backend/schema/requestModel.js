import {Schema, model } from "mongoose";


const requestSchema = new Schema({
  donation: { type: mongoose.Schema.Types.ObjectId, ref: "FoodDonation", required: true },
  ngo: { type: mongoose.Schema.Types.ObjectId, ref: "NGO", required: true },

  status: {
    type: String,
    enum: ["pending", "approved", "pickedup", "rejected"],
    default: "pending"
  },

  // Review (given by NGO to Donor after pickup)
  rating: { type: Number, min: 1, max: 5 },
  comment: { type: String },

  pickupDate: { type: Date }

}, { timestamps: true });

export default model('request', requestSchema)