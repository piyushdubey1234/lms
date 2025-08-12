import React from "react";
 
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import moment from "moment";
 
export default function AddFollowUpModal(props) {
  let {
    followUpModal,
    handleFollowUpHideModal,
    errorsFollowUp,
    inputChangeFollowUp,
    createFollowUp,
    fieldsFollowUp,
    dateAndTimeValue,
    setDateAndTimeValue,
  } = props;
 
  return (
    <div
      className={`${
        followUpModal
          ? "fixed inset-0 z-50 flex items-center justify-center"
          : "hidden"
      } bg-black/50`}
    >
      <div className="animate__animated animate__fadeInDown animate__faster bg-white md:w-[38rem] w-full mx-auto rounded shadow-lg overflow-y-auto mt-2">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-[16px] font-medium text-black">Add Follow Up</h2>
          <div className="rounded-full cursor-pointer modal-close">
            <svg
              onClick={() => handleFollowUpHideModal()}
              className="fill-current text-black hover:text-black"
              xmlns="http://www.w3.org/2000/svg"
              width={18}
              height={18}
              viewBox="0 0 18 18"
            >
              <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z"></path>
            </svg>
          </div>
        </div>
 
        {/* Body */}
        <div className="p-4 space-y-5">
          {/* Comment Input */}
          <div className="w-full">
            <label
              className="block text-sm font-medium text-black mb-1"
              htmlFor="comment"
            >
              Comment:
            </label>
            <input
              className={`w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 ring-gray-500 ${
                errorsFollowUp && errorsFollowUp["comment"]
                  ? "border-red-500"
                  : ""
              }`}
              id="comment"
              name="comment"
              placeholder="Enter comment..."
              value={fieldsFollowUp?.comment || ""}
              type="text"
              onChange={inputChangeFollowUp}
            />
            {errorsFollowUp && errorsFollowUp["comment"] && (
              <div className="text-xs text-red-500 mt-1">
                {errorsFollowUp["comment"]}
              </div>
            )}
          </div>
 
          {/* DateTime Picker */}
          <div className="w-full">
            <label
              className="block text-sm font-medium text-black mb-1"
              htmlFor="reminderDate"
            >
              Date:
            </label>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                  slotProps={{
                    textField: {
                      variant: "outlined",
                      size: "small",
                      fullWidth: true,
                      placeholder: "Select Date & Time",
                      InputProps: {
                        readOnly: true, // prevents manual typing
                      },
                    },
                  }}
                  value={dateAndTimeValue}
                  onChange={(newValue) => setDateAndTimeValue(newValue)}
                  disablePast
                  ampm={true} // shows AM/PM selector
                />
              </DemoContainer>
            </LocalizationProvider>
          </div>
 
          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={createFollowUp}
              className="bg-[#0A22A8] text-white px-6 py-2 rounded hover:bg-blue-700 flex items-center"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
 
 