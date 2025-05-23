import express from "express";

import {postJob , getAlljobs , getJobById , getAdminJobs} from "../controllers/job.js" 
import isAuthenticated from "../middlewares/isAuthenticated.js"

const router = express.Router();

router.post("/post" ,isAuthenticated, postJob)
router.get("/get" ,isAuthenticated, getAlljobs)
router.get("/get/:id" ,isAuthenticated, getJobById)
router.get("/getAdminjob" ,isAuthenticated, getAdminJobs)


export default router;