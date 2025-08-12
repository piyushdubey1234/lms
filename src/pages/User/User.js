import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import ReactPaginate from 'react-paginate';
import { BiSearch, BiArrowBack } from 'react-icons/bi';
import { RiLockPasswordLine } from 'react-icons/ri';
import AddUserModal from "./components/AddUserModal";
import UpdateUserModal from "./components/UpdateUserModal";
import UpdateUserPasswordModal from './components/UpdateUserPasswordModal/UpdateUserPasswordModal';
import { isMobile } from "react-device-detect";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { FaEye } from 'react-icons/fa';
import { MdAdd, MdEdit } from 'react-icons/md';
 
class User extends Component {
  constructor(props) {
    super(props);
    this.state = {
      addUserModal: false,
      UpdateUserModal: false,
      creditpasswordOpenModal: false,
      fieldsUser: {},
      fieldsUserUpdate: {},
      fieldsUserPasswordUpdate: {},
      errorsUser: {},
      errorsUserUpdate: {},
      errorsUpdatePassword: {},
      keyWord: '',
      offset: 0,
      size: 10,
      pageNo: 1
    };
  }
 
  componentDidMount() {
    this.fetchUsers();
  }
 
  fetchUsers = () => {
    const { keyWord, pageNo, size } = this.state;
    const data = { keyWord, pageNo, size };
    this.props.dispatch(userActions.getUserList(data));
  }
 
  handleSearch = (e) => {
    this.setState({ keyWord: e.target.value, pageNo: 1 }, this.fetchUsers);
  }
 
  handlePageClick = (data) => {
    this.setState({ pageNo: data.selected + 1 }, this.fetchUsers);
  }
 
  handleAddUserModalOpen = () => this.setState({ addUserModal: true });
  handleAddUserModalClose = () => this.setState({ addUserModal: false, fieldsUser: {}, errorsUser: {} });
  handleOpenUpdateUserModal = (user) => this.setState({ UpdateUserModal: true, fieldsUserUpdate: user });
  handleUpdateUserModalClose = () => this.setState({ UpdateUserModal: false });
  handlePasswordModal = (user) => this.setState({ creditpasswordOpenModal: true, fieldsUserPasswordUpdate: user });
  handleCreditpasswordHideModal = () => this.setState({ creditpasswordOpenModal: false });
 
