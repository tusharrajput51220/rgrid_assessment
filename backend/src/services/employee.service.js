// services/employee.service.js
import Employee from "../models/employee.model.js";
import ApiError from "../utils/ApiError.js";

// Add a new employee
export const createEmployee = async (employeeData) => {
  const { employeeId, email } = employeeData;

  // Check if employee already exists
  const existingEmployee = await Employee.findOne({
    $or: [{ employeeId }, { email }],
  });

  if (existingEmployee) {
    throw new ApiError(400, "Employee with this ID or Email already exists");
  }

  const newEmployee = await Employee.create(employeeData);
  return newEmployee;
};

// Get all employees
export const getAllEmployees = async () => {
  return await Employee.find().sort({ createdAt: -1 });
};

// Get a single employee by ID
export const getEmployeeById = async (id) => {
  const employee = await Employee.findById(id);
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }
  return employee;
};
