import express from "express";
import adminAuth from "../adminAuth.js";
import {
  adminLogin,
  getPendingNgos,
  getActiveNgos,
  approveNgo,
  rejectNgo,
  getAllDonors
} from "../controller/adminController.js";

const adminrouter = express.Router();

adminrouter.post("/login", adminLogin);

adminrouter.get("/pending-ngos", adminAuth, getPendingNgos);
adminrouter.get("/approved-ngos", adminAuth, getActiveNgos);
adminrouter.put("/approve/:id", adminAuth, approveNgo);
adminrouter.delete("/reject/:id", adminAuth,rejectNgo);
adminrouter.get("/donors", adminAuth, getAllDonors);

export default adminrouter;
