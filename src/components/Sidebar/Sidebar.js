import React,{useEffect,useState} from "react";
import { withRouter } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  BiMessage, BiSpreadsheet, BiUserPlus, BiCheckCircle, BiTransfer, BiPhoneCall, BiBlock
} from "react-icons/bi";
import { FiShoppingBag } from "react-icons/fi";
import { LuIndianRupee } from "react-icons/lu";
import { HiOutlineUsers } from "react-icons/hi2";
import { LiaFileInvoiceDollarSolid } from "react-icons/lia";
 
import {
  MdOutlineDashboard, MdCategory, MdOutlineAlarm, MdAccessAlarm, MdOutlineAlarmOff
} from "react-icons/md";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { FaUsers, FaRupeeSign } from "react-icons/fa";
import { TbReportSearch } from "react-icons/tb";
 
function Sidebar({ location, history }) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);
  const [showSection, setShowSection] = React.useState("");
  const [localStoreData, setLocalStoreData] = useState(null)
  const user = JSON.parse(localStorage.getItem("user"));
 
  useEffect(() => {
    const res = JSON.parse(localStorage.getItem("adminuser"))
    if (res) {
      setLocalStoreData(res)
    }
  }, [location?.pathname])
 
  const onClickMenu = (url) => {
    history.push(url);
    setNavbarOpen(false);
  };
 
  return (
    <>
      {/* Hamburger Button */}
      <button
        className={`${navbarOpen ? "hidden" : "flex"} absolute top-0 left-0 px-5 items-center justify-center border-r border-gray-200 text-gray-500 focus:outline-none z-50 h-16 lg:hidden`}
        onClick={() => setNavbarOpen(true)}
      >
        <svg width="19" height="17" fill="none">
          <path d="M0 15v2h18v-2H0ZM14.4.9l-1.4 1.4L16.2 5.5 13 8.7l1.4 1.4L19 5.5 14.4.9ZM0 8v2h9V8H0ZM0 1v2h9V1H0Z" fill="black" />
        </svg>
      </button>
 
      {/* Overlay */}
      {navbarOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={() => setNavbarOpen(false)} />
      )}
 
      {/* Sidebar */}
      <div className={`fixed lg:static left-0 mt-16 bottom-0 z-40 w-72 bg-[#0A22A8] flex flex-col ${navbarOpen ? "flex" : "hidden"} lg:flex`}>
        {/* Header */}
        {/* <div onClick={() => onClickMenu("/dashboard")} className="flex items-center h-20 px-6 space-x-3 cursor-pointer bg-[#0033cc]">
          <img src="dist/img/fitclub-logo.png" className="w-10" alt="logo" />
          <span className="text-xl font-semibold text-white">Lead Management</span>
        </div> */}
 
        {/* Nav */}
        <nav className="flex-1 px-4 py-2 overflow-y-auto text-white">
 
          {/* Dashboard */}
          <Link to="/app/dashboard" className={`flex items-center justify-between px-4 py-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/dashboard" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <MdOutlineDashboard size={18} />
              Dashboard
            </span>
          </Link>
 
         
          {/* User Management */}
          {[0]?.includes(localStoreData?.roleId) &&
          <Link to="/app/user" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/user" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <FaUsers size={18} />
              User Management
            </span>
          </Link>
}
 
          {/* Lead Management Dropdown */}
          {[0]?.includes(localStoreData?.roleId) &&
          <div className="mt-2">
            <div
              onClick={() => setShowSection(prev => prev === "leadManagement" ? "" : "leadManagement")}
              className={`flex items-center justify-between px-4 py-2 cursor-pointer rounded-md text-sm transition-all duration-300 ${
                showSection === "leadManagement" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
              }`}
            >
              <span className="flex items-center gap-x-3">
                <BiSpreadsheet size={18} />
                Lead Management
              </span>
              {showSection === "leadManagement" ? (
                <HiChevronUp className="text-white" />
              ) : (
                <HiChevronDown className="text-white" />
              )}
            </div>
            {showSection === "leadManagement" && (
              <div className="pl-8 mt-1 space-y-1 text-sm">
                {[
                  { label: "New Lead", path: "/app/new/Lead", icon: <BiUserPlus size={16} /> },
                  { label: "Qualified Lead", path: "/app/qualified/Lead", icon: <BiCheckCircle size={16} /> },
                  { label: "Converted Lead", path: "/app/converted/Lead", icon: <BiTransfer size={16} /> },
                  { label: "Contacted Lead", path: "/app/contacted/Lead", icon: <BiPhoneCall size={16} /> },
                  { label: "Unsuccessful Lead", path: "/app/lost/Lead", icon: <BiBlock size={16} /> }
                ].map((item) => (
                  <div
                    key={item.path}
                    onClick={() => onClickMenu(item.path)}
                    className={`flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md transition-all duration-300 ${
                      location.pathname === item.path ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
}
 
          {/* Category Management */}
          {[0]?.includes(localStoreData?.roleId) &&
          <Link to="/app/category" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/category" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <MdCategory size={18} />
              Category Management
            </span>
          </Link>
}     {/*customer*/}
                {[10]?.includes(localStoreData?.roleId) &&
          <Link to="/app/customer" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/customer" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <HiOutlineUsers size={18} />
              Customer
            </span>
          </Link>
}
            {/*items*/}
                {[10]?.includes(localStoreData?.roleId) &&
          <Link to="/app/item" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/item" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <FiShoppingBag size={18} />
              Items
            </span>
             </Link>
}      
          {/*invoices*/}
                {[10]?.includes(localStoreData?.roleId) &&
          <Link to="/app/invoice" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/invoice" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <LiaFileInvoiceDollarSolid size={18} />
              Invoices
            </span>
          </Link>
}      
 
{/*payement received*/}
                {[10]?.includes(localStoreData?.roleId) &&
          <Link to="/app/payment" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/payment" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <LuIndianRupee size={18} />
              Payment Received
            </span>
          </Link>
}
 
{/*reports*/}
                {[10]?.includes(localStoreData?.roleId) &&
          <Link to="/app/report" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/report" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <TbReportSearch size={18} />
              Reports
            </span>
          </Link>
}
 
          {/* Reminder Management Dropdown */}
          {[0]?.includes(localStoreData?.roleId) &&
          <div className="mt-2">
            <div
              onClick={() => setShowSection(prev => prev === "reminder" ? "" : "reminder")}
              className={`flex items-center justify-between px-4 py-2 cursor-pointer rounded-md text-sm transition-all duration-300 ${
                showSection === "reminder" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
              }`}
            >
              <span className="flex items-center gap-x-3">
                <MdOutlineAlarm size={18} />
                Reminder Management
              </span>
              {showSection === "reminder" ? (
                <HiChevronUp className="text-white" />
              ) : (
                <HiChevronDown className="text-white" />
              )}
            </div>
            {showSection === "reminder" && (
              <div className="pl-8 mt-1 space-y-1 text-sm">
                {[
                  { label: "Active Reminder", path: "/app/active/reminder", icon: <MdAccessAlarm size={16} /> },
                  { label: "Inactive Reminder", path: "/app/deactive/reminder", icon: <MdOutlineAlarmOff size={16} /> }
                ].map((item) => (
                  <div
                    key={item.path}
                    onClick={() => onClickMenu(item.path)}
                    className={`flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md transition-all duration-300 ${
                      location.pathname === item.path ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
}
 
 
          {/* Message */}
          {/* <Link to="/app/message" className={`flex items-center justify-between px-4 py-2 mt-2 rounded-md text-sm transition-all duration-300 ${
            location.pathname === "/app/message" ? "bg-white text-[#0033cc]" : "hover:bg-white/20"
          }`}>
            <span className="flex items-center gap-x-3">
              <BiMessage size={18} />
              Message
            </span>
          </Link> */}
 
        </nav>
      </div>
    </>
  );
}
 
export default withRouter(Sidebar);