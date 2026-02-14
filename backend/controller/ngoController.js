import donations from "../schema/donationModel.js";
import donor from "../schema/donorModel.js";
import ngo from "../schema/ngoModel.js";
import jwt from "jsonwebtoken";


export const registerNgo = async(req,res)=>{
    try{
        let {organizationName, phone, password,email, address,registrationNumber} = req.body
    if(!phone||!organizationName||!password||!email||!address||!registrationNumber){
        let err = new Error("Complete all details")
        throw err;
    }
        let obj = new ngo({organizationName, phone, password,email, address,registrationNumber})
        let result = await obj.save()
        const token = jwt.sign(
                    {_id: result._id, role: "ngo"},
                    process.env.JWT_SECRET,
                    {expiresIn: "10h"}
                )
        console.log(result, token)
        res.json({token})
                
    }
    catch(err){
        console.log(err.message)
    }
}


export const ngologin = async(req, res)=>{
    try{
        let {phone, password,email} = req.body
        if(!phone||!password||!email){
            let err = new Error("Complete all details")
            throw err;
        }
        const user = await ngo.findOne({email:email})
        if(!user){
            let err = new Error("user not found")
            throw err;
        }
        if(password !== user.password){
            let err = new Error("Incorrect password")
            throw err;
        }
        const token = jwt.sign(
                    {_id: user._id, role: "ngo"},
                    process.env.JWT_SECRET,
                    {expiresIn: "10h"}
        )
        console.log(token)
        res.json({token})
    }catch(err){
        console.log(err.message)
    }
}

export const getdonations = async(req, res,next)=>{
    try{
        const donations = donations.find({status:"available"});
        res.status(200).json({success: true, data: donations});
    }catch(err){
        next(err)
    }
}

export const requestdonation = async(req, res, next)=>{
    try{
        let {donationId} = req.body
        if(!donationId){
            let err = new Error("Donation ID is required")
            throw err
        }
        const donation = await donations.findById(donationId)
        if(!donation){
            let err = new Error("Donation not found") 
            throw err 
        } 
        if(donation.status !== "available"){ 
            let err = new Error("Donation is not available")
            throw err 
        }
        donation.status = "requested"
        await donation.save()
        res.status(200).json({success: true, message: "Donation requested successfully"})
    }catch(err){
        next(err)
    }
}