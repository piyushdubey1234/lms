import React from "react";
import Modal from 'react-modal';



export default function CreateAddQuoteModal(props) {

  let { addQuoteModal, handleAddUserHideModal, errorsQuote, inputAddUserChange, fieldsQuote, createAddUserSubmit, filesDetails } = props;

  return (

    <Modal isOpen={addQuoteModal} >


      <div className="fixed inset-0 z-50 flex items-center justify-center w-full overflow-hidden main-modal h-100 animated fadeIn faster" style={{ background: 'rgba(0,0,0,.7)' }}>
        <div className="z-50 w-11/12 mx-auto overflow-y-auto bg-white border border-teal-500 rounded shadow-lg modal-container md:max-w-md">
          <div className="px-6 py-4 text-left modal-content">
            {/*Title*/}
            <div className="flex items-center justify-between pb-3">
              <p className="text-2xl font-bold">Add User</p>
              <div className="z-50 cursor-pointer modal-close">
                <svg onClick={() => handleAddUserHideModal()} className="text-black fill-current" xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18">
                  <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z">
                  </path>
                </svg>
              </div>
            </div>

            <form autoComplete="off">
              <div className="{otpSent?'disableArea':''}">
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Name :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["name"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="name" name="name" placeholder="Name" value={fieldsQuote.name} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["name"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["name"]}
                    </div>
                    : null}
                </div>
              </div>

              <div className="{otpSent?'disableArea':''}">
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Email :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["email"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="email" name="email" placeholder="Email" value={fieldsQuote.email} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["email"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["email"]}
                    </div>
                    : null}
                </div>
              </div>


              <div >
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Mobile :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["mobile"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="mobile" name="mobile" placeholder="Mobile" value={fieldsQuote.mobile} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["mobile"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["mobile"]}
                    </div>
                    : null}
                </div>
              </div>

              <div >
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Gender :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["gender"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="gender" name="gender" placeholder="Gender" value={fieldsQuote.gender} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["gender"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["gender"]}
                    </div>
                    : null}
                </div>
              </div>

              <div >
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Type :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["type"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="type" name="type" placeholder="Type" value={fieldsQuote.type} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["type"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["type"]}
                    </div>
                    : null}
                </div>
              </div>

              <div >
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Country :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["country"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="country" name="country" placeholder="Country" value={fieldsQuote.country} type="text" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["country"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["country"]}
                    </div>
                    : null}
                </div>
              </div>

              <div >
                <div className="relative mt-1 shadow-sm">
                  <label class="block text-gray-700 text-base font-bold mb-2" for="username">Password :</label>
                  <input className={`w-full px-3 py-3 text-sm transition-all duration-150 ease-linear bg-white border border-gray-400 rounded shadow form-select border-1 placeholder-blueGray-400 text-blueGray-600 focus:outline-none focus:ring ${errorsQuote && !errorsQuote["password"] ? "border border-red-500 placeholder-gray-500" : "border border-opacity-100 border-red-500 "}`}
                    id="password" name="password" placeholder="Password" value={fieldsQuote.password} type="password" onChange={inputAddUserChange} />
                  {errorsQuote && errorsQuote["password"] ?
                    <div className="text-yellow-600 invalid-feedback">
                      {errorsQuote["password"]}
                    </div>
                    : null}
                </div>
              </div>


              {
                filesDetails ?
                  <>
                    <div className="w-full mt-1 mr-2 ">
                      <img src={filesDetails && filesDetails.imageURL ? filesDetails.imageURL : "NA"}
                        alt=" " height="20%" width="20%" />
                    </div>
                  </> :
                  null
              }
              <div className="w-64 mx-auto mt-4 sm:w-72">
                <button className="flex justify-center w-full px-4 py-2 mx-auto text-lg font-semibold text-white uppercase transition duration-150 ease-in-out bg-blue-500 border border-blue-500 rounded-full xl hover:bg-blue hover:text-white focus:outline-none focus:border-blue-500 focus:shadow-outline-yellow active:bg-blue-500" type="button" onClick={createAddUserSubmit}>Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>


    </Modal>



  );
}
