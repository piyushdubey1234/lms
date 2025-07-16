import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import ReactPaginate from 'react-paginate';
import DialogExample from "./components/DialogExample/DialogExample";
import AddLeadModal from "./components/AddLeadModal";
import AddFollowUpModal from "./components/AddFollowUpModal";
import ShowFollowUpModal from "./components/ShowFollowUpModal";
import UpdateLeadModal from "./components/UpdateLeadModal";
import { isMobile } from "react-device-detect";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import { BiSearch } from "react-icons/bi";
import { MdAdd } from "react-icons/md";
import { BiDetail } from "react-icons/bi";
import moment from "moment";
import { MdOutlineEdit } from "react-icons/md";
import { GrAddCircle } from "react-icons/gr";
import './style.css';
import { BiArrowBack } from "react-icons/bi";


class Lead extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isVideo: false,
      isVideoUpdate: false,
      showFollowUpModal: false,
      // selectedTag: [""],
      selectedUser: [],
      updateSelectedUser: [],
      selectedCategory: [],
      updateSelectedCategory: [],
      // selectedCategory: [{
      //   id: "",
      //   name: ""
      // }],
      selectedValue: "",
      dateAndTimeValue: "",
      userRowData: {},
      fieldsLead: {},
      errorsLead: {},
      fieldsLeadUpdate: {},
      fieldsFollowUp: {},
      errorsFollowUp: {},
      fieldsUserPasswordUpdate: {},
      errorsUpdateLead: {},
      errorsUpdatePassword: {},
      viewRowData: {},
      type: null,
      gameType: null,
      rankType: null,
      addQuoteModal: false,
      moreDetailsCreateModal: false,
      updateLeadModal: false,
      loginToThisAccountModal: false,
      addLeadModal: false,
      creditpasswordOpenModal: false,
      followUpModal: false,
      fieldsUser: {},
      errorsUpdate: {},
      AddBalanceModal: false,
      DeductBalanceModal: false,
      balance: '',
      offset: 0,
      size: 10,
      pageNo: 1,
      keyWord: '',
      status: "NEW",
      updatePwdformData: {
        "id": "",
        "password": ""
      }
    }
  }
  componentDidMount() {
    let reqData = {
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size,
      // "status": this.state.status,
      "status": this.props.match.params.status.toUpperCase(),
    }
    this.props.dispatch(userActions.getLeadList(reqData));
    // this.props.dispatch(userActions.getLeadList(reqData));

    console.log('this.props._____________', this.props.match.params.status);

  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.users.addUserSuccess) {
      return {
        ...nextProps,
        selectedUser: [],
        selectedCategory: [],
        selectedCategory: {},
        fieldsLeadUpdate: {},
        fieldsUserPasswordUpdate: {},
        errorsUpdateLead: {},
        fieldsLead: {},
        errorsLead: {},
        errorsUpdatePassword: {},
        updateLeadModal: false,
        creditpasswordOpenModal: false,
        addLeadModal: false,
        addQuoteModal: false,
        followUpModal: false,
        fieldsUser: {},
        errorsUpdateLeadAdd: {},
        errorsUpdate: {},
        AddBalanceModal: false,
        DeductBalanceModal: false,
        balance: '',
        idParam: '',
        fieldsUserdeduct: ''

      }
    } else {
      return {
        ...nextProps,

      }
    }
  }


  onSelect = (selectedList, selectedItem) => {
    this.setState({ selectedCategory: selectedList });
  }

  onRemove = (selectedList, removedItem) => {
    console.log('selectedList', selectedList);
    console.log('removedItem', removedItem);
    this.setState({ selectedCategory: selectedList });
  }

  onSelectUpdate = (selectedList, selectedItem) => {
    this.setState({ updateSelectedCategory: selectedList });
  }

  onRemoveUpdate = (selectedList, removedItem) => {
    console.log('selectedList', selectedList);
    console.log('removedItem', removedItem);
    this.setState({ updateSelectedCategory: selectedList });
  }
  // //////////////////////////////////////////////////


  onUserSelect = (selectedList, selectedItem) => {
    this.setState({ selectedUser: selectedList });
  }

  onUserRemove = (selectedList, removedItem) => {
    console.log('selectedList', selectedList);
    console.log('removedItem', removedItem);
    this.setState({ selectedUser: selectedList });
  }

  onUserSelectUpdate = (selectedList, selectedItem) => {

    console.log('selectedList@@@@@@@@@@@@@@@@...........', selectedList);

    this.setState({ updateSelectedUser: selectedList });
  }

  onUserRemoveUpdate = (selectedList, removedItem) => {
    console.log('selectedList', selectedList);
    console.log('removedItem', removedItem);
    this.setState({ updateSelectedUser: selectedList });
  }



  handlePageClick = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size,
      "status": this.props.match.params.status.toUpperCase(),
    }
    this.props.dispatch(userActions.getLeadList(datatemp));
  }
  handleSearch = (event) => {
    event.preventDefault();
    let { value } = event.target;
    this.setState({ keyWord: value, offset: 0 });
    let data = {
      "keyWord": value,
      "pageNo": this.state.pageNo,
      "size": this.state.size,
      "status": this.props.match.params.status.toUpperCase(),
    }
    this.props.dispatch(userActions.getLeadList(data));
  }

  disableLead = (data) => {
    let datatemp = {
      "id": data.id,
    }
    let paginationdata = {
      "keyWord": "",
      "pageNo": 1,
      "size": this.state.size,
      "status": this.props.match.params.status.toUpperCase(),
    }
    confirmAlert({


      title: 'Confirm to change status Lead?',
      message: `Are you sure to change status of ${data.name} lead?`,
      buttons: [
        {
          label: 'Yes',
          onClick: () => this.props.dispatch(userActions.disableLead(datatemp, paginationdata))
        },
        {
          label: 'No'
        }
      ]
    });
  }
  deleteLead = (data) => {
    let datatemp = {
      "id": data.id,
    }
    let paginationData = {
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size
    }

    confirmAlert({

      title: 'Confirm to Delete?',
      message: `Are you sure to delete ${data.name} lead?`,
      buttons: [
        {
          label: 'Yes',
          onClick: () => this.props.dispatch(userActions.deleteLead(datatemp, paginationData))
        },
        {
          label: 'No'
        }
      ]
    });
  }

  handleOpenCreateModalMoreDetails = (data) => {
    this.props.history.push("/app/moreDetails/" + data.id)
  }

  handleMoreDetailsHideModal = () => {
    this.setState({ moreDetailsCreateModal: false });
  }

  handleShowFollowUpModal = (data) => {
    let reqData = {
      "leadId": data.id,
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size

    }

    this.props.dispatch(userActions.getFollowUpListByLeadId(reqData))
    this.setState({ showFollowUpModal: true });
  }

  handleHideFollowUpModal = () => {
    this.setState({ showFollowUpModal: false });
  }

  handleUpdateLeadModal = (data) => {
    this.props.dispatch(userActions.getAllCategory());
    this.props.dispatch(userActions.getAllUser());
    console.log("datadatadatadatadatadatadatadata123456", data);
    this.setState({ updateLeadModal: true, fieldsLeadUpdate: data, updateSelectedCategory: data.categoryList, updateSelectedUser: data.assigneeList });
  }


  handleUpdateLeadModalClose = () => {
    this.setState({ updateLeadModal: false, updateSelectedCategory: [], updateSelectedUser: [] });
  }

  handleloginToThisAccountHideModal = () => {
    this.setState({ loginToThisAccountModal: false });
  }
  handleOpenloginToThisAccountModal = (data) => {
    // console.log("data loginToThisAccountloginToThisAccountloginToThisAccount....", data);
    let req = {
      "id": data.id
    }
    this.props.dispatch(userActions.loginToThisAccount(req));
    this.setState({ loginToThisAccountModal: true });
  }
  handleAddUserHideModal = () => {
    this.setState({ addQuoteModal: false });
    // this.setState({ appsettingUpdateModal: false });
  }

  handleOpenCreateModal = () => {
    // console.log("clicked");
    this.setState({ addQuoteModal: true });
  }
  inputAddUserChange = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let fieldsLead = this.state.fieldsLead;
    let errorsLead = this.state.errorsLead;
    fieldsLead[name] = value;
    console.log(name, value);
    errorsLead[name] = "";
    this.setState({ fieldsLead, errorsLead });
  }

  inputStatusChange = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let fieldsLead = this.state.fieldsLead;
    let errorsLead = this.state.errorsLead;
    fieldsLead[name] = value;
    errorsLead[name] = "";
    this.setState({ fieldsLead, errorsLead });

    let reqData = {
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size,
      "status": value,
    }
    this.props.dispatch(userActions.getLeadList(reqData));
  }

  inputChangeUpdateUser = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let fieldsLeadUpdate = this.state.fieldsLeadUpdate;
    let errorsUpdateLead = this.state.errorsUpdateLead;
    fieldsLeadUpdate[name] = value;
    errorsUpdateLead[name] = "";
    console.log(name, value);
    this.setState({ fieldsLeadUpdate, errorsUpdateLead });
  }

  inputChangeFollowUp = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let fieldsFollowUp = this.state.fieldsFollowUp;
    let errorsUpdateLead = this.state.errorsUpdateLead;
    fieldsFollowUp[name] = value;
    errorsUpdateLead[name] = "";
    console.log(name, value);
    this.setState({ fieldsFollowUp, errorsUpdateLead });
  }

  setDateAndTimeValue = (event) => {

    //   console.log('eventevent', event);
    //   let dateAndTimeValue = this.state.dateAndTimeValue;
    //   dateAndTimeValue = { moment(new Date(value)).format("YYYY-MM-DD HH:mm")
    // }
    this.setState({ dateAndTimeValue: event });
  }

  inputChangeUpdatePasswordUser = (e) => {
    e.preventDefault();
    console.log("1111111111111", e.target.value);
    let { name, value } = e.target;
    let fieldsUserPasswordUpdate = this.state.fieldsUserPasswordUpdate;
    let errorsUpdatePassword = this.state.errorsUpdatePassword;
    fieldsUserPasswordUpdate[name] = value;
    errorsUpdatePassword[name] = "";
    console.log(name, value);
    this.setState({ fieldsUserPasswordUpdate, errorsUpdatePassword });
  }


  createLeadSubmit = () => {
    // let { users } = this.props;
    // let { filesDetails } = users;
    if (this.handleValidationAddUser()) {
      let selectedCategoryData = this.state.selectedCategory && this.state.selectedCategory.length > 0 ?
        this.state.selectedCategory.map((element) => (element.id)) : null

      let selectedUserData = this.state.selectedUser && this.state.selectedUser.length > 0 ?
        this.state.selectedUser.map((element) => (element.id)) : null
      let reqData = {
        "name": this.state.fieldsLead.name,
        "email": this.state.fieldsLead && this.state.fieldsLead.email ? this.state.fieldsLead.email : null,
        "mobNo": this.state.fieldsLead && this.state.fieldsLead.mobNo ? this.state.fieldsLead.mobNo : null,
        "calenderDate": this.state.fieldsLead.calenderDate,
        "categoryList": selectedCategoryData,
        "assigneeList": selectedUserData,
        "requirement": this.state.fieldsLead.requirement,
        "location": this.state.fieldsLead.location,
        "source": this.state.fieldsLead.source,
        "companyName": this.state.fieldsLead.companyName,
      }

      console.log("createLead>>>>>>>>>>>>>>>>>>>>>>>>>>>>", reqData);
      this.props.dispatch(userActions.createLead(reqData));
    }

  }
  handleFile = (event) => {
    console.log("handleFileevent", event);

    this.setState({ selectedFile: event.target.files[0] });

    if (event.target.files[0]) {
      this.setState({ selectedFile: null });
      this.props.dispatch(userActions.uploadImage(event.target.files[event.target.files.length - 1]));

    }
    else {
      console.log("No File To Upload!")
    }

  }

  handleValidationAddUser = () => {
    let fieldsLead = this.state.fieldsLead;
    let errorsLead = {};
    let formIsValid = true;

    //name
    if (!fieldsLead["name"] || fieldsLead["name"] === "") {
      formIsValid = false;
      errorsLead["name"] = "Name cannot be empty";
    }
    //Date
    if (!fieldsLead["calenderDate"] || fieldsLead["calenderDate"] === "") {
      formIsValid = false;
      errorsLead["calenderDate"] = "Date cannot be empty";
    }

    //requirement
    if (!fieldsLead["requirement"] || fieldsLead["requirement"] === "") {
      formIsValid = false;
      errorsLead["requirement"] = "Requirement cannot be empty";
    }
    //source
    if (!fieldsLead["source"] || fieldsLead["source"] === "") {
      formIsValid = false;
      errorsLead["source"] = "Source cannot be empty";
    }

    console.log('errorsUpdateLeaderrorsUpdateLeaderrorsUpdateLead', errorsLead);
    this.setState({ errorsLead: errorsLead });
    return formIsValid;
  }

  updateLead = () => {
    // let { users } = this.props;
    // let { filesDetails } = users;

    if (this.handleValidationUpdateUser()) {

      let selectedCategoryData = this.state.updateSelectedCategory && this.state.updateSelectedCategory.length > 0 ?
        this.state.updateSelectedCategory.map((element) => (element.id)) : null

      let selectedUserData = this.state.updateSelectedUser && this.state.updateSelectedUser.length > 0 ?
        this.state.updateSelectedUser.map((element) => (element._id)) : null
      // console.log("hererrrrrrrrrrrrrrrrrrr", this.state.fieldsLeadUpdate.id);
      let reqData = {
        "id": this.state.fieldsLeadUpdate.id,
        "name": this.state.fieldsLeadUpdate.name,
         "email": this.state.fieldsLeadUpdate.email,
          "mobNo": this.state.fieldsLeadUpdate.mobNo,
        "categoryList": selectedCategoryData,
        "assigneeList": selectedUserData,
        "calenderDate": this.state.fieldsLeadUpdate.calenderDate,
        // "calenderDate": this.state.fieldsLeadUpdate.calenderDate,
        "requirement": this.state.fieldsLeadUpdate.requirement,
        "source": this.state.fieldsLeadUpdate.source,
        "location": this.state.fieldsLeadUpdate.location,
        "companyName": this.state.fieldsLeadUpdate.companyName,
        "status": this.state.fieldsLeadUpdate.status,
      }
      let paginationData = {
        "keyWord": this.state.keyWord,
        "pageNo": this.state.pageNo,
        "size": this.state.size,
        "status": this.props.match.params.status.toUpperCase(),
      }

      console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);

      this.props.dispatch(userActions.updateLead(reqData, paginationData));
    }

  }

  createFollowUp = () => {
    if (this.handleValidationComment()) {
      let reqData = {
        "leadId": this.state.fieldsFollowUp.id,
        "comment": this.state.fieldsFollowUp.comment,
        "isFollowup": true,
        // "reminderDate": moment(new Date(this.state.dateAndTimeValue)).format("YYYY-MM-DD HH:mm")
        "reminderDate": this.state.dateAndTimeValue ? moment(new Date(this.state.dateAndTimeValue)).format("YYYY-MM-DD HH:mm") : null
      }
      let paginationData = {
        "keyWord": this.state.keyWord,
        "pageNo": this.state.pageNo,
        "size": this.state.size,
        "status": this.props.match.params.status.toUpperCase(),
      }

      console.log('reqData??????/', reqData);

      console.log("createFollowUp>>>>>>>>>>>>>>>>>>>>>>>", reqData);
      this.props.dispatch(userActions.createFollowUp(reqData, paginationData));
    }
  }


  handleValidationUpdateUser = () => {
    let fieldsLeadUpdate = this.state.fieldsLeadUpdate;
    let errorsUpdateLead = {};
    let formIsValid = true;

    //name
    if (!fieldsLeadUpdate["name"] || fieldsLeadUpdate["name"] === "") {
      formIsValid = false;
      errorsUpdateLead["name"] = "Name cannot be empty";
    }

    //calenderDate
    if (!fieldsLeadUpdate["calenderDate"] || fieldsLeadUpdate["calenderDate"] === "") {
      formIsValid = false;
      errorsUpdateLead["calenderDate"] = "Date cannot be empty";
    }
    //requirement
    if (!fieldsLeadUpdate["requirement"] || fieldsLeadUpdate["requirement"] === "") {
      formIsValid = false;
      errorsUpdateLead["requirement"] = "Requirement cannot be empty";
    }
    //source
    if (!fieldsLeadUpdate["source"] || fieldsLeadUpdate["source"] === "") {
      formIsValid = false;
      errorsUpdateLead["source"] = "Source cannot be empty";
    }
    console.log("errorsUpdateLeaderrorsUpdateLeaderrorsUpdateLead", errorsUpdateLead);
    this.setState({ errorsUpdateLead: errorsUpdateLead });
    return formIsValid;
  }

  handleValidationComment = () => {
    let fieldsFollowUp = this.state.fieldsFollowUp;
    let errorsFollowUp = {};
    let formIsValid = true;

    //comment
    if (!fieldsFollowUp["comment"] || fieldsFollowUp["comment"] === "") {
      formIsValid = false;
      errorsFollowUp["comment"] = "Comment cannot be empty";
    }

    console.log("errorsFollowUperrorsFollowUperrorsFollowUp", errorsFollowUp);
    this.setState({ errorsFollowUp: errorsFollowUp });
    return formIsValid;
  }

  handleAddLeadModal = () => {
    this.props.dispatch(userActions.getAllCategory());
    this.props.dispatch(userActions.getAllUser());

    this.setState({ addLeadModal: true, })
  }

  handleFollowUpOpenModal = (data) => {
    this.setState({ followUpModal: true, fieldsFollowUp: data })
  }
  handlePasswordModal = (data) => {
    this.setState({ creditpasswordOpenModal: true, fieldsUserPasswordUpdate: data })
  }
  handleCreditpasswordHideModal = () => {
    this.setState({ creditpasswordOpenModal: false })
  }
  handleFollowUpHideModal = () => {
    this.setState({ followUpModal: false })
  }
  handleAddLeadModalClose = () => {
    this.setState({ addLeadModal: false, selectedCategory: [], selectedUser: [] })
  }

  handleUpdateLeadModalCloseAdd = () => {
    this.setState({ AddBalanceModal: false });
  }
  handleUpdateHideModal = () => {
    this.setState({ DeductBalanceModal: false });
  }
  handleOpenCreateModalPassword = (data) => {
    this.setState({ DeductBalanceModal: true, fieldsUserdeduct: data.id });
  }



  handleSelectedTag = (selectedTag) => {
    console.log("selectedselectedselected  ", selectedTag);
    this.setState({ selectedTag: selectedTag });
  };

  handleGoBack = () => {
    this.props.history.goBack();
  };


  render() {

    let { users } = this.props;
    let { filesDetails, leadItems, leadTotal, loading, getAllCategory, getAllUser, followUpItems, followUpTotal } = users;
    let { fieldsLead } = this.state;

    console.log("Render____________", this.state.fieldsLead);

    return (

      <>
        <div>
          <LoadingOverlay
            active={loading}
            className="temp001"
            spinner
            text='Please wait...' />
        </div>

        <div className="flex flex-col flex-1 overflow-hidden overflow-y-auto">
          <main className="relative flex-1 ">
            <div className="p-3 2xl:p-10 sm:p-5">
              <div className="mx-auto max-w-screen-3xl ">
                {/* Transaction Section */}
                <section className="p-6 space-y-6 bg-white border rounded-md">

                  <div className="flex flex-wrap items-center justify-between w-full ">
                    <div className="flex space-x-6">
                      <div onClick={this.handleGoBack} className='p-1 text-gray-600 border border-gray-400 rounded-full cursor-pointer hover:bg-blue-400 hover:border-blue-400 hover:text-white'><BiArrowBack className='w-6 h-6' /></div>
                      <h3 className="font-medium text-xl text-[#3D405B] whitespace-nowrap capitalize">{this.props.match.params.status} Lead List</h3>
                    </div>
                    <div className='flex space-x-6 '>
                      <form action="#" method="GET"  >
                        <label htmlFor="mobile-search" className="sr-only">Search</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <BiSearch style={{ fontSize: '1.5rem' }} className="text-gray-500" />
                          </div>
                          <input type="text" name="email" id="mobile-search" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg  focus:ring-cyan-600 block w-full pl-10 p-2.5" placeholder="Search" onChange={this.handleSearch} required />
                        </div>
                      </form>

                      {
                        this.props.match.params.status && this.props.match.params.status === "new" ?
                          <>
                            <button className="flex items-center px-6 py-2 text-sm font-medium text-white capitalize bg-blue-500 rounded-md" onClick={() => this.handleAddLeadModal()}><MdAdd style={{ fontSize: "1.5rem" }} className="mr-1.5" /> Add Lead </button>
                          </> : null
                      }




                    </div>
                  </div>
                  {/* <div className='w-full flex justify-start'>
                    <div className="w-48">
                      <label className="block text-xs font-medium text-gray-500 md:text-left" for="username">Select Status :</label>
                      <select id="status" name="status" className="w-full p-2 mt-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 ring-gray-500"
                        value={fieldsLead && fieldsLead.status ? fieldsLead.status : null} onChange={this.inputStatusChange}>
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="QUALIFIED">QUALIFIED</option>
                        <option value="CONVERTED">CONVERTED</option>
                        <option value="LOST">LOST</option>
                      </select>
                    </div>
                  </div> */}
                  <div className="pb-2 mt-4 overflow-hidden rounded-lg shadow-md">
                    <div className="max-w-full overflow-x-auto">
                      <div className="inline-block min-w-full ">
                        <div className="overflow-x-auto">
                          <table className="min-w-full border-0 divide-y ">
                            <thead className="bg-gray-200 rounded-t">
                              <tr className="text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">
                                <th className="px-6 py-3">#</th>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Ticket No</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Mobile No.</th>
                                <th className="px-6 py-3">location</th>
                                <th className="px-6 py-3">Requirement</th>
                                {/* <th className="px-6 py-3">Source</th> */}
                                {/* <th className="px-6 py-3">Calender Date</th> */}
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Date ( Time )</th>
                                {/* <th className="px-6 py-3">Enable/Disable</th> */}
                                <th className="px-6 py-3">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {leadItems && leadItems.length > 0 ?
                                leadItems.map((element, index) => (<React.Fragment key={element.id}>
                                  <tr key={element.id} className="bg-white border-b border-black border-opacity-10 text-sm text-gray-600 whitespace-nowrap">
                                    <td className="px-6 py-3">{this.state.offset + index + 1}</td>
                                    <td className="px-6 py-3">{element && element.name ? element.name : "-"}</td>
                                    <td className="px-6 py-3">{element && element.slug ? element.slug : "-"}</td>
                                    <td className="px-6 py-3">{element && element.email ? element.email : "-"}</td>
                                    <td className="px-6 py-3">{element && element.mobNo ? element.mobNo : "-"}</td>
                                    <td className="px-6 py-3">{element && element.location ? element.location : "-"}</td>
                                    <td className="px-6 py-3">{element && element.requirement && element.requirement ? element.requirement : "-"}</td>
                                    {/* <td className="px-6 py-3">{element && element.source ? element.source : "-"}</td> */}
                                    {/* <td className="px-6 py-3">{element && element.calenderDate ? element.calenderDate : "-"}</td> */}
                                    <td className="px-6 py-3 font-bold text-lime-600">{element && element.status}</td>
                                    {/* <td className="px-6 py-3">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("DD-MM-YYYY HH:mm a")}</td> */}

                                    <td className="px-6 py-3">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("DD-MM-YYYY (HH:mm A)")}
                                    </td>


                                    {/* <td className="px-2 py-3">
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
                                    <td className="flex justify-center px-2 py-3 space-x-2 text-center text-gray-600 whitespace-nowrap">
                                      <div className='flex space-x-2'>
                                        <span className="relative">
                                          <div class="targetablepx-4 tooltip p-2 rounded-full font-medium hover:bg-blue-100 cursor-pointer" onClick={() => this.handleFollowUpOpenModal(element)}>
                                            <span className='top-0 left-0 p-6 mx-auto -mt-8 text-sm text-white bg-gray-500 rounded tooltip-text'>Add Follow Up</span>
                                            <GrAddCircle style={{ fontSize: "1.5rem" }} />
                                          </div>
                                        </span>
                                        <span className="relative ">
                                          {element.isActive ? "ADDED" : <div class="targetablepx-4 tooltip p-2 rounded-full font-medium hover:bg-blue-100 cursor-pointer  " onClick={() => this.handleShowFollowUpModal(element)}>
                                            <span className='top-0 left-0 p-6 mx-auto -mt-8 text-sm text-white bg-gray-500 rounded tooltip-text'>Show Follow List</span>
                                            <BiDetail style={{ fontSize: "1.5rem" }} />
                                          </div>}
                                        </span>
                                        <span className="relative ">
                                          {element.isActive ? "ADDED" : <div class="targetablepx-4 tooltip p-2 rounded-full font-medium hover:bg-blue-100 cursor-pointer  " onClick={() => this.handleOpenCreateModalMoreDetails(element)}>
                                            <span className='top-0 left-0 p-6 mx-auto -mt-8 text-sm text-white bg-gray-500 rounded tooltip-text'>More Details</span>
                                            <BiDetail style={{ fontSize: "1.5rem" }} />
                                          </div>}
                                        </span>
                                        <span className="relative">
                                          <div class="targetablepx-4 tooltip p-2 rounded-full font-medium hover:bg-blue-100 cursor-pointer" onClick={() => this.handleUpdateLeadModal(element)}>
                                            <span className='top-0 left-0 p-6 mx-auto -mt-8 text-sm text-white bg-gray-500 rounded tooltip-text'>Edit</span>
                                            <MdOutlineEdit style={{ fontSize: "1.5rem" }} />
                                          </div>
                                        </span>
                                        {/* <span className="relative ">
                                            {element.isActive ? "ADDED" : <div class="targetablepx-4 tooltip p-2 rounded-full font-medium hover:bg-blue-100 cursor-pointer  " onClick={() => this.deleteLead(element)}>
                                              <span className='top-0 left-0 p-6 mx-auto -mt-8 text-sm text-white bg-gray-500 rounded tooltip-text'>Delete</span>
                                              <RiLockPasswordLine style={{ fontSize: "1.5rem" }} />
                                            </div>}
                                          </span> */}
                                      </div>
                                    </td>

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
                    {/* Table Pagination Section */}
                    {
                      isMobile ?
                        <nav className="relative z-0 flex justify-end mt-5 w-76">
                          {
                            leadTotal && leadTotal > 10 ?
                              <ReactPaginate
                                previousLabel={'Prev'}
                                nextLabel={'Next'}
                                breakLabel={'...'}
                                breakClassName={'break-me'}
                                pageCount={leadTotal / this.state.size}
                                marginPagesDisplayed={1}
                                pageRangeDisplayed={1}
                                onPageChange={this.handlePageClick}
                                containerClassName={'pagination'}
                                pageClassName={'page-cls'}
                                activeClassName={'active'}
                              />
                              : null}
                        </nav> : <nav className="relative z-0 flex justify-end mt-5 w-76">
                          {
                            leadTotal && leadTotal > 10 ?
                              <ReactPaginate
                                previousLabel={'Previous'}
                                nextLabel={'Next'}
                                breakLabel={'...'}
                                breakClassName={'break-me'}
                                pageCount={leadTotal / this.state.size}
                                marginPagesDisplayed={3}
                                pageRangeDisplayed={3}
                                onPageChange={this.handlePageClick}
                                containerClassName={'pagination'}
                                pageClassName={'page-cls'}
                                activeClassName={'active'}
                              />
                              : null}
                        </nav>
                    }
                  </div>
                </section>
              </div>
            </div>
          </main>
        </div>

        <DialogExample />
        <AddLeadModal
          handleAddLeadModalClose={this.handleAddLeadModalClose}
          getAllCategory={getAllCategory}
          getAllUser={getAllUser}
          options={getAllCategory}
          selectedValue={this.state.selectedValue}
          onSelect={this.onSelect}
          onRemove={this.onRemove}
          onUserSelect={this.onUserSelect}
          onUserRemove={this.onUserRemove}
          handleSelectedTag={this.handleSelectedTag}
          selectedTag={this.state.selectedTag}
          addLeadModal={this.state.addLeadModal}
          fieldsLead={this.state.fieldsLead}
          errorsLead={this.state.errorsLead}
          inputAddUserChange={this.inputAddUserChange}
          createLeadSubmit={this.createLeadSubmit}
        />

        <UpdateLeadModal
          getAllCategory={getAllCategory}
          getAllUser={getAllUser}
          updateSelectedUser={this.state.updateSelectedUser}
          updateSelectedCategory={this.state.updateSelectedCategory}
          onSelectUpdate={this.onSelectUpdate}
          onRemoveUpdate={this.onRemoveUpdate}
          onUserSelectUpdate={this.onUserSelectUpdate}
          onUserRemoveUpdate={this.onUserRemoveUpdate}
          updateLeadModal={this.state.updateLeadModal}
          fieldsLeadUpdate={this.state.fieldsLeadUpdate}
          errorsUpdateLead={this.state.errorsUpdateLead}
          inputChangeUpdateUser={this.inputChangeUpdateUser}
          updateLead={this.updateLead}
          handleUpdateLeadModalClose={this.handleUpdateLeadModalClose}
        />
        <AddFollowUpModal
          fieldsFollowUp={this.state.fieldsFollowUp}
          errorsFollowUp={this.state.errorsFollowUp}
          inputChangeFollowUp={this.inputChangeFollowUp}
          createFollowUp={this.createFollowUp}
          handleFollowUpHideModal={this.handleFollowUpHideModal}
          followUpModal={this.state.followUpModal}
          dateAndTimeValue={this.state.dateAndTimeValue}
          setDateAndTimeValue={this.setDateAndTimeValue}

        />
        <ShowFollowUpModal
          handleHideFollowUpModal={this.handleHideFollowUpModal}
          showFollowUpModal={this.state.showFollowUpModal}
          followUpItems={followUpItems}
          followUpTotal={followUpTotal}
          offset={this.state.offset}
        />
      </>

    );
  }
}
function mapStateToProps(state) {
  const { users } = state;
  return {
    users
  };
}
export default connect(mapStateToProps)(Lead);
