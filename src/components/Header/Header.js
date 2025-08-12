import React, { useEffect, useState, Fragment, useRef } from "react";
import { useLocation, useHistory } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { AiOutlineDown, AiOutlineBell } from "react-icons/ai";
import { BiSearch } from "react-icons/bi";
import { io } from "socket.io-client";
import { toast } from "react-toastify";
import logo from '../../assets/img/logo.png';
import dashboardicon from '../../assets/img/dashboardimage.png';
import { IoSettingsOutline } from "react-icons/io5";
 
 
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
                                          
}
 
// Title map based on route paths
const routeTitles = {
  "/app/dashboard": "Dashboard",
  "/app/user": "User Management",
  "/app/category": "Category Management",
  "/app/changepassword": "Change Password",
  "/app/profile": "Your Profile",
  "/app/message": "Messages",
  "/app/signUp": "Sign Up",
  "/app/active/reminder": "Active Reminder",
  "/app/deactive/reminder": "Deactive Reminder",
  "/app/datePicker": "Date Picker",
  "/app/new/Lead": "New Lead",
  "/app/qualified/Lead": "Qualified Lead",
  "/app/contacted/Lead": "Contacted Lead",
  "/app/converted/Lead": "Converted Lead",
  "/app/lost/Lead": "Unsuccessful Lead",
};
export default function Header(props) {
  const location = useLocation();
  const history = useHistory();
  const [username, setUsername] = useState("User");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const notificationRef = useRef(null);
  const [localStoreData, setLocalStoreData] = useState(null)
  const user = JSON.parse(localStorage.getItem("user"));
 
 
  const title = routeTitles[location.pathname] || "Dashboard";
  useEffect(() => {
    const res = JSON.parse(localStorage.getItem("adminuser"))
    if (res) {
      setLocalStoreData(res)
    }
  }, [location?.pathname])
 
  useEffect(() => {
    const storedUser = localStorage.getItem("adminuser");
    const storedNotifications = localStorage.getItem("notifications");
 
    if (storedNotifications) {
      const parsed = JSON.parse(storedNotifications);
      setNotifications(parsed);
      const unread = parsed.filter(n => !n.read).length;
      setUnreadCount(unread);
    }
 
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.userName) {
          setUsername(parsedUser.userName);
        }
 
        const socket = io(process.env.REACT_APP_SOCKET_URL || "http://localhost:6366");
        socket.emit("/createNewUser", parsedUser._id);
 
        socket.on("followupReminder", (data) => {
          const newNotif = { ...data, read: false };
 
          setNotifications((prev) => {
            const updated = [newNotif, ...prev];
            localStorage.setItem("notifications", JSON.stringify(updated));
            return updated;
          });
 
          setUnreadCount((prev) => prev + 1);
 
          toast.info(data.message || "You have a new follow-up reminder", {
            position: "top-right",
            autoClose: 8000,
          });
        });
 
        return () => socket.disconnect();
 
      } catch (err) {
        console.error("Invalid user in localStorage", err);
      }
    }
  }, []);
 
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    }
 
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 
  const toggleNotification = () => {
    setNotificationOpen(!notificationOpen);
  };
 
  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem("notifications", JSON.stringify(updated));
    setUnreadCount(0);
  };
 
  const deleteNotification = (index) => {
    const toDelete = notifications[index];
    const updated = notifications.filter((_, i) => i !== index);
    setNotifications(updated);
    localStorage.setItem("notifications", JSON.stringify(updated));
 
    if (!toDelete.read) {
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    }
  };
 
  const onClickMenu = (url) => {
    localStorage.removeItem("adminuser");
    history.push(url); // ✅ use history from hook
  };
 
  const navigateChangePassword = (url) => {
    history.push(url);
  };
 
  const navigateProfile = (url) => {
    history.push(url);
  };
 
  return (
    <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b shadow flex items-center justify-between mb-20 px-6 z-50">
      {[0]?.includes(localStoreData?.roleId) &&
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </div>
      }
      {[10]?.includes(localStoreData?.roleId) &&
        <div className="flex items-center mb-3 mt-3 ml-0 justify-start">
          <img src={dashboardicon} alt="Logo" className="w-12 h-12 mr-2" />
          <h1 className="text-2xl font-bold text-blue-800">LMS DASHBOARD</h1>
        </div>
      }
 
      {/* Page Title */}
      {[0]?.includes(localStoreData?.roleId) &&
        <div className="text-xl font-semibold text-gray-800">
          {title}
        </div>
      }
 
      {/* Search Bar */}
      <div className="relative w-1/3 ">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 pl-10 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black text-sm"
        />
        <BiSearch className="absolute top-2.5 left-3 text-gray-500 text-lg" />
      </div>
 
     
 
      {/* Notifications & User */}
      <div className="flex items-center gap-6">
 
 {[10]?.includes(localStoreData?.roleId) &&
        <button
 
          className="flex items-center px-4 py-2 bg-[#0A22A8] text-white rounded-md hover:bg-blue-700 transition"
        >
          Create
        </button>
      }
 
        {/* Notifications */}
        <div ref={notificationRef} className="relative cursor-pointer">
          <AiOutlineBell className="w-6 h-6 text-gray-700" onClick={toggleNotification} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              {unreadCount}
            </span>
          )}
          {notificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border rounded-md z-50">
              <div className="p-3 font-semibold border-b text-gray-800 flex justify-between items-center">
                <span>Notifications</span>
                {notifications.length > 0 && unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              <ul className="max-h-64 overflow-y-auto divide-y divide-gray-100">
                {notifications.length === 0 ? (
                  <li className="px-4 py-3 text-sm text-gray-500 text-center">
                    No notifications
                  </li>
                ) : (
                  notifications.map((item, index) => (
                    <li
                      key={index}
                      className={classNames(
                        "relative pr-10 px-4 py-3 text-sm transition",
                        item.read
                          ? "bg-white hover:bg-gray-100"
                          : "bg-blue-50 hover:bg-blue-100"
                      )}
                    >
                      <div className="font-semibold text-gray-700">
                        Follow-up with {item?.data?.leadName || "Lead"}
                      </div>
                      <div className="text-gray-600 text-xs mt-1">
                        {item?.message || "You have a follow-up scheduled."}
                      </div>
                      {item?.data?.followupDate && (
                        <div className="text-gray-400 text-xs mt-1">
                          At: {new Date(item.data.followupDate).toLocaleString()}
                        </div>
                      )}
                      <button
                        onClick={() => deleteNotification(index)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-sm"
                        title="Delete"
                      >
                       
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>
 
         {[10]?.includes(localStoreData?.roleId) &&
        <button>
          <IoSettingsOutline className="w-6 h-6"/>
        </button>
      }
 
 
        {/* User Profile */}
        <Menu as="div" className="relative inline-block text-left">
          {({ open }) => (
            <>
              <div className="flex items-center max-w-xs space-x-2 rounded-full focus:outline-none">
                <img
                  className="w-10 h-10 border rounded-full"
                  src="dist/img/profile.png"
                  alt="Profile"
                />
                <div className="pr-2 text-lg font-semibold text-black">{username}</div>
                <Menu.Button className="flex items-center justify-center space-x-2">
                  <AiOutlineDown className="text-black" style={{ fontSize: "0.8rem" }} />
                </Menu.Button>
              </div>
 
              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 w-40 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1">
                    <Menu.Item>
                      {({ active }) => (
                        <span
                          onClick={() => navigateProfile("/app/profile")}
                          className={classNames(
                            active ? "bg-gray-200 text-gray-900" : "text-gray-700",
                            "transition duration-300 cursor-pointer block px-4 py-2 text-sm"
                          )}
                        >
                          Your Profile
                        </span>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <span
                          onClick={() => navigateChangePassword("/app/changepassword")}
                          className={classNames(
                            active ? "bg-gray-200 text-gray-900" : "text-gray-700",
                            "transition duration-300 cursor-pointer block px-4 py-2 text-sm"
                          )}
                        >
                          Change Password
                        </span>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <span
                          onClick={() => onClickMenu("/login")}
                          className={classNames(
                            active ? "bg-gray-200 text-gray-900" : "text-gray-700",
                            "transition duration-300 cursor-pointer block px-4 py-2 text-sm"
                          )}
                        >
                          Logout
                        </span>
                      )}
                    </Menu.Item>
                  </div>
                </Menu.Items>
              </Transition>
            </>
          )}
        </Menu>
      </div>
    </div>
  );
}