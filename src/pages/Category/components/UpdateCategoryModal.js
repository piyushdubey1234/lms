import React from "react";
import { CgLogIn } from 'react-icons/cg';
 
 
 
export default function UpdateCategoryModal(props) {
 
  let { updateCategoryModal, handleUpdateCategoryModalClose, errorsUpdateQuote, inputChangeUpdateUser, updateCategory, fieldsUserUpdate } = props;
 
 
  return (
 
 
     <div
      className={
        updateCategoryModal
          ? "fixed w-full left-0 h-full inset-0 z-40 flex justify-center items-center overflow-y-auto bg-black/40 p-2"
          : "hidden"
      }
    >
      <div className="animate__animated animate__fadeInDown animate__faster bg-[#f8f8fb] md:w-[38rem] w-full mx-auto rounded shadow-lg overflow-y-auto mt-2">
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-[16px] font-medium text-black ">Update Category</h2>
          <div className="rounded-full cursor-pointer modal-close ">
            <svg onClick={() => handleUpdateCategoryModalClose()} className="fill-current text-wblack  " xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18">
              <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z">
              </path>
            </svg>
          </div>
        </div>
 
        <div className="p-4">
         
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="w-full">
                <label className="block text-xs font-medium text-black md:text-left" for="username">Name :</label>
                <input className={`w-full p-2 mt-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 ring-black  ${errorsUpdateQuote && !errorsUpdateQuote["name"] ? "border  placeholder-gray-500" : "border  border-red-500 "}`}
                  id="name" name="name" placeholder="Name..." value={fieldsUserUpdate && fieldsUserUpdate.name ? fieldsUserUpdate.name : null} type="text" onChange={inputChangeUpdateUser} />
                {errorsUpdateQuote && errorsUpdateQuote["name"] ?
                  <div className="text-xs text-red-500 invalid-feedback">
                    {errorsUpdateQuote["name"]}
                  </div>
                  : null}
              </div>
            </div>
 
            {/* btns */}
            <div className="flex justify-end pt-10 space-x-4">
              <button className="bg-[#0A22A8] text-white px-6 py-2 rounded hover:bg-blue-700 flex items-center"
                onClick={updateCategory}
              >Submit
               
              </button>
            </div>
         
        </div>
        {/*Footer*/}
 
      </div >
    </div >
 
  );
}
 
 