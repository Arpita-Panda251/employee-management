
export interface Employee {
  employeeId: string;
  fullName: string;
  email: string;
  status: "Active" | "Inactive";
  createdAt: string;
  source: "signup" | "admin";
}
