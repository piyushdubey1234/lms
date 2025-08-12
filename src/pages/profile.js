import React, { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaUserCircle,
} from "react-icons/fa";
import { MdEdit } from 'react-icons/md';
import { useDispatch, useSelector } from "react-redux";
import { userActions } from "../_actions";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobNo: "",
    image: null, // new field for photo
  });
 
 
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.authentication);
 
  const fetchUserProfile = async () => {
    try {
      const response = await dispatch(userActions.getProfile());
      setUser(response?.getProfile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };
 
  useEffect(() => {
    fetchUserProfile();
  }, []);
 
  const displayUser = user || authState?.user || {};
 
  const handleEditClick = () => {
    setFormData({
      name: displayUser.name || "",
      email: displayUser.email || "",
      mobNo: displayUser.mobNo || "",
 
    });
    setShowModal(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
 
  const handleSave = async () => {
    try {
      const payload = { ...formData, userId: user?._id };
      await dispatch(userActions.updateUser(payload));
      setShowModal(false);
      fetchUserProfile();
    } catch (error) {
      console.error("Update failed", error);
    }
  };
 
  return (
    <div className="h-screen bg-white py-12 px-4 pt-20">
 
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-700">My Profile</h2>
        {displayUser?.roleId === 0 && (
          <button
            onClick={handleEditClick}
            className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700"
          >
            Edit
          </button>
        )}
      </div>
 
      <div className="flex gap-6 items-center mb-6">
        <div className="relative w-20 h-20">
          {formData.image ? (
            <img
              src={URL.createObjectURL(formData.image)}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border"
            />
          ) : displayUser.image ? (
            <img
              src={displayUser.image}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border"
            />
          ) : (
            <FaUserCircle className="w-20 h-20 text-gray-400" />
          )}
 
          {/* Edit icon at bottom center */}
          <label htmlFor="imageUpload">
            <div className="absolute bottom-0 right-0 bg-white border rounded-full p-1 cursor-pointer shadow-md hover:bg-gray-100">
              <MdEdit className="text-blue-700 w-4 h-4" />
            </div>
          </label>
 
 
          {/* Hidden File Input */}
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                image: e.target.files[0],
              }))
            }
          />
        </div>
 
 
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {displayUser.name || "N/A"}
          </h3>
          <p className="text-gray-500 text-sm">
            Role: {displayUser.role || (displayUser.roleId === 0 ? "Admin" : "User")}
          </p>
        </div>
      </div>
 
      <div className="space-y-3 text-gray-700 text-sm">
        <div className="flex items-center">
          <FaEnvelope className="mr-2 text-blue-500" />
          <span>{displayUser.email || "Not Provided"}</span>
        </div>
        <div className="flex items-center">
          <FaPhone className="mr-2 text-blue-500" />
          <span>{displayUser.mobNo || "Not Provided"}</span>
        </div>
        <div className="flex items-center">
          <FaCheckCircle className="mr-2 text-blue-500" />
          <span>
            Status:
            <span
              className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${displayUser.isDeleted || displayUser.isDisabled
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
                }`}
            >
              {displayUser.isDeleted || displayUser.isDisabled ? "Inactive" : "Active"}
            </span>
          </span>
        </div>
        <div className="flex items-center">
          <FaMapMarkerAlt className="mr-2 text-blue-500" />
          <span>Total Leads: {displayUser.leads || 0}</span>
        </div>
      </div>
      {/* Modal */}
      {displayUser?.roleId === 0 && showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4 text-center">Edit Profile</h3>
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
              />
              <input
                type="text"
                name="mobNo"
                value={formData.mobNo}
                onChange={handleInputChange}
                placeholder="Mobile Number"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default ProfilePage;
 
 
 