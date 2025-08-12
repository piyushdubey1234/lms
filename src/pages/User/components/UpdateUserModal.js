import React from "react";
 
export default function UpdateUserModal(props) {
  const {
    UpdateUserModal,
    handleUpdateUserModalClose,
    errorsUserUpdate,
    inputChangeUpdateUser,
    updateUserSubmit,
    fieldsUserUpdate,
  } = props;
 
  return (
    <div
      className={
        UpdateUserModal
          ? "fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          : "hidden"
      }
    >
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Update User</h2>
          <button onClick={handleUpdateUserModalClose}>
            <svg
              className="w-5 h-5 text-gray-800"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
 
        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={fieldsUserUpdate?.name || ""}
              onChange={inputChangeUpdateUser}
              className={`mt-1 w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 ${
                errorsUserUpdate?.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errorsUserUpdate?.name && (
              <p className="text-xs text-red-500 mt-1">
                {errorsUserUpdate.name}
              </p>
            )}
          </div>
 
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={fieldsUserUpdate?.email || ""}
              onChange={inputChangeUpdateUser}
              className={`mt-1 w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 ${
                errorsUserUpdate?.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errorsUserUpdate?.email && (
              <p className="text-xs text-red-500 mt-1">
                {errorsUserUpdate.email}
              </p>
            )}
          </div>
 
          {/* Mobile No */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Mobile No
            </label>
            <input
              type="text"
              name="mobNo"
              placeholder="Enter mobile number"
              value={fieldsUserUpdate?.mobNo || ""}
              onChange={inputChangeUpdateUser}
              className={`mt-1 w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 ${
                errorsUserUpdate?.mobNo ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errorsUserUpdate?.mobNo && (
              <p className="text-xs text-red-500 mt-1">
                {errorsUserUpdate.mobNo}
              </p>
            )}
          </div>
        </div>
 
        {/* Submit Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={updateUserSubmit}
            className="bg-[#0A22A8] hover:bg-blue-700 text-white px-6 py-2 text-sm transition duration-200">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
 
 