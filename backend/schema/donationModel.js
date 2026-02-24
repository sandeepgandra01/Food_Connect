import { Schema, model } from "mongoose";
import mongoose from "mongoose";

const foodDonationSchema = new Schema({

  donor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "donor", 
    required: true 
  },
   acceptedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "ngo" 
  },


  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  description: { type: String },

  cookedTime: { type: Date, required: true },

  expiryTime: { type: Date },

  address: { type: String, required: true },

  image: { type: String },

  status: { 
    type: String, 
    enum: ["available", "accepted", "completed", "expired"], 
    default: "available" 
  },


  acceptedAt: { type: Date },

  pickupTime: { type: Date },

  rating: { type: Number, min: 1, max: 5 },
  review: { type: String }

}, { timestamps: true });


foodDonationSchema.pre("save", function() {
  if (this.cookedTime) {
    this.expiryTime = new Date(
      this.cookedTime.getTime() + 12 * 60 * 60 * 1000
    );
  }
});

export default model("donation", foodDonationSchema);
