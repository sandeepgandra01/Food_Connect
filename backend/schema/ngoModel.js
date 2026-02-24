import {Schema, model} from 'mongoose';

const ngoSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true,trim: true, unique:true},
  password: { type: String, required: true },
  phone: { type: String, required: true,unique: true },
  address: { type:String, required: true},
  registrationNumber: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  totalFoodReceived: { type: Number, default: 0 },
  totalPickups: { type: Number, default: 0 },
  document: { type: String },
  status: {type: String, enum:["pending","approved","rejected"], default:"pending"}
}, { timestamps: true });

export default model('ngo',ngoSchema)
