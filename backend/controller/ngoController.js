import donation from "../schema/donationModel.js";
import donor from "../schema/donorModel.js";
import ngo from "../schema/ngoModel.js";
import jwt from "jsonwebtoken";
import { hash, compare } from "bcrypt";


export const registerNgo = async(req,res)=>{
  try{
    let {name, phone, password, email, address, registrationNumber} = req.body;

    if(!phone||!name||!password||!email||!address||!registrationNumber){
        return res.status(400).json({message:"Complete all details"});
    }
    let existedmail = await ngo.findOne({email:email})
    let existedphone = await ngo.findOne({phone: phone})
    if(existedmail || existedphone){
      const err = new Error("User exists, please login");
      throw err;
    }
    let hashpwd = await hash(password, 10);

    let obj = new ngo({
        name,
        phone,
        password:hashpwd,
        email,
        address,
        registrationNumber
    });

    let result = await obj.save();

    const token = jwt.sign(
        {_id: result._id, role: "ngo"},
        process.env.JWT_SECRET,
        {expiresIn: "10h"}
    );
    console.log(result)
    return res.json({token, user: result, role:"ngo"});

  } catch(err){
    return res.status(400).json({message: err.message});
  }
}



export const ngologin = async(req, res)=>{
    try{
        let {phone, password,email} = req.body
        if(!phone||!password){
            let err = new Error("Complete all details")
            throw err;
        }
        const user = await ngo.findOne({phone:phone})
        if(!user){
            let err = new Error("user not found")
            throw err;
        }
        const match = await compare(password, user.password)
        if(!match){
            let err = new Error("Incorrect password")
            throw err;
        }
        const token = jwt.sign(
                    {_id: user._id, role: "ngo"},
                    process.env.JWT_SECRET,
                    {expiresIn: "10h"}
        )
        console.log(token)
        return res.json({token, user, role:"ngo"})
    }catch(err){
        console.log(err.message)
        return res.json({err})
    }
}

export const getdonations = async(req, res,next)=>{
    try{
        const donations = donation.find({status:"available"});
        return res.status(200).json({success: true, data: donations});
    }catch(err){
        next(err)
    }
}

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
