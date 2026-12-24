
import type { Employee } from "../types/employee";

const STORAGE_KEY = "employeeHub_employees";
const EMPLOYEE_EVENT = "employeeHub_employees_updated";

// Get all employees from LocalStorage
export const getEmployees = (): Employee[] => {
  try {
    const storedEmployees = localStorage.getItem(STORAGE_KEY);

    if (!storedEmployees) {
      return [];
    }

    const parsedData: unknown = JSON.parse(storedEmployees);

    return Array.isArray(parsedData)
      ? (parsedData as Employee[])
      : [];
  } catch (error) {
    console.error("Error reading employees:", error);
    return [];
  }
};

// Save employees to LocalStorage
const saveEmployees = (employees: Employee[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));

  // Notify components in the same browser tab
  window.dispatchEvent(new Event(EMPLOYEE_EVENT));
};

// Add a new employee
export const addEmployee = (
  employee: Employee
): { success: boolean; message?: string } => {
  const employees = getEmployees();

  const duplicateEmail = employees.some(
    (item) =>
      item.email.toLowerCase() === employee.email.toLowerCase()
  );

  if (duplicateEmail) {
    return {
      success: false,
      message: "An employee with this email already exists.",
    };
  }

  const duplicateId = employees.some(
    (item) =>
      item.employeeId.toLowerCase() ===
      employee.employeeId.toLowerCase()
  );

  if (duplicateId) {
    return {
      success: false,
      message: "This Employee ID is already registered.",
    };
  }

  saveEmployees([employee, ...employees]);

  return { success: true };
};

// Event name for live dashboard updates
export const EMPLOYEE_UPDATED_EVENT = EMPLOYEE_EVENT;
