import admin from "../schema/adminModel.js";
import ngo from "../schema/ngoModel.js";
import donor from "../schema/donorModel.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';


export const adminLogin = async (req, res) => {
  try {
    const { mobile, password } = req.body;
    console.log(mobile, password)
    const adminUser = await admin.findOne({ phone:mobile });
    if (!adminUser) {
      return res.status(400).json({ message: "Admin not found" });
    }
    console.log()
    const isMatch = await bcrypt.compare(password, adminUser.password);
    console.log(isMatch)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: adminUser._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );

    return res.json({ token, role: "admin" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET PENDING NGOs
export const getPendingNgos = async (req, res) => {
  try {
    const ngos = await ngo.find({ isVerified: "false" });
    console.log(ngos)
    return res.json(ngos);
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};

// GET APPROVED NGOs
export const getActiveNgos = async (req, res) => {
  try {
    const ngos = await ngo.find({ isVerified: "true" });
    console.log(ngos);
    return res.json(ngos);
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};

// APPROVE NGO
export const approveNgo = async (req, res) => {
  try {
    console.log(req.params.id)
    const updated = await ngo.findByIdAndUpdate(
      req.params.id,
      { isVerified: "true" },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "NGO not found" });
    }

    return res.json({ message: "Approved Successfully", ngo: updated });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// REJECT NGO
export const rejectNgo = async (req, res) => {
  try {
    console.log(req.params)
    const { id } = req.params;
    console.log(id);
    const deletedNgo = await ngo.findByIdAndDelete(id);

    if (!deletedNgo) {
      return res.status(404).json({ message: "NGO not found" });
    }
    return res.json({ message: "Rejected Successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET ALL DONORS
export const getAllDonors = async (req, res) => {
  try {
    const donors = await donor.find().select("-password");
    return res.json(donors);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
