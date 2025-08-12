import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import ReactPaginate from 'react-paginate';
import DialogExample from "./components/DialogExample/DialogExample";
import AddCategoryModal from "./components/AddCategoryModal";
import UpdateCategoryModal from "./components/UpdateCategoryModal";
import { isMobile } from "react-device-detect";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { BiSearch, BiArrowBack } from "react-icons/bi";
import { MdAdd, MdOutlineEdit } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import moment from "moment";
import { MdEdit , MdDelete } from "react-icons/md";
 
class Category extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fieldsQuote: {},
      errorsQuote: {},
      fieldsUserUpdate: {},
      errorsUpdateQuote: {},
      keyWord: '',
      offset: 0,
      size: 10,
      pageNo: 1,
      addCategoryModal: false,
      updateCategoryModal: false
    };
  }
 
  componentDidMount() {
    this.fetchCategories();
  }
 
  fetchCategories = () => {
    const { keyWord, pageNo, size } = this.state;
    const data = { keyWord, pageNo, size };
    this.props.dispatch(userActions.getCategoryList(data));
  }
 
  handleSearch = (e) => {
    this.setState({ keyWord: e.target.value, pageNo: 1 }, this.fetchCategories);
  }
 
  handlePageClick = (data) => {
    this.setState({ pageNo: data.selected + 1 }, this.fetchCategories);
  }
 
  handleAddCategoryModal = () => this.setState({ addCategoryModal: true });
  handleAddCategoryModalClose = () => this.setState({ addCategoryModal: false, fieldsQuote: {}, errorsQuote: {} });
 
  handleUpdateCategoryModal = (data) => this.setState({ updateCategoryModal: true, fieldsUserUpdate: data });
  handleUpdateCategoryModalClose = () => this.setState({ updateCategoryModal: false });
 
  inputAddUserChange = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      fieldsQuote: { ...prev.fieldsQuote, [name]: value },
      errorsQuote: { ...prev.errorsQuote, [name]: '' }
    }));
  }
 
  inputChangeUpdateUser = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      fieldsUserUpdate: { ...prev.fieldsUserUpdate, [name]: value },
      errorsUpdateQuote: { ...prev.errorsUpdateQuote, [name]: '' }
    }));
  }
 
  validateFields = (fields, requiredFields) => {
    let isValid = true;
    const errors = {};
    requiredFields.forEach(field => {
      if (!fields[field]) {
        errors[field] = 'Cannot be empty';
        isValid = false;
      }
    });
    return [isValid, errors];
  }
 
  createCategorySubmit = () => {
    const [valid, errors] = this.validateFields(this.state.fieldsQuote, ['name']);
    if (!valid) return this.setState({ errorsQuote: errors });
    const reqData = { name: this.state.fieldsQuote.name };
    this.props.dispatch(userActions.createCategory(reqData));
  }
 
  updateCategory = () => {
    const [valid, errors] = this.validateFields(this.state.fieldsUserUpdate, ['name']);
    if (!valid) return this.setState({ errorsUpdateQuote: errors });
    const reqData = {
      id: this.state.fieldsUserUpdate.id,
      name: this.state.fieldsUserUpdate.name
    };
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(userActions.updateCategory(reqData, pagination));
  }
 
  updateCategoryStatus = (data) => {
    const datatemp = { id: data.id };
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    confirmAlert({
      title: 'Confirm to change status?',
      message: `Are you sure to change status of ${data.name}?`,
      buttons: [
        {
          label: 'Yes',
          onClick: () => this.props.dispatch(userActions.updateCategoryStatus(datatemp, pagination))
        },
        { label: 'No' }
      ]
    });
  }
 
  deleteCategory = (data) => {
    const datatemp = { id: data.id };
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    confirmAlert({
      title: 'Confirm to delete?',
      message: `Are you sure to delete ${data.name}?`,
      buttons: [
        {
          label: 'Yes',
          onClick: () => this.props.dispatch(userActions.deleteCategory(datatemp, pagination))
        },
        { label: 'No' }
      ]
    });
  }
 
  render() {
    const { users } = this.props;
    const { leadItems = [], leadTotal = 0, loading } = users;
 
    return (
      <div className="p-4 h-screen overflow-auto">
        <LoadingOverlay active={loading} spinner text="Please wait..." />
 
        <div className="bg-white p-6 rounded-md shadow-md pt-20">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-3">
                          <button>
                            <BiArrowBack onClick={() => this.props.history.goBack()} className="w-5 h-5" />
                          </button>
                          <h2 className="text-xl font-semibold  text-[#2E3A59]">Category List</h2>
                        </div>
 
            <div className="flex items-center space-x-4">
              <div className="relative">
                <BiSearch className="absolute left-3 top-3 text-black" />
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={this.handleSearch}
                  className="pl-10 placeholder-black pr-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:border-black"
                />
              </div>
              <button
                onClick={this.handleAddCategoryModal}
                className="flex items-center px-4 py-2 bg-[#0A22A8] text-white rounded-md hover:bg-blue-700 transition"
              >
                <MdAdd className="mr-1 text-lg" /> Add Category
              </button>
            </div>
          </div>
 
          <table className="min-w-full text-sm text-left">
           
              <tr>
                <th className="px-4 py-2 border-b">Sr.</th>
                <th className="px-4 py-2 border-b">Name</th>
                <th className="px-4 py-2 border-b">Date/Time</th>
                <th className="px-4 py-2 border-b text-center">Status</th>
                <th className="px-4 py-2 border-b text-center">Actions</th>
              </tr>
           
            <tbody>
              {leadItems.length > 0 ? leadItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50 border-b">
                  <td className="px-4 py-2">{this.state.offset + index + 1}</td>
                  <td className="px-4 py-2 capitalize">{item.name}</td>
                  <td className="px-4 py-2">{moment(new Date(item.createdAt)).format("YYYY-MM-DD HH:mm")}</td>
                  <td className="px-4 py-2 text-center">
                    <span
                      className={`text-sm font-medium cursor-pointer
            ${item.isDisable ? 'text-[#EB2B2B]' : 'text-[#29BB16]'}`}
                      onClick={() => this.updateCategoryStatus(item)}
                    >
                      {item.isDisable ? 'Disable' : 'Enable'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-center space-x-2 ">
                    <button onClick={() => this.handleUpdateCategoryModal(item)} className="p-1.5 hover:bg-gray-100 rounded-full">
                      <MdEdit className="text-[#29BB16] text-lg " />
                    </button>
                    <button onClick={() => this.deleteCategory(item)} className="p-1.5 hover:bg-gray-100 rounded-full">
                      <MdDelete className="text-[#EB2B2B] text-lg" />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="px-4 py-2 text-center text-gray-500">No categories found.</td>
                </tr>
              )}
            </tbody>
          </table>
 
          <div className="flex justify-end pr-12 mt-10">
  {leadTotal > 10 && (
    <div className="bg-white rounded-md shadow-md px-6 py-3">
      <ReactPaginate
        previousLabel={'<'}
        nextLabel={'>'}
        breakLabel={'...'}
        pageCount={Math.ceil(leadTotal / this.state.size)}
        marginPagesDisplayed={1}
        pageRangeDisplayed={2}
        onPageChange={this.handlePageClick}
        forcePage={this.state.pageNo - 1} // Keeps the current page highlighted
 
        containerClassName="flex items-center gap-2"
 
        pageClassName=""
        pageLinkClassName="w-9 h-9 flex items-center justify-center border text-gray-700 border-gray-300 rounded-md hover:bg-blue-700 hover:text-white transition"
 
        activeClassName=""
        activeLinkClassName="w-9 h-9 flex items-center justify-center bg-[#0A22A8] text-white rounded-md"
 
        previousClassName=""
        previousLinkClassName="w-9 h-9 flex items-center justify-center border border-white rounded-md text-gray-700 hover:bg-[#E6E6E6] hover:text-white transition"
 
        nextClassName=""
        nextLinkClassName="w-9 h-9 flex items-center justify-center border border-white rounded-md text-gray-700 hover:bg-[#E6E6E6] hover:text-white transition"
 
        breakClassName=""
        breakLinkClassName="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-md text-gray-700"
      />
    </div>
  )}
</div>
 
        </div>
 
        <DialogExample />
 
        <AddCategoryModal
          handleAddCategoryModalClose={this.handleAddCategoryModalClose}
          addCategoryModal={this.state.addCategoryModal}
          fieldsQuote={this.state.fieldsQuote}
          errorsQuote={this.state.errorsQuote}
          inputAddUserChange={this.inputAddUserChange}
          createCategorySubmit={this.createCategorySubmit}
        />
 
        <UpdateCategoryModal
          updateCategoryModal={this.state.updateCategoryModal}
          fieldsUserUpdate={this.state.fieldsUserUpdate}
          errorsUpdateQuote={this.state.errorsUpdateQuote}
          inputChangeUpdateUser={this.inputChangeUpdateUser}
          updateCategory={this.updateCategory}
          handleUpdateCategoryModalClose={this.handleUpdateCategoryModalClose}
        />
      </div>
    );
  }
}
 
function mapStateToProps(state) {
  return { users: state.users };
}
 
export default connect(mapStateToProps)(Category);
 