
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { UserCircle,Mail,Phone,Briefcase,ShieldCheck,Lock,Pencil,Camera,CheckCircle2,X,Eye,EyeOff,KeyRound,ArrowLeft,Check,Circle, } from "lucide-react";

function AdminProfile() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    name: "Arpita Panda",
    email: "Arpitapanda332@gmail.com",
    phone: "+91 98765 43210",
    employeeId: "EMP001",
    designation: "__________",
    department: "__________",
    joiningDate: "01 January 2025",
    address: "Bhubaneswar, Odisha",
    role: "__________",
  });

  // Profile Image State
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Phone Number Editing State
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(admin.phone);

  // Change Password Modal State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Password Visibility State
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Password Error and Success State
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Password Requirements
  const passwordRequirements = [
    {
      label: "At least 8 characters",
      valid: passwordData.newPassword.length >= 8,
    },
    {
      label: "At least one uppercase letter (A-Z)",
      valid: /[A-Z]/.test(passwordData.newPassword),
    },
    {
      label: "At least one lowercase letter (a-z)",
      valid: /[a-z]/.test(passwordData.newPassword),
    },
    {
      label: "At least one number (0-9)",
      valid: /[0-9]/.test(passwordData.newPassword),
    },
    {
      label: "At least one special character (@, #, $, !)",
      valid: /[^A-Za-z0-9]/.test(passwordData.newPassword),
    },
  ];

  // Handle Profile Image Upload
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should not exceed 5MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  // Save Phone Number
  const handleSavePhone = () => {
    if (!phoneNumber.trim()) {
      alert("Phone number cannot be empty.");
      return;
    }

    setAdmin((previous) => ({
      ...previous,
      phone: phoneNumber,
    }));

    setIsEditingPhone(false);
  };

  // Cancel Phone Number Editing
  const handleCancelPhone = () => {
    setPhoneNumber(admin.phone);
    setIsEditingPhone(false);
  };

  // Open Password Modal
  const handleOpenPasswordModal = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordError("");
    setPasswordSuccess("");

    setShowPasswords({
      current: false,
      new: false,
      confirm: false,
    });

    setIsPasswordModalOpen(true);
  };

  // Close Password Modal
  const handleClosePasswordModal = () => {
    setIsPasswordModalOpen(false);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordError("");
    setPasswordSuccess("");

    setShowPasswords({
      current: false,
      new: false,
      confirm: false,
    });
  };

  // Handle Password Input
  const handlePasswordInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPasswordError("");
    setPasswordSuccess("");
  };

  // Toggle Password Visibility
  const togglePasswordVisibility = (
    field: "current" | "new" | "confirm"
  ) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  // Change Password
  const handleChangePassword = (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  const {
    currentPassword,
    newPassword,
    confirmPassword,
  } = passwordData;

  // Check Password Requirements
  const allRequirementsMet = passwordRequirements.every(
    (requirement) => requirement.valid
  );

  if (!allRequirementsMet) {
    setPasswordError(
      "Please fulfill all the password requirements listed below."
    );
    return;
  }

  // Check Current and New Password
  if (currentPassword && currentPassword === newPassword) {
    setPasswordError(
      "New password must be different from your current password."
    );
    return;
  }

  // Check New Password and Confirm Password
  if (newPassword !== confirmPassword) {
    setPasswordError(
      "New password and confirm password do not match."
    );
    return;
  }

  // Connect backend change-password API here.

  setPasswordError("");
  setPasswordSuccess("Password validation successful!");

  setTimeout(() => {
    handleClosePasswordModal();
  }, 1500);
};

  const details = [
    { label: "Employee ID", value: admin.employeeId },
    { label: "Designation", value: admin.designation },
    { label: "Department", value: admin.department },
    { label: "Joining Date", value: admin.joiningDate },
    { label: "Address", value: admin.address },
    { label: "Role", value: admin.role },
  ];

  return (
    <div className="space-y-6 pb-8">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and account settings.
          </p>
        </div>

        {/* Back to Home Button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

      </div>

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="h-36 bg-gradient-to-r from-blue-600 to-indigo-500" />

        <div className="px-6 pb-6">
          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">

            {/* Profile Image */}
            <div className="relative">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-50 shadow-md">

                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Admin Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCircle
                    size={76}
                    className="text-blue-600"
                  />
                )}

              </div>

              {/* Camera / Upload Button */}
              <label
                htmlFor="profileImage"
                aria-label="Change profile picture"
                title="Upload Profile Picture"
                className="absolute bottom-1 right-1 cursor-pointer rounded-full bg-blue-600 p-2 text-white shadow-md hover:bg-blue-700"
              >
                <Camera size={15} />
              </label>

              <input
                type="file"
                id="profileImage"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

          </div>

          <div className="mt-4">
            <h2 className="text-xl font-bold text-slate-800">
              {admin.name}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {admin.designation}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {admin.role}
              </span>

              <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                <CheckCircle2 size={13} />
                Active Account
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your basic contact information
            </p>
          </div>

          <UserCircle className="text-blue-600" size={24} />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <UserCircle size={18} className="shrink-0 text-slate-400" />

              <input
                type="text"
                disabled
                value={admin.name}
                className="w-full bg-transparent text-sm text-slate-700 outline-none disabled:cursor-default"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <Mail size={18} className="shrink-0 text-slate-400" />

              <input
                type="email"
                disabled
                value={admin.email}
                className="w-full bg-transparent text-sm text-slate-700 outline-none disabled:cursor-default"
              />
            </div>
          </div>

          {/* Phone Number - Editable Only */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-600">
                Phone Number
              </label>

              {!isEditingPhone && (
                <button
                  type="button"
                  onClick={() => {
                    setPhoneNumber(admin.phone);
                    setIsEditingPhone(true);
                  }}
                  className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  <Pencil size={14} />
                  Edit
                </button>
              )}
            </div>

            <div
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                isEditingPhone
                  ? "border-blue-400 bg-white"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <Phone size={18} className="shrink-0 text-slate-400" />

              <input
                type="tel"
                disabled={!isEditingPhone}
                value={isEditingPhone ? phoneNumber : admin.phone}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-700 outline-none disabled:cursor-default"
              />
            </div>

            {/* Save and Cancel Buttons */}
            {isEditingPhone && (
              <div className="mt-3 flex justify-end gap-2">

                <button
                  type="button"
                  onClick={handleCancelPhone}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSavePhone}
                  disabled={!phoneNumber.trim()}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Save Changes
                </button>

              </div>
            )}
          </div>

        </div>
      </div>

      {/* Employment Information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Employment Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your organizational details
            </p>
          </div>

          <Briefcase className="text-blue-600" size={24} />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {details.map((item) => (
            <div key={item.label}>
              <label className="mb-2 block text-sm font-medium text-slate-600">
                {item.label}
              </label>

              <input
                type="text"
                disabled
                value={item.value}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none disabled:cursor-default"
              />
            </div>
          ))}

        </div>
      </div>

      {/* Account & Security */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Account Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3">
              <ShieldCheck className="text-blue-600" size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Account Status
              </h3>

              <p className="text-xs text-slate-500">
                Your account is active
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-between border-t border-slate-100 pt-4">
            <span className="text-sm text-slate-500">
              Account Type
            </span>

            <span className="text-sm font-semibold text-slate-700">
              __________
            </span>
          </div>
        </div>

        {/* Security Settings */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3">
              <Lock className="text-purple-600" size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Security Settings
              </h3>

              <p className="text-xs text-slate-500">
                Manage your account security
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenPasswordModal}
            className="mt-5 flex w-full items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Change Password
            <span>→</span>
          </button>
        </div>

      </div>

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm"
          onClick={handleClosePasswordModal}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="change-password-title"
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-50 p-3">
                  <KeyRound size={23} className="text-purple-600" />
                </div>

                <div>
                  <h2
                    id="change-password-title"
                    className="text-lg font-bold text-slate-800"
                  >
                    Change Password
                  </h2>

                  <p className="text-xs text-slate-500">
                    Update your account password
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClosePasswordModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

            </div>

            {/* Password Form */}
            <form onSubmit={handleChangePassword}>

              <div className="space-y-4">

                {/* Current Password */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Current Password
                  </label>

                  <div className="flex items-center rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">

                    <Lock size={17} className="mr-3 shrink-0 text-slate-400" />

                    <input
                      type={showPasswords.current ? "text" : "password"}
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordInput}
                      placeholder="Enter current password"
                      autoComplete="current-password"
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("current")}
                      className="ml-2 text-slate-400 hover:text-slate-600"
                      aria-label="Toggle current password visibility"
                    >
                      {showPasswords.current ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    New Password
                  </label>

                  <div className="flex items-center rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">

                    <KeyRound size={17} className="mr-3 shrink-0 text-slate-400" />

                    <input
                      type={showPasswords.new ? "text" : "password"}
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordInput}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("new")}
                      className="ml-2 text-slate-400 hover:text-slate-600"
                      aria-label="Toggle new password visibility"
                    >
                      {showPasswords.new ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                  {/* All Password Requirements */}
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">

                    <p className="mb-3 text-xs font-semibold text-slate-700">
                      Password must contain:
                    </p>

                    <div className="space-y-2">

                      {passwordRequirements.map((requirement, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2"
                        >

                          <div
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              requirement.valid
                                ? "bg-green-100 text-green-600"
                                : "bg-slate-200 text-slate-400"
                            }`}
                          >
                            {requirement.valid ? (
                              <Check size={11} />
                            ) : (
                              <Circle size={9} />
                            )}
                          </div>

                          <span
                            className={`text-xs ${
                              requirement.valid
                                ? "font-medium text-green-600"
                                : "text-slate-500"
                            }`}
                          >
                            {requirement.label}
                          </span>

                        </div>
                      ))}

                    </div>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Confirm New Password
                  </label>

                  <div className="flex items-center rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">

                    <Lock size={17} className="mr-3 shrink-0 text-slate-400" />

                    <input
                      type={showPasswords.confirm ? "text" : "password"}
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordInput}
                      placeholder="Confirm new password"
                      autoComplete="new-password"
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("confirm")}
                      className="ml-2 text-slate-400 hover:text-slate-600"
                      aria-label="Toggle confirm password visibility"
                    >
                      {showPasswords.confirm ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>
                </div>

              </div>

              {/* Error Message */}
              {passwordError && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                  {passwordError}
                </div>
              )}

              {/* Success Message */}
              {passwordSuccess && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                  <CheckCircle2 size={17} />
                  {passwordSuccess}
                </div>
              )}

              {/* Modal Buttons */}
              <div className="mt-6 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={handleClosePasswordModal}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!!passwordSuccess}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Update Password
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminProfile;
