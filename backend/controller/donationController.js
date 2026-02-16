import Donation from "../schema/donationModel.js";


// CREATE DONATION
export const createDonation = async (req, res) => {
  try {
    console.log("inside donation function");
    
    const donorId = req.user.id; // from auth middleware

    const imageName = req.file ? req.file.filename : null;

    const donation = await Donation.create({
      donor: donorId,
      foodName: req.body.foodName,
      quantity: req.body.quantity,
      description: req.body.description,
      cookedTime: req.body.cookedTime,
      address: req.body.address,
      image: imageName
    });
    console.log("document saved ");
    
    return res.status(201).json({
      success: true,
      message: "Donation added successfully",
      donation
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// GET ALL AVAILABLE DONATIONS
export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ status: "available" })
      .populate("donor", "name phone");

    res.json(donations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// NGO REQUEST FOOD
export const requestDonation = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        status: "requested",
        requestedBy: req.user.id,
        requestedAt: new Date()
      },
      { new: true }
    );

    res.json({ message: "Food requested successfully", donation });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const acceptDonation = async (req, res) => {
  try {

    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        status: "accepted",
        acceptedBy: req.user.id,
        acceptedAt: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Pickup confirmed by NGO",
      donation
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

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

