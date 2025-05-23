import express from "express";
import { registerCompany , getCompany, getCompanyById, updatecompany } from "../controllers/company.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.post("/register" , isAuthenticated , registerCompany)
router.get("/get" ,isAuthenticated, getCompany)
router.get("/get/:id" ,isAuthenticated, getCompanyById)
router.put("/update/:id" , isAuthenticated, updatecompany)


export default router;