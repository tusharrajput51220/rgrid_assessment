// controllers/employee.controller.js
import * as employeeService from "../services/employee.service.js";
import ApiResponse from "../utils/ApiResponse.js";

// POST /api/v1/employees
export const addEmployee = async (req, res, next) => {
  try {
    const { employeeId, name, email, department } = req.body;

    if (!employeeId || !name || !email || !department) {
      return res
        .status(400)
        .json(new ApiResponse(400, "All fields are required"));
    }

    const employee = await employeeService.createEmployee({
      employeeId,
      name,
      email,
      department,
    });

    return res
      .status(201)
      .json(new ApiResponse(201, "Employee added successfully", employee));
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/employees
export const getEmployees = async (req, res, next) => {
  try {
    const employees = await employeeService.getAllEmployees();
    return res
      .status(200)
      .json(new ApiResponse(200, "Employees fetched successfully", employees));
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/employees/:id
export const getEmployeeDetails = async (req, res, next) => {
  try {
    const employee = await employeeService.getEmployeeById(req.params.id);
    return res
      .status(200)
      .json(
        new ApiResponse(200, "Employee details fetched successfully", employee),
      );
  } catch (error) {
    next(error);
  }
};
