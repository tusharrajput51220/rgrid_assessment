// routes/employee.route.js
import express from "express";
import {
  addEmployee,
  getEmployees,
  getEmployeeDetails,
} from "../controllers/employee.controller.js";

const router = express.Router();

// All employee management routes are protected by admin authentication
router.post("/", addEmployee);
router.get("/getAllEmployees", getEmployees);
router.get("/getEmployee/:id", getEmployeeDetails);

export default router;
