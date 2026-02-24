import { Router } from "express";
import { acceptDonation, getdonations, ngologin, registerNgo } from "../controller/ngoController.js";
import { allowNGO, authMiddleware } from "../middleware.js";
import upload from "../uplodes/upload.js";

const ngorouter = Router();

ngorouter.post("/register",upload.single("document"), registerNgo)

ngorouter.post("/login", ngologin)

ngorouter.get('/donations', authMiddleware, allowNGO, getdonations)

ngorouter.post("/donation", authMiddleware, allowNGO, acceptDonation)

export {ngorouter}
