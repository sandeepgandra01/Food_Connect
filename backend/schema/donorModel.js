import {Schema, model} from 'mongoose';


const donorSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  totalQuantityDonated: { type: Number, default: 0 },
  totalDonations: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 }
}, { timestamps: true });


export default model('donor',donorSchema)