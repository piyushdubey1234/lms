import React from "react";
import { CgLogIn } from 'react-icons/cg';



export default function AddPtSession(props) {

  let { AddPtSessionModel, handleAppSeetingHideModalAdd, setBalance, fieldsQuote, addBalanceSubmit, addUserSesion, inputAddUserChange, allPackage, getAllTrainer } = props;

  return (


    <div className={AddPtSessionModel ? "fixed w-full top-0 left-0 h-full inset-0 z-40 overflow-hidden mt-0 flex justify-center items-center overflow-y-auto bg-black/40 md:p-0 p-1" : "hidden"} style={{ marginTop: '0rem', }}  >
      <div className="animate__animated animate__fadeInDown animate__faster bg-[#f8f8fb]  md:w-[32rem] w-full  mx-auto rounded shadow-lg  overflow-y-auto mt-2">
        {/*modal header*/}
        <div className="flex items-center justify-between p-6 py-2 bg-black border-b">
          <p className="text-[16px] font-medium text-white uppercase">Add PT Sesion</p>
          <div className="rounded-full cursor-pointer modal-close ">
            <svg onClick={() => handleAppSeetingHideModalAdd()} className="fill-current text-white/60 hover:text-white/100 " xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18">
              <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z">
              </path>
            </svg>
          </div>
        </div>

        <div className="p-4">

          <form autoComplete="off" className="p-4 space-y-4 capitalize border border-gray-300 ">



            <div className="w-full p-2">
              <div className="relative">
                <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Personal Trainer Sesion</label>
                <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={inputAddUserChange}
                  id="ptPackageId"
                  value={fieldsQuote && fieldsQuote.ptPackageId ? fieldsQuote.ptPackageId : ''}
                  name="ptPackageId">
                  <option value="">Please choose&hellip;</option>
                  {
                    allPackage && allPackage && allPackage.length > 0 ?
                      allPackage.map((element, index) => (

                        <option key={index} value={element && element.id ? element.id : null} >
                          {element && element.session ? element.session : "NA"}
                        </option>
                      )) : null
                  }
                </select>
              </div>
            </div>


            <div className="w-full p-2">
              <div className="relative">
                <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Personal Trainer</label>
                <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={inputAddUserChange}
                  id="trainerId"
                  value={fieldsQuote && fieldsQuote.trainerId ? fieldsQuote.trainerId : ''}
                  name="trainerId">
                  <option value="">Please choose&hellip;</option>
                  {
                    getAllTrainer && getAllTrainer && getAllTrainer.length > 0 ?
                      getAllTrainer.map((element, index) => (

                        <option key={index} value={element && element.id ? element.id : null} >
                          {element && element.trainerName ? element.trainerName : "NA"}
                        </option>
                      )) : null
                  }
                </select>
              </div>
            </div>









            <div className="flex justify-end py-0 space-x-4">
              <button className="bg-black  transition duration-150 text-white text-[.8125rem]  px-3 py-2 rounded-[.25rem] flex items-center hover:bg-[#f14646] " type="button" onClick={addBalanceSubmit} >
                ADD
                <CgLogIn size={18} className="ml-2" />
              </button>
            </div>




          </form>

        </div>
        {/*Footer*/}

      </div>
    </div>

  );
}
