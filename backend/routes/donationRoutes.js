import express from "express";
import {
  createDonation,
  getAllDonations,
  requestDonation,
  acceptDonation,
  completeDonation
} from "../controller/donationController.js";
import upload from "../uplodes/upload.js";

// correct import (single middleware file)
import { authMiddleware, allowDonor, allowNGO } from "../middleware.js";

const router = express.Router();


// anyone can view available food
router.get("/all", getAllDonations);

// NGO requests food
router.put("/request/:id", authMiddleware, allowNGO, requestDonation);

router.post("/add", authMiddleware, allowDonor, upload.single("image"), createDonation);

router.put("/accept/:id", authMiddleware, allowNGO, acceptDonation);

router.put("/complete/:id", authMiddleware, allowNGO, completeDonation);


export default router;
