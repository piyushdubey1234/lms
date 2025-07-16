import React from "react";
import { withRouter } from "react-router-dom";
import { Link } from "react-router-dom";
import { BiSupport, BiMessage, BiWalletAlt } from "react-icons/bi";
import { MdOutlineDashboard } from "react-icons/md";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { FaUsers } from "react-icons/fa";
import { MdCategory, MdOutlineAlarm } from "react-icons/md";
import { BiSpreadsheet } from "react-icons/bi";


function Sidebar({ location, history }) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);
  const [showSection, setShowSection] = React.useState("");

  const onClickMenu = (url) => {
    history.push(url);
    setNavbarOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        className={` ${navbarOpen ? "hidden" : "flex"
          } absolute top-0 left-0 px-5 items-center justify-center border-r border-gray-200 text-gray-500 focus:outline-none focus:bg-gray-800 focus:text-gray-600 z-50 h-16 lg:hidden`}
        onClick={() => setNavbarOpen(true)}
      >
        <svg width="19" height="17" viewBox="0 0 19 17" fill="none">
          <path
            d="M0 15.0003V17.0003H18V15.0003H0ZM14.404 0.904297L12.99 2.3183L16.172 5.5003L12.99 8.6823L14.404 10.0963L19 5.5003L14.404 0.904297ZM0 8.0003V10.0003H9V8.0003H0ZM0 1.0003V3.0003H9V1.0003H0Z"
            fill="black"
          />
        </svg>
      </button>

      {/* Overlay for mobile */}
      {navbarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setNavbarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static left-0 inset-y-0 z-50 w-72 bg-black flex flex-col ${navbarOpen ? "flex" : "hidden"
          } lg:flex`}
      >
        {/* Header */}
        <div
          onClick={() => onClickMenu("/dashboard")}
          className="flex items-center h-20 px-6 space-x-3 cursor-pointer bg-black"
        >
          <img src="dist/img/fitclub-logo.png" className="w-10" alt="logo" />
          <span className="text-xl font-semibold text-white">
            Lead Management
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-2 overflow-y-auto text-white">
          {/* Dashboard */}
          <Link
            to="/app/dashboard"
            className={`flex items-center justify-between px-4 py-2 rounded-md hover:bg-white/10 text-sm ${location.pathname === "/app/dashboard" ? "bg-white/10 text-[#75f94c]" : "text-white"
              }`}
          >
            <span className="flex items-center gap-x-3">
              <MdOutlineDashboard size={18} />
              Dashboard
            </span>
          </Link>

          {/* User Management */}
          <Link
            to="/app/user"
            className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md hover:bg-white/10 text-sm ${location.pathname === "/app/user" ? "bg-white/10 text-[#75f94c]" : "text-white"
              }`}
          >
            <span className="flex items-center gap-x-3">
              <FaUsers  size={18} />
              User Management
            </span>
          </Link>

          {/* Lead Management Dropdown */}
          <div className="mt-2">
            <div
              onClick={() =>
                setShowSection((prev) =>
                  prev === "leadManagement" ? "" : "leadManagement"
                )
              }
              className="flex items-center justify-between px-4 py-2 cursor-pointer rounded-md hover:bg-white/10 text-sm text-white"
            >
              <span className="flex items-center gap-x-3 text-[#75f94c]">
                <BiSpreadsheet  size={18} />
                Lead Management                                
              </span>
              {showSection === "leadManagement" ? (
                <HiChevronUp className="text-[#75f94c]" />
              ) : (
                <HiChevronDown className="text-[#75f94c]" />
              )}
            </div>
            {showSection === "leadManagement" && (
              <div className="pl-8 mt-1 space-y-1 text-sm">
                {[
                  { label: "New Lead", path: "/app/new/Lead" },
                  { label: "Qualified Lead", path: "/app/qualified/Lead" },
                  { label: "Converted Lead", path: "/app/converted/Lead" },
                  { label: "Contacted Lead", path: "/app/contacted/Lead" },
                  { label: "Unsuccessful Lead", path: "/app/lost/Lead" },
                ].map((item) => (
                  <div
                    key={item.path}
                    onClick={() => onClickMenu(item.path)}
                    className={`cursor-pointer px-2 py-1 rounded-md hover:bg-white/10 ${location.pathname === item.path ? "text-[#75f94c] bg-white/10" : "text-white"
                      }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Category Management */}
          <Link
            to="/app/category"
            className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md hover:bg-white/10 text-sm ${location.pathname === "/app/category" ? "bg-white/10 text-[#75f94c]" : "text-white"
              }`}
          >
            <span className="flex items-center gap-x-3">
              <MdCategory size={18} />
              Category Management
            </span>
          </Link>

          {/* Reminder Dropdown */}
          <div className="mt-2">
            <div
              onClick={() =>
                setShowSection((prev) =>
                  prev === "reminder" ? "" : "reminder"
                )
              }
              className="flex items-center justify-between px-4 py-2 cursor-pointer rounded-md hover:bg-white/10 text-sm text-white"
            >
              <span className="flex items-center gap-x-3 text-[#75f94c]">
                <MdOutlineAlarm size={18} />
                Reminder Management
              </span>
              {showSection === "reminder" ? (
                <HiChevronUp className="text-[#75f94c]" />
              ) : (
                <HiChevronDown className="text-[#75f94c]" />
              )}
            </div>
            {showSection === "reminder" && (
              <div className="pl-8 mt-1 space-y-1 text-sm">
                {[
                  { label: "Active Reminder", path: "/app/active/reminder" },
                  { label: "Inactive Reminder", path: "/app/deactive/reminder" },
                ].map((item) => (
                  <div
                    key={item.path}
                    onClick={() => onClickMenu(item.path)}
                    className={`cursor-pointer px-2 py-1 rounded-md hover:bg-white/10 ${location.pathname === item.path ? "text-[#75f94c] bg-white/10" : "text-white"
                      }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message */}
          <Link
            to="/app/message"
            className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md hover:bg-white/10 text-sm ${location.pathname === "/app/message" ? "bg-white/10 text-[#75f94c]" : "text-white"
              }`}
          >
            <span className="flex items-center gap-x-3">
              <BiMessage size={18} />
              Message
            </span>
          </Link>
        </nav>
      </div>
    </>
  );
}

export default withRouter(Sidebar);
