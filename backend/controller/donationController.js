import donation from "../schema/donationModel.js";
import donor from "../schema/donorModel.js"
import mongoose from "mongoose";
import ngo from "../schema/ngoModel.js";

const expireOldDonations = async () => {
  const TEN_HOURS = 10 * 60 * 60 * 1000;
  const thresholdTime = new Date(Date.now() - TEN_HOURS);

  const result = await donation.updateMany(
    {
      $or: [
        { status: "accepted", acceptedAt: { $lt: thresholdTime } },
        { status: "available", createdAt: { $lt: thresholdTime }}
      ]
    },
    {
      $set: { status: "expired" }
    }
  );
  console.log(result);
};

export const createDonation = async (req, res) => {
  try {
    console.log("inside donation function");
    console.log(req.userId)
    const donorId = req.userId; 
    
    const imageName = req.file ? req.file.filename : null;

    const obj = new donation({
      donor: donorId,
      foodName: req.body.foodName,
      quantity: req.body.quantity,
      description: req.body.description,
      cookedTime: req.body.cookedTime,
      address: req.body.address,
      image: imageName
    });
    await obj.save()
    console.log("donation saved");
    // await donor.updateOne({_id:donorId}, [{$set:{
    //   "$totalQuantityDonated": {$add:["$totalQuantityDonated", obj.quantity]}
    // }}])
    await donor.findByIdAndUpdate(
    donorId,
    {
      $inc: {
      totalQuantityDonated: req.body.quantity,
      totalDonations: 1
    }},{ new: true });
    console.log("donor updated");
    
    return res.status(201).json({
      success: true,
      message: "Donation added successfully",
      donation
    });

  } catch (error) {
    console.log(error.message)
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const getAllDonations = async (req, res) => {
  try {
    await expireOldDonations();
    const TEN_HOURS = 10 * 60 * 60 * 1000;
    const thresholdTime = new Date(Date.now() - TEN_HOURS);
    const donations = await donation.find({ status: "available" })
      .populate("donor", "name phone").sort({createdAt: -1});
    res.json(donations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPendingDonor = async (req, res) => {
  try {
    console.log("getpendingdonor")
    const donorId =  req.userId;
    console.log(donorId)
    // console.log(await donation.find({donor: req.userId, status: "accepted"}))
    await expireOldDonations();
    const thresholdTime = new Date(Date.now() - 10 * 60 * 60 * 1000);
    const donations = await donation.find({
      donor: req.userId,
      status: "accepted",
      acceptedAt: { $gte: thresholdTime }
    }) .populate("acceptedBy", "name phone") .sort({ acceptedAt: -1 });
    console.log(donations)
    return res.json(donations);

  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};

export const getPendingNgo = async (req, res) => {
  try {
    console.log("getpendingngo")
    await expireOldDonations();
    const ngoId = req.userId;
    console.log(await donation.find({status: "accepted"}))
    const thresholdTime = new Date(Date.now() - 10 * 60 * 60 * 1000);
    const donations = await donation.find({
      acceptedBy: ngoId,
      status: "accepted",
      acceptedAt: { $lt: thresholdTime }
    })
    .populate("donor","name phone")
    .sort({ acceptedAt: -1 });
    console.log(donations)
    return res.json(donations);

  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};


export const myDonations = async (req, res) => {
  try {
    const donorId = req.userId;
    await expireOldDonations();
    const donations = await donation.find({ donor: donorId })
    .populate("acceptedBy", "name phone") .sort({ createdAt: -1 });

    return res.json(donations);

  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};

export const acceptDonation = async (req, res) => {
  try {
    const ngoid = await ngo.findById(req.userId)
    if(!ngoid.isVerified){
      const err = new Error("Ngo is not verified");
      throw err;
    }
    const  donationId  = req.params.id;
    console.log(donationId)
    if (!donationId){
      console.log("Donation ID required")
      return res.status(400).json({ message: "Donation ID required" });
    }

    const obj = await donation.findById(donationId);

    if (!obj){
      console.log("Donation not found")
      return res.status(404).json({ message: "Donation not found" });
    }
      
    if (obj.status !== "available"){
      return res.status(400).json({ message: "Already accepted" });
    }

    obj.status = "accepted";
    obj.acceptedBy = req.userId;
    obj.acceptedAt = new Date();
    
    console.log(await obj.save());

    return res.json({ message: "Donation accepted successfully" });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const markAsCompleted = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const obj = await donation.findById(id);

    if (!obj) {
      return res.status(404).json({ message: "Donation not found" });
    }

    if (
      obj.status !== "accepted" ||
      obj.acceptedBy.toString() !== userId
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    obj.status = "completed";
    obj.pickupTime = new Date();

    await obj.save();

    return res.status(200).json({ message: "Donation marked as completed" });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const getAcceptedDonations = async (req, res) => {
  try {
    const ngoId = req.userId; 

    const accepted = await donation.find({
      acceptedBy: ngoId,
      status: "completed"
    })
    .populate("donor", "name phone")
    .sort({ acceptedAt: -1 });

    return res.json(accepted);

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const deleteDonation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId; 
    console.log(id, userId)
    const obj = await donation.findById(id);
    console.log(obj)
    if (!obj) {
      return res.status(404).json({ message: "Donation not found" });
    }

    if (obj.donor.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    if (obj.status !== "available") {
      return res.status(400).json({ message: "Cannot delete accepted donation" });
    }
    
    await donor.findByIdAndUpdate(userId, {
      $inc: { totalQuantityDonated: -obj.quantity }
    });
    await donation.findByIdAndDelete(id);

    return res.status(200).json({ message: "Donation deleted successfully" });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
