import donation from "../schema/donationModel.js";
import donor from "../schema/donorModel.js";
import jwt from 'jsonwebtoken'
import {hash, compare} from 'bcrypt'
import { sendEmail } from "../mailservice.js";

export const registerDonor = async(req,res)=>{
    console.log("Inside donor registration")
    try{
        let {name, phone, password,email} = req.body
    if(!phone||!name||!password){
        let err = new Error("Complete all details")
        throw err;
    }
    let existeduser = await donor.findOne({email: email})
    console.log(existeduser)
    if(existeduser){
        let err = new Error("user exists, please login")
        throw err;
    }
    let hashpwd = await hash(password, 10)
    let user = new donor({phone, name, email, password:hashpwd})
    let result = await user.save()
    const token = jwt.sign(
        {_id: result._id, role: "donor"},
        process.env.JWT_SECRET,
        {expiresIn: "10h"}
    )
        console.log(token)
        await sendEmail(
          user.email,
        
          "Registration successful",
          `Dear ${user.name}, You have sucsessfully registered with Food Fonnect.`
        );
        return res.json({token, user, role: "donor"})   
    }
    catch(err){
        console.log(err.message)
        return res.status(400).json({ message: err.message });
    }
}


export const donorlogin = async(req, res, next)=>{
    console.log("inside donor login")
    try{
        let {phone, password,email} = req.body
        if(!password||!email){
            let err = new Error("Complete all details")
            throw err;
        }
        const user = await donor.findOne({email:email})
        if(!user){
            let err = new Error("user not found")
            throw err;
        }
        // console.log(`${phone}  ${password}  ${email}`)
        // let {name, email, password, phone, ...otherdetails} = user
        const match = await compare(password, user.password)
        console.log(match)
        if(!match){
            let err = new Error("Incorrect password")
            throw err;
        }
        const token = jwt.sign(
            {_id: user._id, role: "donor"},
            process.env.JWT_SECRET,
            {expiresIn: "10h"}
        )
        console.log("Login successful")
        return res.json({token, user, role: "donor"})
        
    }catch(err){
        console.log(err.message)
        return res.status(401).json({"message":err.message})
    }
}

export const donatefood = async(req, res)=>{
    try{
        console.log("inside donation fuction")
        let {name,phone,address, quantity, expirytime, description, image, status} = req.body
        if(!name||!phone||!address||!quantity||!expirytime||!description||!status){
            const err = new Error("Incomplete details")
            throw err
        }
        let obj = new donation({name,phone,address, quantity, expirytime, description, image, status})
        const result = await obj.save();
        console.log("after saving document")
        return res.json({"message":"sucess"})
    }catch(err){
        console.log(err.message)
        return res.status(401).json({"message":err.message})
    }
}

// export const deletuser = async(req, res){
//     // 
// }