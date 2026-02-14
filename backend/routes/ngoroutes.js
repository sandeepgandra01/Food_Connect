import { Router } from "express";
import { ngologin, registerNgo } from "../controller/ngoController.js";

const ngorouter = Router();

ngorouter.post("/register", registerNgo)

ngorouter.post("/login", ngologin)

export {ngorouter}
