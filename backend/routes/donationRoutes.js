import express from "express";
import {
  createDonation,
  getAllDonations,
  acceptDonation,
  myDonations,
  getPendingDonor,
  getPendingNgo,
  markAsCompleted,
  getAcceptedDonations,
  deleteDonation
} from "../controller/donationController.js";
import upload from "../uplodes/upload.js";

// correct import (single middleware file)
import { authMiddleware, allowDonor, allowNGO } from "../middleware.js";

const router = express.Router();


// anyone can view available food
router.get("/all", getAllDonations);

router.get('/my-donations', authMiddleware, allowDonor, myDonations)

router.post("/add", authMiddleware, allowDonor, upload.single("image"), createDonation);

router.put("/accept/:id", authMiddleware, allowNGO, acceptDonation);

router.get("/pending-donor", authMiddleware,allowDonor,getPendingDonor);

router.get("/pending-ngo", authMiddleware,allowNGO,getPendingNgo);

router.put("/complete/:id", authMiddleware, allowNGO, markAsCompleted);

router.get("/accepted", authMiddleware, getAcceptedDonations)

router.delete("/delete/:id", authMiddleware,allowDonor,deleteDonation);

export default router;
