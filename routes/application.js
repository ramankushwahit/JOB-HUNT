import express from "express";

import { applyjobs , getAppliedJobs , getApplicants , updateStatus } from "../controllers/application.js";

import isAuthenticated from "../middlewares/isAuthenticated.js";


const router = express.Router();

router.get("/apply/:id" , isAuthenticated , applyjobs)
router.get("/get" , isAuthenticated , getAppliedJobs)
router.get("/:id/applications" , isAuthenticated , getApplicants)
router.post("/status/:id/update" , isAuthenticated , updateStatus)


export default router;