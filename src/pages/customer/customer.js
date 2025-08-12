import React, { Component } from "react";
import { MoreVertical } from "lucide-react";
import { MdAdd } from "react-icons/md";
import { FaEye, FaFileInvoiceDollar } from "react-icons/fa";
 
class CustomerPage extends Component {
  // If you're not using constructor, this syntax is okay for class field methods
  handleOpenCreateCustomerModal = (data) => {
    this.props.history.push("/app/newCustomer" );
 
  };
 
  render() {
    return (
      <div className="p-6 pt-20 bg-white min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 ml-5">
          <h1 className="text-2xl font-bold text-gray-800">Active Customers</h1>
          <div className="flex items-center gap-3">
            <button onClick={this.handleOpenCreateCustomerModal} className="flex items-center gap-2 text-blue-900">
              <MdAdd size={20} />
              Add New Customer
            </button>
            <button className="p-2">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
 
        {/* Table */}
        <table className="w-full text-sm text-left text-black">
          <thead>
            <tr>
              <th className="px-6 py-3 border-b border-t">Name</th>
              <th className="px-6 py-3 border-b border-t">Company Name</th>
              <th className="px-6 py-3 border-b border-t">Email</th>
              <th className="px-6 py-3 border-b border-t">Phone Number</th>
              <th className="px-6 py-3 border-b border-t">Recievals</th>
              <th className="px-6 py-3 border-b border-t text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
              <tr key={id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">John Doe</td>
                <td className="px-6 py-4">Comfygen</td>
                <td className="px-6 py-4">john@example.com</td>
                <td className="px-6 py-4">+91 9876543210</td>
                <td className="px-6 py-4">Rs. 50</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1 text-blue-600 hover:underline">
                      <FaEye className="text-xs" /> Overview
                    </button>
                    <button className="flex items-center gap-1 text-green-600 hover:underline">
                      <FaFileInvoiceDollar className="text-xs" /> Transactions
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
 
export default CustomerPage;