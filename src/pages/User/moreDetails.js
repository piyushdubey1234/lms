import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import './style.css';
import ReactPaginate from 'react-paginate';
import { isMobile } from "react-device-detect";
import moment from 'moment';
import AddLeaveExtend from './components/AddBalanceModal/leaveExtend';
// import DeductBalanceModal from './components/AddBalanceModal/DeductBalanceModal';
import { BiArrowBack } from "react-icons/bi";

class moreDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      size: 10,
      pageNo: 1,
      keyWord: '',
      offset: 0,
      AddBalanceModal: false,
      FieldLeaveEctend: false,
      emsfield: true,
      massagefield: false,
      attendencefield: false,
      orderfield: false,
      classfield: false,
      loginHistoryfield: false,
      parkingfield: false,
      txfield: false,
      DeductBalanceModal: false,
      // DeductBalanceModal: false,
      fieldsUserUpdate: {},
      fieldsUser: {},
      errorsUpdateQuote: {},
      errorsUpdate: {},
      fieldExpiree: '',
      balance: {},
      activeTab: 1

    }
  }




  componentDidMount() {
    let data = {
      "userId": this.props.match.params.id
    }

    let dataId = {
      "id": this.props.match.params.id
    }

    let reqData = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size
    }

    this.props.dispatch(userActions.getOrderListByUser(reqData))
    this.props.dispatch(userActions.getUserParkingList(reqData))
    this.props.dispatch(userActions.getTxListByUser(reqData))
    this.props.dispatch(userActions.getEmsSlotBookingByUser(reqData))
    this.props.dispatch(userActions.getMassageSlotBookingByUserId(reqData))
    this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(reqData))
    this.props.dispatch(userActions.getUserProfile(data))
    this.props.dispatch(userActions.getLoginHistoryListByUserId(data))
    this.props.dispatch(userActions.getUserPakageHistory(dataId))
    this.props.dispatch(userActions.getPTPackageByUserId(dataId))
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.users.addUserSuccess) {
      // console.log('999999999999');
      return {
        ...nextProps,
        fieldsUserUpdate: {},
        fieldsUser: {},
        errorsUpdateQuote: {},
        errorsUpdate: {},
        AddBalanceModal: false,
        addQuoteModal: false,
        DeductBalanceModal: false,
        FieldLeaveEctend: false,
        balance: {}

      }
    } else {
      return {
        ...nextProps,

      }
    }
  }

  leaveExtendHandle = (data) => {
    this.setState({ FieldLeaveEctend: true, fieldExpiree: data.id })
  }

  handleAppSeetingHideModalAdd = (data) => {
    this.setState({ FieldLeaveEctend: false })
  }

  handlePageClickEms = (data) => {
    // console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    this.props.dispatch(userActions.getEmsSlotBookingByUser(datatemp))
  }

  handlePageClickPakageHistory = (data) => {
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "id": this.props.match.params.id,
    }
    this.props.dispatch(userActions.getUserPakageHistory(datatemp))
  }

  handlePageClickTx = (data) => {
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    this.props.dispatch(userActions.getTxListByUser(datatemp))
  }

  handlePageClickMassage = (data) => {

    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }

    this.props.dispatch(userActions.getMassageSlotBookingByUserId(datatemp))

  }
  handlePageClickClass = (data) => {

    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }

    this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(datatemp))

  }

  handleOpenCreateModalUpdatePassword = (data) => {
    this.setState({ AddBalanceModal: true, fieldsUserUpdate: { id: this.props.match.params.id } });
  }
  handleOpenCreateModalPassword = (data) => {
    this.setState({ DeductBalanceModal: true, fieldsUser: { id: this.props.match.params.id } });
  }


  handleUpdatePasswordHideModal = () => {
    this.setState({ AddBalanceModal: false });
  }
  handleUpdateHideModal = () => {
    this.setState({ DeductBalanceModal: false });
  }

  addBalanceSubmit = () => {


    if (this.handleValidationUpdateUser()) {
      let reqData = {
        "id": this.state.fieldsUserUpdate.id,
        "balance": parseInt(this.state.balance),
      }
      let paginationData = {
        "userId": this.props.match.params.id,
      }
      // // console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);
      this.props.dispatch(userActions.AddUserBalance(reqData, paginationData));
    }
  }
  deductBalanceSubmit = () => {


    if (this.handleValidationUpdateUserDeduct()) {
      let reqData = {
        "id": this.state.fieldsUser.id,
        "amount": parseInt(this.state.balance),
      }
      let paginationData = {
        "userId": this.props.match.params.id,
      }
      // // console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);
      this.props.dispatch(userActions.deductUserBalance(reqData, paginationData));
      // }

    }
  }
  deductBalanceSubmit = () => {
    // if (this.handleValidationUpdateUserDeduct()) {
    let reqData = {
      "id": this.state.fieldExpiree,
      "reason": this.state.balance.reason,
      "leave": parseInt(this.state.balance.leave),
    }
    console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);
    this.props.dispatch(userActions.memberShipExpireExtend(reqData));
    // }

    // }
  }
  setBalance = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let balance = this.state.balance;
    balance[name] = value
    this.setState({ balance, });
  }

  handleValidationUpdateUser = () => {
    let balance = this.state.balance;
    let errorsUpdateQuote = {};
    let formIsValid = true;

    //name
    if (!balance || balance === "") {
      formIsValid = false;
      errorsUpdateQuote["balance"] = "Cannot be empty";
    }


    // console.log("errorsUpdateQuoteerrorsUpdateQuoteerrorsUpdateQuote", errorsUpdateQuote);
    this.setState({ errorsUpdateQuote: errorsUpdateQuote });
    return formIsValid;
  }

  // setBalance = (e) => {
  //   e.preventDefault();
  //   console.log('eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeEEEEEEEEEEEEE', e.target.value);
  //   let value = e.target.value;
  //   // // console.log('value__________', value);
  //   this.setState({ balance: value })
  // }


  handleTabChange = (tab) => {
    this.setState({ activeTab: tab });
  };

  handleGoBack = () => {
    this.props.history.goBack();
  };

  render() {

    let { users } = this.props;
    let { loading, total, emsSlotBookData, massageSlotBookData, classesSlotBookData, userParkingItems, userParkingTotal, userOrderItems, userOrderTotal, userTxItems, userTxTotal, loginHistory, loginHistoryTotal } = users;
    let { getUserProfile, packageHistoryData, packageHistorytotal, packageDataUser } = users;
    const { activeTab } = this.state;
    console.log('packageHistoryDatapackageHistoryDatapackageHistoryDatapackageHistoryData', packageDataUser);

    return (

      <>
        <div>
          <LoadingOverlay
            active={loading}
            className="temp001"
            spinner
            text='Please wait...' />
        </div>

        <div className="flex flex-col flex-1 overflow-hidden overflow-x-auto overflow-y-auto">
          <main className="relative flex-1 p-4">

            <div className='flex w-full px-4 py-4 bg-gray-100 lg:space-x-10 sm:space-x-2' >

              <div onClick={this.handleGoBack} className='h-[2.1rem] p-1 text-gray-600 border border-gray-400 rounded-full hover:bg-blue-400 hover:border-blue-400 hover:text-white cursor-pointer'><BiArrowBack className='w-6 h-6' /></div>

              <div className='flex justify-start'>
                <img src={getUserProfile && getUserProfile.imageLinkUrl ? getUserProfile.imageLinkUrl : "/dist/img/profile.png"} alt="" className='rounded-full w-36 h-36' />
              </div>

              <div className='items-center py-4'>
                <h2 className='text-2xl font-semibold uppercase'>{getUserProfile && getUserProfile.fullName ? getUserProfile.fullName : "xxx"}</h2>
                <div className='flex pt-3'>
                  <div className='space-y-2 pr-14'>
                    <p>{getUserProfile && getUserProfile.mobile ? getUserProfile.mobile : "xxxxxxxx23"}</p>
                    <p>{getUserProfile && getUserProfile.email ? getUserProfile.email : "xx@gmail.com"}</p>
                    <p>Package Name</p>
                    <p>Package Start</p>
                  </div>
                  <div className='space-y-2'>
                    <p>{getUserProfile && getUserProfile.gender ? getUserProfile.gender : "xx"}</p>
                    <p>{getUserProfile && getUserProfile.city ? getUserProfile.city : "xx"}</p>
                    <p><b>Balance : </b>{getUserProfile && getUserProfile.balance ? getUserProfile.balance : 0}</p>
                    <p>Package End</p>
                  </div>
                </div>
              </div>
            </div>

            <div className='bg-white'>
              <div className='flex justify-between pt-2 bg-white'>
                <div className='w-full space-x-5 overflow-hidden overflow-x-auto whitespace-nowrap'>
                  <div className="inline-flex w-full px-1 pt-2 text-sm border-b ">
                    <button className={`px-4 py-2 mr-2 ${activeTab === 1 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(1)}>EMS Slot Booking</button>
                    <button className={`px-4 py-2 ${activeTab === 2 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(2)}>Massage Slot Booking</button>
                    <button className={`px-4 py-2 ${activeTab === 3 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(3)}>Class Slot Booking</button>
                    <button className={`px-4 py-2 ${activeTab === 4 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(4)}>User Parking List</button>
                    <button className={`px-4 py-2 ${activeTab === 5 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(5)}>User Tx List</button>
                    <button className={`px-4 py-2 ${activeTab === 6 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(6)}>User Order List</button>
                    <button className={`px-4 py-2 ${activeTab === 7 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(7)}>Login History</button>
                    <button className={`px-4 py-2 ${activeTab === 8 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(8)}>Attendance History</button>
                    <button className={`px-4 py-2 ${activeTab === 9 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(9)}>MemberShip History</button>
                    <button className={`px-4 py-2 ${activeTab === 10 ? 'bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t-2 border-r-2 border-l-2 border-blue-500 -mb-px' : 'px-4 text-gray-800 font-semibold py-2 rounded-t'}`} onClick={() => this.handleTabChange(10)}>PT Package History</button>
                  </div>
                </div>
              </div>

              {activeTab === 1 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">EMS Slot Booking</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Slot No</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Price</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Starting Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Ending Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Booking Date</th>
                                  </tr>
                                </thead>

                                <tbody>

                                  {
                                    emsSlotBookData && emsSlotBookData.list && emsSlotBookData.list.length > 0 ?
                                      emsSlotBookData.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.slotNo ? element.slotId.slotNo : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.price ? element.slotId.price : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.startingTime ? element.slotId.startingTime : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.endingTime ? element.slotId.endingTime : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.calenderId && element.calenderId.DMY ? element.calenderId.DMY : "NA"}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={1}
                                    pageRangeDisplayed={1}
                                    onPageChange={this.handlePageClickEms}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav> : <nav className="relative z-0 flex justify-end mt-5 w-76">
                              {
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={3}
                                    pageRangeDisplayed={3}
                                    onPageChange={this.handlePageClickEms}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav>
                        }
                      </div>
                    </div>
                  </section>
                </>
              }

              {activeTab === 2 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">Massage Slot Booking</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Slot No</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Price</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Starting Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Ending Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Booking Date</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    massageSlotBookData && massageSlotBookData.list && massageSlotBookData.list.length > 0 ?
                                      massageSlotBookData.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.slotNo ? element.slotId.slotNo : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.price ? element.slotId.price : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.startingTime ? element.slotId.startingTime : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.endingTime ? element.slotId.endingTime : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.calenderId && element.calenderId.DMY ? element.calenderId.DMY : "NA"}</td>


                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={1}
                                    pageRangeDisplayed={1}
                                    onPageChange={this.handlePageClickMassage}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav> : <nav className="relative z-0 flex justify-end mt-5 w-76">
                              {
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={3}
                                    pageRangeDisplayed={3}
                                    onPageChange={this.handlePageClickMassage}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav>
                        }
                      </div>
                    </div>
                  </section>
                </>
              }

              {activeTab === 3 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">Class Slot Booking</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Slot No</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Price</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Starting Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Ending Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Booking Date</th>
                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    classesSlotBookData && classesSlotBookData.list && classesSlotBookData.list.length > 0 ?
                                      classesSlotBookData.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.slotNo ? element.slotId.slotNo : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.slotId && element.slotId.price ? element.slotId.price : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.startingTime ? element.slotId.startingTime : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.slotId && element.slotId.endingTime ? element.slotId.endingTime : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.calenderId && element.calenderId.DMY ? element.calenderId.DMY : "NA"}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={1}
                                    pageRangeDisplayed={1}
                                    onPageChange={this.handlePageClickClass}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav> : <nav className="relative z-0 flex justify-end mt-5 w-76">
                              {
                                total && total > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={total / this.state.size}
                                    marginPagesDisplayed={3}
                                    pageRangeDisplayed={3}
                                    onPageChange={this.handlePageClickClass}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav>
                        }
                      </div>
                    </div>
                  </section>
                </>
              }

              {activeTab === 4 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">User Parking List</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Status</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Valet Name</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Valet Mobile</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Image</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    userParkingItems && userParkingItems.list && userParkingItems.list.length > 0 ?
                                      userParkingItems.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.isParked === true ? "Yes" : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.valetId && element.valetId.name ? element.valetId.name : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.valetId && element.valetId.mobile ? element.valetId.mobile : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">
                                            <div className=''>
                                              <img className="object-cover h-10 rounded-sm w-14" src={element && element.imageLinkUrl ? element.imageLinkUrl : "/dist/img/profile.png"} alt="not found" />
                                            </div>
                                          </td>


                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                userParkingTotal && userParkingTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userParkingTotal / this.state.size}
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
                                userParkingTotal && userParkingTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userParkingTotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }

              {activeTab === 5 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">User Tx List</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Tx Type</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Amount</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    userTxItems && userTxItems.list && userTxItems.list.length > 0 ?
                                      userTxItems.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.txType ? element.txType : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.amount ? element.amount : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                userTxTotal && userTxTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userTxTotal / this.state.size}
                                    marginPagesDisplayed={1}
                                    pageRangeDisplayed={1}
                                    onPageChange={this.handlePageClickTx}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav> : <nav className="relative z-0 flex justify-end mt-5 w-76">
                              {
                                userTxTotal && userTxTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userTxTotal / this.state.size}
                                    marginPagesDisplayed={3}
                                    pageRangeDisplayed={3}
                                    onPageChange={this.handlePageClickTx}
                                    containerClassName={'pagination'}
                                    pageClassName={'page-cls'}
                                    activeClassName={'active'}
                                  />
                                  : null}
                            </nav>
                        }
                      </div>
                    </div>
                  </section>
                </>
              }

              {activeTab === 6 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">User Order List</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Order Id</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Total Price</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Status</th>
                                    {/* <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Product Description</th>
              <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Image</th> */}
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    userOrderItems && userOrderItems.list && userOrderItems.list.length > 0 ?
                                      userOrderItems.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.orderId ? element.orderId : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.totalPrice ? element.totalPrice : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.status ? element.status : "NA"}</td>



                                          {/* <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.productId && element.productId.des ? element.productId.des : "NA"}</td> */}
                                          {/* <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.productId.imageLinkUrl && element.productId.imageLinkUrl ? element.productId.imageLinkUrl : "NA"}</td> */}


                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                userOrderTotal && userOrderTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userOrderTotal / this.state.size}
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
                                userOrderTotal && userOrderTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={userOrderTotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }

              {activeTab === 7 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">Login History</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">IP Address</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Description</th>

                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    loginHistory && loginHistory.list && loginHistory.list.length > 0 ?
                                      loginHistory.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.ipAddress ? element.ipAddress : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.desc ? element.desc : "NA"}</td>

                                          {/* <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.productId && element.productId.name ? element.productId.name : "NA"}</td> */}

                                          {/* <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.productId.imageLinkUrl && element.productId.imageLinkUrl ? element.productId.imageLinkUrl : "NA"}</td> */}


                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                loginHistoryTotal && loginHistoryTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={loginHistoryTotal / this.state.size}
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
                                loginHistoryTotal && loginHistoryTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={loginHistoryTotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }

              {activeTab === 8 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">Attendance History</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Attendance</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Day</th>

                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                                  </tr>
                                </thead>

                                <tbody>
                                  {
                                    loginHistory && loginHistory.list && loginHistory.list.length > 0 ?
                                      loginHistory.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.ipAddress ? element.ipAddress : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.desc ? element.desc : "NA"}</td>

                                          {/* <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.productId && element.productId.name ? element.productId.name : "NA"}</td> */}

                                          {/* <td className="px-6 py-3 text-sm text-gray-600 uppercase whitespace-nowrap">{element && element.productId.imageLinkUrl && element.productId.imageLinkUrl ? element.productId.imageLinkUrl : "NA"}</td> */}


                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                loginHistoryTotal && loginHistoryTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={loginHistoryTotal / this.state.size}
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
                                loginHistoryTotal && loginHistoryTotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={loginHistoryTotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }
              {activeTab === 9 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">MemberShip History</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Package Name</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Package Amount</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">start date</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">end Date</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">day</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">applied Leave</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">total Leave</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">extend leave</th>
                                  </tr>
                                </thead>



                                <tbody>
                                  {
                                    packageHistoryData && packageHistoryData.list && packageHistoryData.list.length > 0 ?
                                      packageHistoryData.list.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.memberShipId && element.memberShipId.packageName ? element.memberShipId.packageName : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.amount ? element.amount : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.startDate ? element.startDate : "NA"}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.endDate ? element.endDate : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.memberShipId && element.memberShipId.day ? element.memberShipId.day : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.memberShipId && element.memberShipId.appliedLeave ? element.memberShipId.appliedLeave : "NA"}</td>



                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.memberShipId && element.memberShipId.leave ? element.memberShipId.leave : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>

                                          {/* <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap border-collapse" onClick={() => this.leaveExtendHandle()}>Leave Extend</td> */}

                                          <td className="px-2 py-3 text-sm text-gray-600 whitespace-nowrap">
                                            <span className="flex justify-center pl-1">

                                              <div class="targetablepx-4 tooltip px-3 py-1 font-medium tracking-wider text-blue-100 bg-green-700 border rounded-md shadow-sm hover:shadow-lg hover:bg-green-400 cursor-pointer" onClick={() => this.leaveExtendHandle(element)}>
                                                <label>Extend</label>
                                              </div>

                                            </span>
                                          </td>

                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                packageHistorytotal && packageHistorytotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={packageHistorytotal / this.state.size}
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
                                packageHistorytotal && packageHistorytotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={packageHistorytotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }
              {activeTab === 10 &&
                <>
                  <section className="p-6 space-y-6 bg-white rounded-md">

                    <div className="flex-wrap justify-between w-full item-center">
                      <div className="">
                        <h3 className="text-xl font-semibold ">PT Package History</h3>
                      </div>
                      <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                        <div className="max-w-full ">
                          <div className="inline-block min-w-full ">
                            <div className="">
                              <table className="min-w-full border divide-y ">
                                <thead className="bg-gray-200">
                                  <tr className="">
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Package Name</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Package Amount</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap"> session</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">PT Trainer</th>
                                  </tr>
                                </thead>



                                <tbody>
                                  {
                                    packageDataUser && packageDataUser && packageDataUser.length > 0 ?
                                      packageDataUser.map((element, index) => (<React.Fragment key={element.id}>
                                        <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                          <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                            {this.state.offset + index + 1}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.ptPackageId && element.ptPackageId.name ? element.ptPackageId.name : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.ptPackageId && element.ptPackageId.amount ? element.ptPackageId.amount : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.ptPackageId && element.ptPackageId.session ? element.ptPackageId.session : "NA"}</td>

                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}</td>
                                          <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.trainerId && element.trainerId.trainerName ? element.trainerId.trainerName : "NA"}</td>


                                        </tr>
                                      </React.Fragment>))
                                      : (<tr className="bg-white bg-opacity-5 " >
                                        <td className="col-span-3 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">Not found</td>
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
                                packageHistorytotal && packageHistorytotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Prev'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={packageHistorytotal / this.state.size}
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
                                packageHistorytotal && packageHistorytotal > 10 ?
                                  <ReactPaginate
                                    previousLabel={'Previous'}
                                    nextLabel={'Next'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={packageHistorytotal / this.state.size}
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
                    </div>
                  </section>
                </>
              }
            </div>




          </main >
        </div >


        <AddLeaveExtend
          FieldLeaveEctend={this.state.FieldLeaveEctend}
          balance={this.state.balance}
          // errorsUpdateQuote={this.state.errorsUpdateQuote}
          // inputChangeUpdateUser={this.inputChangeUpdateUser}
          setBalance={this.setBalance}
          deductBalanceSubmit={this.deductBalanceSubmit}
          handleAppSeetingHideModalAdd={this.handleAppSeetingHideModalAdd}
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
export default connect(mapStateToProps)(moreDetails);
