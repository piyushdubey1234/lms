import React from "react";
import { withRouter } from "react-router-dom";
import { Link } from "react-router-dom";
import { BiRestaurant, BiBody, BiSupport, BiCategory } from "react-icons/bi";
import { FaUserEdit, FaUserCheck } from "react-icons/fa";
import { MdOutlineDashboard, MdRestaurantMenu, MdOutlineSportsGymnastics, MdOutlineSystemSecurityUpdateWarning } from "react-icons/md";
import { HiChevronRight, HiChevronDown } from "react-icons/hi";
import { GiCarWheel, GiGymBag } from "react-icons/gi";
import { MdOutlineClass } from 'react-icons/md';
import { RiParkingBoxLine, RiFileList2Line } from "react-icons/ri";
import { SiOpenaigym } from "react-icons/si";
import { TbMassage, TbChecklist, TbListCheck } from "react-icons/tb";
import { SlOrganization } from "react-icons/sl";
import { BsBookmarkFill } from "react-icons/bs";




function Sidebar({ location, history }) {

  const [navbarOpen, setNavbarOpen] = React.useState(false);
  const [user, setUser] = React.useState(0);
  const [ems, setEms] = React.useState(1);
  const [restro, setRestro] = React.useState(2);
  const [massage, setMassage] = React.useState(3);
  const [valet, setValet] = React.useState(4);
  const [classes, setClasses] = React.useState(5);

  const onClickMenu = (url) => {
    history.push(url);
    setTimeout(() => {
      setNavbarOpen(!navbarOpen)
    }, 150);

  }
  




  return (
    <>

      <button className={` ${navbarOpen === true ? 'hidden' : 'flex'} absolute top-0 left-0 px-5 items-center justify-center border-r border-gray-200 text-gray-500 focus:outline-none focus:bg-gray-800 focus:text-gray-600 z-50 h-16 lg:hidden `} onClick={() => setNavbarOpen(!navbarOpen)}>
        <svg width="19" height="17" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 15.0003V17.0003H18V15.0003H0ZM14.404 0.904297L12.99 2.3183L16.172 5.5003L12.99 8.6823L14.404 10.0963L19 5.5003L14.404 0.904297ZM0 8.0003V10.0003H9V8.0003H0ZM0 1.0003V3.0003H9V1.0003H0Z" fill="black" />
        </svg>
      </button>

      {navbarOpen ?
        <div className={` ${navbarOpen === false ? 'hidden' : ''} lg:hidden lg:flex-shrink-0 lg:static inset-0 z-50 fixed bg-black bg-opacity-50`} onClick={() => setNavbarOpen(!navbarOpen)}>
          <div className="absolute top-0 z-40 flex items-center justify-center w-12 h-12 rounded-full focus:outline-none focus:bg-gray-600 left-72 lg:left-80 " aria-label="Close sidebar">
            <svg className="w-6 h-6 text-white" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12">
              </path>
            </svg>
          </div>
        </div>
        : null}

      <div className={` ${navbarOpen === false ? 'hidden' : 'flex'} fixed left-0 inset-y-0 lg:static lg:flex w-72 z-50 flex-col `} onClick={() => setNavbarOpen(!navbarOpen)}>
        <div className="relative flex flex-col flex-1 h-full max-h-full w-72">
          <div onClick={() => onClickMenu('dashboard')} className="z-50 flex items-center w-full h-20 px-2 py-2 pl-6 space-x-3 bg-black cursor-pointer">
            <img src="dist/img/fitclub-logo.png" className="w-10" alt="Fitclub-logo" />
            <span className="text-xl font-semibold text-white capitalize ">fitclub Admin</span>
          </div>



          <nav className="relative z-10 flex flex-col flex-wrap items-center justify-between h-full px-6 overflow-auto overflow-y-auto bg-black w-72">
            <div className="flex flex-col flex-wrap items-center justify-between flex-1 w-full mx-auto">

              <div className={"relative z-40 flex-1 w-full "}>


                <div className="mt-2">
                  <Link className={"text-sm p-3 flex items-center space-x-4 hover:bg-[#FFFFFF]/10 rounded-md  " + (location.pathname === "/app/dashboard" ? " text-[#75f94c] bg-[#FFFFFF]/10" : "text-[#F5F4F7]")} to="/app/dashboard" >
                    <MdOutlineDashboard className="text-[1rem]" />
                    <p> Dashboard</p>
                  </Link>
                </div>


                {user === "1" ?
                  <div>
                    <span onClick={() => setUser(user === "1" ? 0 : "1")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <FaUserEdit size={20} />
                        </div>
                        <span className="text-[13px] ">User Management</span>
                      </div>
                      {
                        user === "1" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                    <div onClick={() => onClickMenu('/app/user')} className={`text-sm p-3 flex items-center space-x-4 hover:bg-[#FFFFFF]/10 rounded-md ${location.pathname === "/app/user" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex ml-4 space-x-3">
                        <FaUserCheck className="text-[1rem]" />
                        <p>User List</p>
                      </div>
                    </div>
                  </div>
                  :
                  <span onClick={() => setUser(user === "1" ? 0 : "1")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                    <div className="flex space-x-4 ">
                      <div className="">
                        <FaUserEdit size={20} />
                      </div>
                      <span className="text-[13px] ">User Management</span>
                    </div>
                    {
                      user === "1" ? <HiChevronDown /> : <HiChevronRight />
                    }
                  </span>
                }

                {
                  ems === "2" ?
                    <div>
                      <span onClick={() => setEms(ems === "2" ? 0 : "2")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex space-x-4 ">
                          <div className="">
                            <MdOutlineSportsGymnastics size={20} />
                          </div>
                          <span className="text-[13px] ">EMS Management</span>
                        </div>
                        {
                          ems === "2" ? <HiChevronDown /> : <HiChevronRight />
                        }
                      </span>
                      <div onClick={() => onClickMenu('/app/ems')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/ems" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <SiOpenaigym className="text-[1rem]" />
                          <p>EMS Trainer List</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/emsSlot')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/emsSlot" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <GiGymBag className="text-[1rem]" />
                          <p>EMS Slot</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/emsBookList')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/emsBookList" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <MdOutlineSystemSecurityUpdateWarning className="text-[1rem]" />
                          <p>EMS Book List</p>
                        </div>
                      </div>
                    </div>
                    :
                    <span onClick={() => setEms(ems === "2" ? 0 : "2")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <MdOutlineSportsGymnastics size={20} />
                        </div>
                        <span className="text-[13px] ">EMS Management</span>
                      </div>
                      {
                        ems === "2" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                }


                {
                  restro === "3" ?
                    <div>
                      <span onClick={() => setRestro(restro === "3" ? 0 : "3")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex space-x-4 ">
                          <div className="">
                            <BiRestaurant size={20} />
                          </div>
                          <span className="text-[13px] ">Restaurent Management</span>
                        </div>
                        {
                          restro === "3" ? <HiChevronDown /> : <HiChevronRight />
                        }
                      </span>
                      <div onClick={() => onClickMenu('/app/restaurent')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/restaurent" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <MdRestaurantMenu className="text-[1rem]" />
                          <p>Resturent Employee  List</p>
                        </div>
                      </div>
                    </div>
                    :
                    <span onClick={() => setRestro(restro === "3" ? 0 : "3")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <BiRestaurant size={20} />
                        </div>
                        <span className="text-[13px] ">Restaurent Management</span>
                      </div>
                      {
                        restro === "3" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                }


                {
                  massage === "4" ?
                    <div>
                      <span onClick={() => setMassage(massage === "4" ? 0 : "4")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex space-x-4 ">
                          <div className="">
                            <TbMassage size={20} />
                          </div>
                          <span className="text-[13px] ">Massage Management</span>
                        </div>
                        {
                          massage === "4" ? <HiChevronDown /> : <HiChevronRight />
                        }
                      </span>
                      <div onClick={() => onClickMenu('/app/massage')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/massage" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <RiFileList2Line className="text-[1rem]" />
                          <p>Massage Trainer List</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/massageSlot')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/massageSlot" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <BiBody className="text-[1rem]" />
                          <p>Massage Slot</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/massageBookList')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/massageBookList" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <SlOrganization className="text-[1rem]" />
                          <p>Massage Book List</p>
                        </div>
                      </div>
                    </div>
                    :
                    <span onClick={() => setMassage(massage === "4" ? 0 : "4")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <TbMassage size={20} />
                        </div>
                        <span className="text-[13px] ">Massage Management</span>
                      </div>
                      {
                        massage === "4" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                }
                {
                  valet === "5" ?
                    <div>
                      <span onClick={() => setValet(valet === "5" ? 0 : "5")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex space-x-4 ">
                          <div className="">
                            <GiCarWheel size={20} />
                          </div>
                          <span className="text-[13px] ">Valet Management</span>
                        </div>
                        {
                          valet === "5" ? <HiChevronDown /> : <HiChevronRight />
                        }
                      </span>
                      <div onClick={() => onClickMenu('/app/valet')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/valet" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <TbChecklist className="text-[1rem]" />
                          <p>Valet Employee List</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/parking')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/parking" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <RiParkingBoxLine className="text-[1rem]" />
                          <p>Parking List</p>
                        </div>
                      </div>
                    </div>
                    :
                    <span onClick={() => setValet(valet === "5" ? 0 : "5")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <GiCarWheel size={20} />
                        </div>
                        <span className="text-[13px] ">Valet Management</span>
                      </div>
                      {
                        valet === "5" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                }


                {
                  classes === "6" ?
                    <div>
                      <span onClick={() => setClasses(classes === "6" ? 0 : "6")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex space-x-4 ">
                          <div className="">
                            <MdOutlineClass size={20} />
                          </div>
                          <span className="text-[13px] ">Classes Management</span>
                        </div>
                        {
                          classes === "6" ? <HiChevronDown /> : <HiChevronRight />
                        }
                      </span>
                      <div onClick={() => onClickMenu('/app/groupClass')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/groupClass" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <SiOpenaigym className="text-[1rem]" />
                          <p>Group Class Trainer List</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/groupClassCategory')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/groupClassCategory" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <BiCategory className="text-[1rem]" />
                          <p>Group Class Category List</p>
                        </div>
                      </div>
                      <div onClick={() => onClickMenu('/app/classes')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/classes" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <TbListCheck className="text-[1rem]" />
                          <p>Classes Slot List</p>
                        </div>
                      </div>

                      <div onClick={() => onClickMenu('/app/classBookList')} className={` accor hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "/app/classBookList" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                        <div className="flex ml-4 space-x-3">
                          <BsBookmarkFill className="text-[1rem]" />
                          <p>Class Book List</p>
                        </div>
                      </div>
                    </div>
                    :
                    <span onClick={() => setClasses(classes === "6" ? 0 : "6")} className={` hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150  ${location.pathname === "/app/portfolio" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                      <div className="flex space-x-4 ">
                        <div className="">
                          <MdOutlineClass size={20} />
                        </div>
                        <span className="text-[13px] ">Classes Management</span>
                      </div>
                      {
                        classes === "6" ? <HiChevronDown /> : <HiChevronRight />
                      }
                    </span>
                }

                {/* <div onClick={() => onClickMenu('app/support')} className={`hover:bg-[#FFFFFF]/10 cursor-pointer rounded-md h-12 items-center flex justify-between px-3 py-2 text-[13px]  transition ease-in-out duration-150 ${location.pathname === "app/support" ? "text-[#75f94c] bg-[#FFFFFF]/10" : "text-white"}`}>
                  <div className="flex ml-4 space-x-3">
                    <RiWallet3Fill className="text-[1rem]" />
                    <p>Support Management</p>
                  </div>
                </div> */}


                <div className="mt-2">
                  <Link className={"text-sm p-3 flex items-center space-x-4 hover:bg-[#FFFFFF]/10 rounded-md  " + (location.pathname === "/app/support" ? " text-[#75f94c] bg-[#FFFFFF]/10" : "text-[#F5F4F7]")} to="/app/support" >
                    <BiSupport className="text-[1rem]" />
                    <p>Support Management</p>
                  </Link>
                </div>


              </div>
            </div>
          </nav>

        </div>


      </div>
    </>
  );

}

export default withRouter(Sidebar);
