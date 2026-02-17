import donation from "../schema/donationModel.js";
import donor from "../schema/donorModel.js"

// CREATE DONATION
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
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL AVAILABLE DONATIONS - anyone can view
export const getAllDonations = async (req, res) => {
  try {
    const donations = await donation.find({ status: "available" })
      .populate("donor", "name phone");

    res.json(donations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NGO REQUEST FOOD
export const requestDonation = async (req, res) => {
  try {
    const donation = await donation.findByIdAndUpdate(
      req.params.id,
      {
        status: "requested",
        requestedBy: req.user.id,
        requestedAt: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Food requested successfully",
      donation
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NGO ACCEPT DONATION (confirm pickup)
// export const acceptDonation = async (req, res) => {
//   try {
//     const donation = await Donation.findByIdAndUpdate(
//       req.params.id,
//       {
//         status: "accepted",
//         acceptedBy: req.user.id,
//         acceptedAt: new Date()
//       },
//       { new: true }
//     );

//     res.json({
//       success: true,
//       message: "Pickup confirmed by NGO",
//       donation
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// MARK DONATION AS COMPLETED
export const completeDonation = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        status: "completed",
        pickupTime: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Food picked up successfully",
      donation
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const acceptDonation = async (req, res) => {
  try {
    const { donationId } = req.body;

    if (!donationId)
      return res.status(400).json({ message: "Donation ID required" });

    const donation = await donation.findById(donationId);

    if (!donation)
      return res.status(404).json({ message: "Donation not found" });

    if (donation.status !== "available")
      return res.status(400).json({ message: "Already accepted" });

    donation.status = "accepted";
    donation.requestedBy = req.user._id;
    donation.acceptedAt = new Date();

    await donation.save();

    return res.json({ message: "Donation accepted successfully" });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
