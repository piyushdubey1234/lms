import React, { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaCheckCircle, FaMapMarkerAlt } from "react-icons/fa";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual API endpoint
    fetch("/api/v1/yourprofile", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // optional if you're using JWT
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (!user) return <div className="p-4 text-center text-red-500">User not found</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-6 flex justify-center">
      <div className="max-w-sm w-full">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Profile</h2>
            <button className="bg-blue-500 text-white px-3 py-1 text-sm rounded hover:bg-blue-600">Edit</button>
          </div>
          <div className="flex flex-col items-center mt-4">
            <img
              src={user.image || "/default-avatar.png"}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <h3 className="mt-2 text-xl font-semibold">{user.name}</h3>
            <p className="text-gray-500 text-sm">{user.role}</p>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white rounded-xl shadow-md p-4">
          <h3 className="text-md font-semibold mb-2">Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <FaEnvelope className="text-blue-500 mr-2" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center">
              <FaPhone className="text-blue-500 mr-2" />
              <span>{user.phone}</span>
            </div>
            <div className="flex items-center">
              <FaCheckCircle className="text-blue-500 mr-2" />
              <span>
                Status:{" "}
                <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
                  {user.status}
                </span>
              </span>
            </div>
            <div className="flex items-center">
              <FaMapMarkerAlt className="text-blue-500 mr-2" />
              <span>Leads: {user.leads}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
