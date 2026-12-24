
import { useState } from "react";
import {
  Plus,
  Search,
  Users,
  X,
  User,
  Mail,
  Phone,
  Briefcase,
  CalendarDays,
  Building2,
  MapPin,
  IndianRupee,
  Pencil,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type EmployeeData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  employmentType: string;
  gender: string;
  salary: string;
  address: string;
};

const initialForm: EmployeeData = {
  id: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  employmentType: "",
  gender: "",
  salary: "",
  address: "",
};

function Employee() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState<EmployeeData[]>([]);
  const [form, setForm] = useState<EmployeeData>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openAddModal = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingId) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingId ? form : employee
        )
      );
    } else {
      setEmployees((prev) => [...prev, form]);
    }

    closeModal();
  };

  const handleEdit = (employee: EmployeeData) => {
    setForm(employee);
    setEditingId(employee.id);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }
  };

  const filteredEmployees = employees.filter((employee) =>
    [
      employee.id,
      employee.name,
      employee.email,
      employee.department,
      employee.designation,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="space-y-4">

        {/* Back to Home Button */}

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        {/* Page Heading */}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Employees
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your employee records.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Employee
          </button>
        </div>
      </div>

      {/* Employee List */}

      <div className="rounded-xl border border-slate-200 bg-white p-5">

        <div className="relative max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {filteredEmployees.length > 0 ? (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Employee ID</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4">
                      <div className="font-medium text-slate-800">
                        {employee.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {employee.email}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {employee.id}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {employee.department}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {employee.designation}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {employee.phone}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(employee)}
                          title="Edit Employee"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(employee.id)}
                          title="Delete Employee"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <div className="rounded-full bg-blue-50 p-4 text-blue-600">
              <Users size={30} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-800">
              {search
                ? "No employees found"
                : "Employee records will appear here"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {search
                ? "Try searching with another keyword."
                : "Add your first employee to get started."}
            </p>
          </div>
        )}
      </div>

      {/* Add / Edit Employee Modal */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  {editingId ? "Edit Employee" : "Add New Employee"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the employee details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}

            <form onSubmit={handleSubmit}>

              <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">

                <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                  <User size={18} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    Personal Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Employee ID */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Employee ID <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="id"
                      value={form.id}
                      onChange={handleChange}
                      placeholder="e.g. EMP001"
                      required
                      disabled={!!editingId}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100"
                    />
                  </div>

                  {/* Full Name */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Email */}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                      <Mail size={14} />
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="employee@example.com"
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Phone */}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                      <Phone size={14} />
                      Phone Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Gender */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Gender <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                </div>

                {/* Employment Information */}

                <div className="flex items-center gap-2 border-b border-slate-100 pb-2 pt-3">
                  <Briefcase size={18} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    Employment Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Department */}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                      <Building2 size={14} />
                      Department <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="">Select Department</option>
                      <option value="IT">IT</option>
                      <option value="HR">Human Resources</option>
                      <option value="Finance">Finance</option>
                      <option value="Sales">Sales</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Operations">Operations</option>
                      <option value="Administration">Administration</option>
                    </select>
                  </div>

                  {/* Designation */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Designation <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      placeholder="e.g. Software Developer"
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Joining Date */}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                      <CalendarDays size={14} />
                      Joining Date <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="date"
                      name="joiningDate"
                      value={form.joiningDate}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Employment Type */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Employment Type <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="employmentType"
                      value={form.employmentType}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="">Select Employment Type</option>
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>

                  {/* Salary */}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                      <IndianRupee size={14} />
                      Monthly Salary
                    </label>

                    <input
                      type="number"
                      name="salary"
                      value={form.salary}
                      onChange={handleChange}
                      placeholder="Enter monthly salary"
                      min="0"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                </div>

                {/* Address */}

                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
                    <MapPin size={14} />
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter employee address"
                    rows={3}
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* Modal Footer */}

              <div className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Plus size={17} />
                  {editingId ? "Update Employee" : "Save Employee"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Employee;
