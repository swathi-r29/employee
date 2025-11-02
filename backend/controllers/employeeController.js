import Employee from '../models/Employee.js';

// Get all employees
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Get single employee
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Create employee
export const createEmployee = async (req, res) => {
  try {
    const { name, employeeId, department, role, contact, image } = req.body;

    const existingEmployee = await Employee.findOne({ employeeId });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee ID already exists' });
    }

    const employee = await Employee.create({
      name,
      employeeId,
      department,
      role,
      contact,
      image
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// Update employee
export const updateEmployee = async (req, res) => {
  try {
    const { name, employeeId, department, role, contact, image } = req.body;

    if (employeeId) {
      const existingEmployee = await Employee.findOne({
        employeeId,
        _id: { $ne: req.params.id }
      });
      if (existingEmployee) {
        return res.status(400).json({ message: 'Employee ID already exists' });
      }
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, employeeId, department, role, contact, image },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// Delete employee
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee deleted successfully', employee });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Search employees
export const searchEmployees = async (req, res) => {
  try {
    const query = req.params.query;
    const employees = await Employee.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { employeeId: { $regex: query, $options: 'i' } },
        { department: { $regex: query, $options: 'i' } },
        { role: { $regex: query, $options: 'i' } }
      ]
    });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};