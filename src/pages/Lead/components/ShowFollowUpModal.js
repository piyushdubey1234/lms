import React from "react";
import { CgLogIn } from 'react-icons/cg';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import moment from 'moment';

export default function ShowFollowUpModal(props) {

  let { showFollowUpModal, handleHideFollowUpModal, followUpItems, followUpTotal, offset } = props;

  console.log('followUpItems_______', followUpItems);

  return (


    <div className={showFollowUpModal ? "fixed w-full lg:left-24 left-0 h-full inset-0 z-40 overflow-hidden mt-0 flex justify-center items-center overflow-y-auto bg-black/40 md:p-0 p-1" : "hidden"} style={{ marginTop: '0rem', }}  >
      <div className="animate__animated animate__fadeInDown animate__faster bg-[#f8f8fb] md:w-[38rem] w-full mx-auto rounded shadow-lg overflow-y-auto mt-2">
        <div className="flex items-center justify-between p-6 py-2 bg-blue-500 border-b">
          <p className="text-[16px] font-medium text-white uppercase">Follow Up List</p>
          <div className="rounded-full cursor-pointer modal-close ">
            <svg onClick={() => handleHideFollowUpModal()} className="fill-current text-white/60 hover:text-white/100 " xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18">
              <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z">
              </path>
            </svg>
          </div>
        </div>


        <div className="max-w-full overflow-x-auto">
          <div className="inline-block min-w-full ">
            <div className="overflow-x-auto">
              <table className="min-w-full border-0 divide-y ">
                <thead className="bg-gray-200 rounded-t">
                  <tr className="">
                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">UserName</th>
                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Comment</th>
                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Follow Up Date</th>
                  </tr>
                </thead>

                <tbody>
                  {
                    followUpItems && followUpItems.length > 0 ?
                      followUpItems.map((element, index) => (<React.Fragment key={element.id}>
                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                            {offset + index + 1}</td>

                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{element && element.userId && element.userId.userName ? element.userId.userName : "-"}</td>
                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{element && element.comment ? element.comment : "-"}</td>
                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.reminderDate))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                          {/* <td className="px-2 py-3 text-sm text-gray-600 whitespace-nowrap">
                            <span className="flex justify-center pl-1">
                              {element.isDisable === false ?
                                <div class="targetablepx-4 tooltip px-3 py-1 font-medium tracking-wider text-blue-100 bg-red-500 border rounded-md shadow-sm hover:shadow-lg hover:bg-green-400 cursor-pointer" onClick={() => this.disableLead(element)}>
                                  <label>Disabled</label>
                                </div>
                                : <div class="targetablepx-4 tooltip px-3 py-1 font-medium tracking-wider text-blue-100 bg-green-700 border rounded-md shadow-sm hover:shadow-lg hover:bg-green-400 cursor-pointer" onClick={() => this.disableLead(element)}>
                                  <label>Enabled</label>
                                </div>}
                            </span>
                          </td> */}



                        </tr>
                      </React.Fragment>))
                      : (<tr className="bg-white bg-opacity-5 " >
                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not Found</td>
                      </tr>)
                  }
                </tbody>

              </table>
            </div>
          </div>
        </div>


      </div >
    </div >

  );
}
