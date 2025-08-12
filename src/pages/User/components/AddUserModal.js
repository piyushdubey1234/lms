import React from "react";
 
export default function AddUserModal(props) {
  const {
    addUserModal,
    handleAddUserModalClose,
    errorsUser,
    inputAddUserChange,
    createAddUserSubmit,
    fieldsUser,
  } = props;
 
  return (
    <div
      className={
        addUserModal
          ? "fixed w-full left-0 h-full inset-0 z-40 flex justify-center items-center overflow-y-auto bg-black/40 p-2"
          : "hidden"
      }
    >
      <div className="bg-white w-full max-w-3xl mx-auto rounded-lg shadow-lg p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Add User</h2>
          <button onClick={handleAddUserModalClose}>
            <svg
              className="w-6 h-6 text-gray-500 hover:text-gray-800"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 011.414
                1.414L11.414 10l4.293 4.293a1 1 0 01-1.414
                1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586
                10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
 
        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {[
            { label: "User Name", name: "userName", type: "text", placeholder: "Enter Your User Name" },
            { label: "Name", name: "name", type: "text", placeholder: "Enter Your Name" },
            { label: "Email", name: "email", type: "email", placeholder: "Enter Your Email" },
            { label: "Mobile Number", name: "mobNo", type: "number", placeholder: "Enter Your Mobile Number" },
            { label: "Password", name: "password", type: "password", placeholder: "Enter Your Password" },
             { label: "Confirm Password", name: "confirmPassword", type: "password", placeholder: "Enter Your Confirm Password" },
          ].map(({ label, name, type, placeholder }) => (
            <div key={name}>
              <label className="text-sm text-gray-700">{label}</label>
              <input
                type={type}
                name={name}
                value={fieldsUser?.[name] || ""}
                onChange={inputAddUserChange}
                placeholder={placeholder}
                className={`w-full mt-1 p-3 border rounded-md text-sm border-gray-300 focus:outline-none ${
                  errorsUser?.[name] ? "border-red-500" : ""
                }`}
              />
              {errorsUser?.[name] && (
                <p className="text-xs text-red-500 mt-1">{errorsUser[name]}</p>
              )}
            </div>
          ))}
        </div>
 
        {/* Submit Button */}
        <div className="flex justify-end mt-8">
          <button
            onClick={createAddUserSubmit}
            className="bg-[#0A22A8] text-white text-base px-12 py-3 rounded-md font-medium hover:bg-[#06177A] transition"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
 
 