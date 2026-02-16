import { Router } from "express";
import { donatefood, donorlogin, registerDonor } from "../controller/donorController.js";
import { allowDonor, authMiddleware } from "../middleware.js";

const donorroute = Router();

donorroute.post('/register',registerDonor)

donorroute.post('/login',authMiddleware, allowDonor, donorlogin)

donorroute.post('/donate',authMiddleware,allowDonor, donatefood)



export {donorroute}