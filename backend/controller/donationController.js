import donation from "../schema/donationModel.js";
import donor from "../schema/donorModel.js"
import mongoose from "mongoose";
import ngo from "../schema/ngoModel.js";
import {sendEmail} from "../mailservice.js";

const expireOldDonations = async () => {
  console.log("Old donations")
  const result = await donation.updateMany(
    {
      status: { $in: ["available", "accepted"] },
      expiryTime: { $lt: new Date() }
    },
    {
      $set: { status: "expired" }
    }
  );
  console.log(result.acknowledged);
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
      image: imageName,
      status: "available"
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
      message: "Donation added successfully"
    });

  } catch (error) {
    console.log(error.message)
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const getAllDonations = async (req, res) => {
  try {
    // await expireOldDonations();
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
    // const thresholdTime = new Date(Date.now() - 10 * 60 * 60 * 1000);
    const donations = await donation.find({
      acceptedBy: ngoId,
      status: "accepted"
      // acceptedAt: { $lt: thresholdTime }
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
    // await expireOldDonations();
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
      const err = new Error("Please verify NGO");
      throw err;
    }
    const  donationId  = req.params.id;
    console.log(donationId)
    if (!donationId){
      console.log("Donation ID required")
      return res.status(400).json({ message: "Donation ID required" });
    }

    const obj = await donation.findById(donationId).populate("donor");

    if (!obj){
      console.log("Donation not found")
      return res.status(404).json({ message: "Donation not found" });
    }
      
    if (obj.status !== "available"){
      console.log("Donation already accepted")
      return res.status(400).json({ message: "Already accepted" });
    }

    obj.status = "accepted";
    obj.acceptedBy = req.userId;
    obj.acceptedAt = new Date();
    
    console.log(await obj.save());

    
        const result = await sendEmail(
  obj.donor.email,

  "Your donation was accepted",
  `<p>Your donation has been accepted by ${ngoid.name}.</p>
   <p>Contact: ${ngoid.phone}</p>
   <p><p>You have donated <strong>${donor.totalDonations}</strong> times so far.</p>
<p>That means <strong>${donor.totalQuantityDonated}</strong> food portions have reached people because of you. 🙌</p></p>`
);
      console.log(result)
    return res.json({ message: "Donation accepted successfully" });

  } catch (err) {
    console.log(err)
    return res.status(500).json({ message: err.message });
  }
};

export const markAsCompleted = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    console.log(userId)
    const obj = await donation.findById(id) .populate("donor");

    if (!obj) {
      console.log("Donation not found")
      return res.status(404).json({ message: "Donation not found" });
    }

    console.log(obj.status) 
    if (obj.status !== "accepted" || obj.acceptedBy.toString() !== userId) {
      console.log("Not allowed")
      return res.status(403).json({ message: "Not allowed" });
    }

    obj.status = "completed";
    obj.pickupTime = new Date();

    await obj.save();
    const ngoUser = await ngo.findById(req.userId);
    console.log(obj.donor.email)
        const result = await sendEmail(
  obj.donor.email,
  "Donation Completed ❤️ Thank You for Spreading Kindness!",
  `
  <h2 style="color:#2e7d32;">Donation Successfully Completed 🎉</h2>

  <p>Dear ${obj.donor.name},</p>

  <p>Your food donation has been successfully completed and delivered to those in need. 🌟</p>

  <p>Because of you, someone went to bed with a full stomach today. That is not a small thing — that is impact.</p>

  <p>You are not just donating food… you are sharing care, compassion, and humanity. ❤️</p>

  <hr/>

  <p><strong>NGO Details:</strong></p>
  <p>Name: ${ngoUser.name}</p>
  <p>Phone: ${ngoUser.phone}</p>
  <hr/>
  <p>We truly appreciate your generosity and kindness. Every contribution you make creates a ripple of change.</p>
  <p style="color:#2e7d32;"><strong>Keep being the reason someone smiles today. 😊</strong></p>
  <br/>
  <p>With gratitude,<br/>
  <strong>FoodConnect Team</strong></p>`);
      console.log(result)
    return res.status(200).json({ message: "Donation marked as completed" });

  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: err.message });
  }
};


export const getAcceptedDonations = async (req, res) => {
  try {
    const ngoId = req.userId; 

    const accepted = await donation.find({
      acceptedBy: ngoId,
      status: { $in: ["completed", "expired"] }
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
