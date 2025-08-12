// src/pages/Customer/AddCustomerForm.jsx
import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";
 
const AddCustomerModal = (props) => {
    const [formData, setFormData] = useState({
        customerType: "Business",
        salutation: "",
        firstName: "",
        lastName: "",
        companyName: "",
        displayName: "",
        currency: "INR",
        email: "",
        workPhone: "",
        phone: "",
        pan: "",
        gstin: "",
        fileUpload: "",
        website: "",
        department: "",
    });
    const [activeTab, setActiveTab] = useState("Other Details");
    const tabs = ["Other Details", "Address", "Contact Persons", "Remarks"];
 
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
 
    const handleRadioChange = (e) => {
        setFormData({ ...formData, customerType: e.target.value });
    };
 
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting: ", formData);
        // Add customerService.createCustomer(formData) here
    };
    
 
    const handleAddContactPersonModal = (data) => {
    this.props.history.push("/app/ContactPerson" );
 
  };
 
    return (
        <form onSubmit={handleSubmit} className="p-6 bg-white min-h-screen overflow-y-scroll">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">New Customer</h2>
 
            {/* Customer Type */}
            <div className="mb-4  flex gap-6 border-t">
                <h4 className="mt-4">Customer Type</h4>
                <label className="flex items-center mt-4 gap-2">
                    <input type="radio" name="customerType" value="Business" checked={formData.customerType === 'Business'} onChange={handleRadioChange} /> Business
                </label>
                <label className="flex items-center mt-4 gap-2">
                    <input type="radio" name="customerType" value="Individual" checked={formData.customerType === 'Individual'} onChange={handleRadioChange} /> Individual
                </label>
            </div>
 
            {/* Main Fields */}
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <label htmlFor="salutation" className="block mb-1 text-sm font-medium text-black">Salutation</label>
                    <select name="salutation" id="salutation" value={formData.salutation} onChange={handleChange} className="border p-2 rounded w-full">
                        <option value="">Select</option>
                        <option value="Mr">Mr</option>
                        <option value="Ms">Ms</option>
                        <option value="Mrs">Mrs</option>
                    </select>
                </div>
 
                <div>
                    <label htmlFor="firstName" className="block mb-1 text-sm font-medium text-black">First Name</label>
                    <input type="text" id="firstName" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="lastName" className="block mb-1 text-sm font-medium text-black">Last Name</label>
                    <input type="text" id="lastName" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="companyName" className="block mb-1 text-sm font-medium text-black">Company Name</label>
                    <input type="text" id="companyName" name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="displayName" className="block mb-1 text-sm font-medium text-black">Company Display Name</label>
                    <input type="text" id="displayName" name="displayName" placeholder="Display Name" value={formData.displayName} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="currency" className="block mb-1 text-sm font-medium text-black">Currency</label>
                    <select name="currency" id="currency" value={formData.currency} onChange={handleChange} className="border p-2 rounded w-full">
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                    </select>
                </div>
 
                <div>
                    <label htmlFor="email" className="block mb-1 text-sm font-medium text-black">Company Email</label>
                    <input type="email" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="workPhone" className="block mb-1 text-sm font-medium text-black">Work Phone Number</label>
                    <input type="text" id="workPhone" name="workPhone" placeholder="Work Phone" value={formData.workPhone} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
 
                <div>
                    <label htmlFor="phone" className="block mb-1 text-sm font-medium text-black">Phone Number</label>
                    <input type="text" id="phone" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="border p-2 rounded w-full" />
                </div>
            </div>
 
 
            {/* Tabs */}
            <div className="flex mt-6 border-b">
                {tabs.map((tab) => (
                    <div key={tab} className="mr-4">
                        <button
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 font-semibold cursor-pointer focus:outline-none ${activeTab === tab
                                    ? "border-b-2 border-blue-600 text-blue-600"
                                    : "text-gray-600"
                                }`}
                        >
                            {tab}
                        </button>
                    </div>
                ))}
            </div>
 
            {/* Conditional Content Divs */}
            <div className="mt-4">
                {activeTab === "Other Details" && (
                    <div className="grid grid-cols-3 gap-4 mt-4">
                        {/* PAN */}
                        <div>
                            <label htmlFor="pan" className="block text-sm font-medium text-black mb-1">PAN Card Number</label>
                            <input
                                type="text"
                                name="pan"
                                id="pan"
                                placeholder="Pan"
                                value={formData.pan}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                        </div>
 
                        {/* Payment Terms */}
                        <div>
                            <label htmlFor="paymentTerms" className="block text-sm font-medium text-black mb-1">Payment Terms</label>
                            <select
                                name="paymentTerms"
                                id="paymentTerms"
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            >
                                <option value="Due on Receipt">Due on Receipt</option>
                                <option value="Net 15">Net 15</option>
                            </select>
                        </div>
 
                        {/* GSTIN */}
                        <div>
                            <label htmlFor="gstin" className="block text-sm font-medium text-black mb-1">GSTIN</label>
                            <input
                                type="text"
                                name="gstin"
                                id="gstin"
                                placeholder="GSTIN"
                                value={formData.gstin}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                        </div>
 
                        {/* File Upload */}
                        <div>
                            <label htmlFor="fileUpload" className="block text-sm font-medium text-black mb-1">Upload Document</label>
                            <input
                                type="file"
                                name="fileUpload"
                                id="fileUpload"
                               onChange={(e) => setFormData({ ...formData, fileUpload: e.target.files[0] })}

                                className="border p-2 rounded w-full"
                            />
                        </div>
 
                        {/* Website */}
                        <div>
                            <label htmlFor="website" className="block text-sm font-medium text-black mb-1">Website URL</label>
                            <input
                                type="url"
                                name="website"
                                id="website"
                                placeholder="www.vivo.com"
                                value={formData.website}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                        </div>
 
                        {/* Department */}
                        <div>
                            <label htmlFor="department" className="block text-sm font-medium text-black mb-1">Department</label>
                            <input
                                type="text"
                                name="department"
                                id="department"
                                placeholder="Department"
                                value={formData.department}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                        </div>
                    </div>
                )}
 
                {activeTab === "Address" && (
                   <div className="mt-6">
  <div className="grid grid-cols-2 gap-12">
    {/* Billing Address */}
    <div>
      <h3 className="text-base font-semibold mb-3">Billing Address</h3>
 
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="billing-attention" className="block text-sm font-medium mb-1">Attention</label>
          <input id="billing-attention" placeholder="Attention" className="border p-2 rounded w-full" />
        </div>
        <div>
          <label htmlFor="billing-country" className="block text-sm font-medium mb-1">Country / Region</label>
          <select id="billing-country" className="border p-2 rounded w-full">
            <option>Country</option>
          </select>
        </div>
      </div>
 
      <div className="grid grid-cols-1 gap-4 mt-4">
        <div>
          <label htmlFor="billing-address1" className="block text-sm font-medium mb-1">Address 1</label>
          <input id="billing-address1" placeholder="Address 1" className="border p-2 rounded w-full" />
        </div>
        <div>
          <label htmlFor="billing-address2" className="block text-sm font-medium mb-1">Address 2</label>
          <input id="billing-address2" placeholder="Address 2" className="border p-2 rounded w-full" />
        </div>
      </div>
 
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label htmlFor="billing-city" className="block text-sm font-medium mb-1">City</label>
          <input id="billing-city" placeholder="City" className="border p-2 rounded w-full" />
        </div>
        <div>
          <label htmlFor="billing-state" className="block text-sm font-medium mb-1">State</label>
          <select id="billing-state" className="border p-2 rounded w-full">
            <option>Select</option>
          </select>
        </div>
      </div>
 
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label htmlFor="billing-pincode" className="block text-sm font-medium mb-1">Pin Code</label>
          <input id="billing-pincode" placeholder="Pin Code" className="border p-2 rounded w-full" />
        </div>
        <div>
          <label htmlFor="billing-phone" className="block text-sm font-medium mb-1">Phone Number</label>
          <input id="billing-phone" placeholder="Phone Number" className="border p-2 rounded w-full" />
        </div>
      </div>
    </div>
  </div>
</div>
 
                )}
 
                {activeTab === "Contact Persons" && (
                    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-base font-semibold">Contact Persons <span className="ml-1"></span></h2>
        <button className="text-blue-600 text-sm font-medium hover:underline">
           
          + Add Contact Persons
        </button>
      </div>
 
      <div className="overflow-x-auto border border-gray-200 rounded-md">
        <table className="min-w-full text-sm text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-gray-700 font-medium">
              <th className="px-4 py-2">Salutation</th>
              <th className="px-4 py-2">First Name</th>
              <th className="px-4 py-2">Last Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Mobile Number</th>
              <th className="px-4 py-2">Skype ID/Number</th>
              <th className="px-4 py-2">Designation</th>
              <th className="px-4 py-2">Department</th>
              <th className="px-4 py-2">Delete</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="px-4 py-2">Mr.</td>
              <td className="px-4 py-2">Jack</td>
              <td className="px-4 py-2">Smith</td>
              <td className="px-4 py-2">admin@gmail.com</td>
              <td className="px-4 py-2">9876543210</td>
              <td className="px-4 py-2">9876543210</td>
              <td className="px-4 py-2">Employee</td>
              <td className="px-4 py-2">Private</td>
              <td className="px-4 py-2 text-center text-red-600 cursor-pointer">
                <FaTrash size={14} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
                )}
 
                {activeTab === "Remarks" && (
                    <div className="mt-6">
  <label htmlFor="remarks" className="block text-base font-semibold mb-2">Remarks</label>
  <textarea
    id="remarks"
    placeholder="Text here..."
    rows={5}
    className="w-full p-3 border border-blue-200 rounded-md focus:outline-none focus:ring-1 focus:ring-black resize-none"
  ></textarea>
</div>
                )}
            </div>
 
 
            {/* Other Details Section */}
 
 
 
            <p className="text-sm text-black mt-4">
                <strong>Customer Owner:</strong> Assign a user as the customer owner to provide access only to the data of this customer. <a href="#" className="text-blue-600 underline">Learn More</a>
            </p>
 
            <div className="mt-6 flex gap-4">
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700" >Save</button>
                <button type="button" className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300">Cancel</button>
            </div>
        </form>
    );
};
 
export default AddCustomerModal;