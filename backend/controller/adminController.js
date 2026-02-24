import admin from "../schema/adminModel.js";
import ngo from "../schema/ngoModel.js";
import donor from "../schema/donorModel.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';
import {sendEmail} from "../mailservice.js";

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
    const ngos = await ngo.find({ status:"pending" });
    console.log(ngos)
    return res.json(ngos);
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};


export const getActiveNgos = async (req, res) => {
  try {
    const ngos = await ngo.find({ status: "approved" });
    console.log(ngos);
    return res.json(ngos);
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};


export const approveNgo = async (req, res) => {
  try {
    console.log(req.params.id)
    const updated = await ngo.findByIdAndUpdate(
      req.params.id,
      { status : "approved" },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "NGO not found" });
    }
    await sendEmail(
    ngo.email,
    "NGO Approved",
    `Congratulations ${ngo.name}, your NGO has been approved!`
  );

    return res.json({ message: "Approved Successfully", ngo: updated });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const rejectNgo = async (req, res) => {
  try {
    console.log(req.params)
    const { id } = req.params;
    console.log(id);
    const updated = await ngo.findByIdAndUpdate(
      req.params.id,
      { isVerified: false, status : "rejected" },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "NGO not found" });
    }
     await sendEmail(
    ngo.email,
    "NGO Rejected",
    `Congratulations ${ngo.name}, your NGO has been rejected!`
  );
    return res.json({ message: "NGO Rejected" });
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