  inputAddUserChange = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      fieldsUser: { ...prev.fieldsUser, [name]: value },
      errorsUser: { ...prev.errorsUser, [name]: '' }
    }));
  }
 
  inputChangeUpdateUser = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      fieldsUserUpdate: { ...prev.fieldsUserUpdate, [name]: value },
      errorsUserUpdate: { ...prev.errorsUserUpdate, [name]: '' }
    }));
  }
 
  inputChangeUpdatePasswordUser = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      fieldsUserPasswordUpdate: { ...prev.fieldsUserPasswordUpdate, [name]: value },
      errorsUpdatePassword: { ...prev.errorsUpdatePassword, [name]: '' }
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
 
  createAddUserSubmit = () => {
    const [valid, errors] = this.validateFields(this.state.fieldsUser, ['userName', 'name', 'email', 'mobNo', 'password']);
    if (!valid) return this.setState({ errorsUser: errors });
 
    const reqData = this.state.fieldsUser;
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(userActions.createNewUser(reqData, pagination));
  }
 
  updateUserSubmit = () => {
    const [valid, errors] = this.validateFields(this.state.fieldsUserUpdate, ['name', 'email', 'mobNo']);
    if (!valid) return this.setState({ errorsUserUpdate: errors });
 
    const reqData = {
      userId: this.state.fieldsUserUpdate._id,
      ...this.state.fieldsUserUpdate
    };
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(userActions.updateUser(reqData, pagination));
  }
 
  updateUserPasswordSubmit = () => {
    const [valid, errors] = this.validateFields(this.state.fieldsUserPasswordUpdate, ['newpassword', 'confirmnewpassword']);
    if (!valid) return this.setState({ errorsUpdatePassword: errors });
 
    const reqData = {
      userId: this.state.fieldsUserPasswordUpdate._id,
      ...this.state.fieldsUserPasswordUpdate
    };
    const pagination = {
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(userActions.updateUserpassword(reqData, pagination));
  }
 
  render() {
    const { users, hideBackButton, hideAddUserButton, hideActiveUser ,heading, noScroll } = this.props;
    const { getUserListItems = [], total = 0, loading } = users;
 
    return (
      <div className={`p-4 ${this.props.noScroll ? "" : "overflow-auto h-screen"}`}>
        <LoadingOverlay active={loading} spinner text="Please wait..." />
 
        <div className="bg-white p-6 rounded-md shadow-md pt-20">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-3">
              {
                !hideBackButton && (
                  <button>
                    <BiArrowBack onClick={() => this.props.history.goBack()} className="w-5 h-5" />
                  </button>
                )
              }
              {
                !hideActiveUser && (
                  <h2 className="text-xl font-semibold  text-[#2E3A59]">{heading ? heading : "Active User List"}</h2>
 
                )
              }
 
             
            </div>
 
            <div className="flex items-center space-x-4">
              <div className="relative">
                <BiSearch className="absolute left-3 top-3 text-black" />
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={this.handleSearch}
                  className="placeholder-black pl-10 pr-4 py-2 border text-black rounded-md focus:outline-none focus:ring-1 focus:border-black"
                />
              </div>
              {
                !hideAddUserButton &&(
                  <button
                onClick={this.handleAddUserModalOpen}
                className="flex items-center px-4 py-2 bg-[#0A22A8] text-white rounded-md hover:bg-blue-700 transition"
              >
                <MdAdd className="mr-1 text-lg" /> Add New User
              </button>
                )
              }
             
            </div>
          </div>
 
          <div className="overflow-auto">
            <table className="min-w-full text-sm text-left">
 
 
              <th className="px-4 py-2 border-b">Sr.</th>
              {/* <th className="px-4 py-2">Name</th> */}
              <th className="px-4 py-2 border-b">User Name</th>
              <th className="px-4 py-2 border-b">Email</th>
              <th className="px-4 py-2 border-b">Mobile No</th>
              <th className="px-4 py-2 text-center border-b">Status</th>
              <th className="px-4 py-2 text-center border-b">Actions</th>
 
 
              <tbody>
                {getUserListItems.length > 0 ? getUserListItems.map((user, index) => (
                  <tr key={user._id} className="hover:bg-gray-50 border-b border-[#D7D7D7]">
                    <td className="px-4 py-3">{this.state.offset + index + 1}</td>
                    {/* <td className="px-4 py-3 capitalize">{user.name}</td> */}
                    <td className="px-4 py-3">{user.userName}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">{user.mobNo}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        onClick={() =>
                          this.props.dispatch(
                            userActions.disableUser(
                              { id: user._id },
                              { keyWord: '', pageNo: 1, size: this.state.size }
                            )
                          )
                        }
                        className={`text-sm font-medium cursor-pointer
            ${user.isDisabled ? 'text-red-600' : 'text-green-600'}`}
                      >
                        {user.isDisabled ? 'Disable' : 'Enable'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center space-x-2">
                      <button onClick={() => this.handlePasswordModal(user)} className="p-2 hover:bg-gray-100 rounded-full">
                        <FaEye className="inline-block text-blue-600 cursor-pointer hover:text-blue-800" />
                      </button>
                      <button onClick={() => this.handleOpenUpdateUserModal(user)} className="p-2 hover:bg-gray-100 rounded-full">
                        <MdEdit className="inline-block text-green-600 cursor-pointer hover:text-green-800" />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="7" className="px-4 py-2 text-center text-gray-500">No users found.</td>
                  </tr>
                )}
              </tbody>
 
            </table>
          </div>
 
          <div className="flex justify-end pr-12 mt-10">
            {total > 10 && (
              <div className="bg-white rounded-md shadow-md px-6 py-3">
                <ReactPaginate
                  previousLabel={'<'}
                  nextLabel={'>'}
                  breakLabel={'...'}
                  pageCount={Math.ceil(total / this.state.size)}
                  marginPagesDisplayed={1}
                  pageRangeDisplayed={2}
                  onPageChange={this.handlePageClick}
                  forcePage={this.state.pageNo - 1}
 
 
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
 
        <AddUserModal
          handleAddUserModalClose={this.handleAddUserModalClose}
          addUserModal={this.state.addUserModal}
          fieldsUser={this.state.fieldsUser}
          errorsUser={this.state.errorsUser}
          inputAddUserChange={this.inputAddUserChange}
          createAddUserSubmit={this.createAddUserSubmit}
        />
 
        <UpdateUserModal
          UpdateUserModal={this.state.UpdateUserModal}
          fieldsUserUpdate={this.state.fieldsUserUpdate}
          errorsUserUpdate={this.state.errorsUserUpdate}
          inputChangeUpdateUser={this.inputChangeUpdateUser}
          updateUserSubmit={this.updateUserSubmit}
          handleUpdateUserModalClose={this.handleUpdateUserModalClose}
        />
 
        <UpdateUserPasswordModal
          creditpasswordOpenModal={this.state.creditpasswordOpenModal}
          fieldsUserPasswordUpdate={this.state.fieldsUserPasswordUpdate}
          errorsUpdatePassword={this.state.errorsUpdatePassword}
          inputChangeUpdatePasswordUser={this.inputChangeUpdatePasswordUser}
          updateUserPasswordSubmit={this.updateUserPasswordSubmit}
          handleCreditpasswordHideModal={this.handleCreditpasswordHideModal}
        />
      </div>
    );
  }
}
 
const mapStateToProps = (state) => ({ users: state.users });
export default connect(mapStateToProps)(User);
 