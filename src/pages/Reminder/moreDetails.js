import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import './style.css';
import ReactPaginate from 'react-paginate';
import { isMobile } from "react-device-detect";
import moment from 'moment';




class moreDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      size: 10,
      pageNo: 1,
      keyWord: '',
      offset: 0,
      AddBalanceModal: false,
      emsfield: true,
      massagefield: false,
      attendencefield: false,
      orderfield: false,
      classfield: false,
      loginHistoryfield: false,
      parkingfield: false,
      txfield: false,
      DeductBalanceModal: false,
      fieldsUserUpdate: {},
      fieldsUser: {},
      errorsUpdateQuote: {},
      errorsUpdate: {},
      calenderDate: ''

    }
  }




  componentDidMount() {
    let data = {
      "id": this.props.match.params.id
    }
    let reqData = {
      "leadId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": this.state.pageNo,
      "size": this.state.size

    }
    console.log('reqData_______1111111111_____reqData', reqData);
    this.props.dispatch(userActions.getFollowUpListByLeadId(reqData))
    this.props.dispatch(userActions.getLeadById(data))
    // this.props.dispatch(userActions.getTxListByUser(reqData))
    // this.props.dispatch(userActions.getEmsSlotBookingByUser(reqData))
    // this.props.dispatch(userActions.getMassageSlotBookingByUserId(reqData))
    // this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(reqData))
    // this.props.dispatch(userActions.getUserProfile(data))
    // this.props.dispatch(userActions.getLoginHistoryListByUserId(data))

  }


  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.users.addUserSuccess) {
      console.log('999999999999');
      return {
        ...nextProps,
        fieldsUserUpdate: {},
        fieldsUser: {},
        errorsUpdateQuote: {},
        errorsUpdate: {},
        AddBalanceModal: false,
        addQuoteModal: false,
        DeductBalanceModal: false,
        calenderDate: ''

      }
    } else {
      return {
        ...nextProps,

      }
    }
  }
  handlePageClickEms = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    this.props.dispatch(userActions.getEmsSlotBookingByUser(datatemp))
    // this.props.dispatch(userActions.getMassageSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getTxListByUser(datatemp))
  }
  handlePageClickTx = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    // this.props.dispatch(userActions.getEmsSlotBookingByUser(datatemp))
    // this.props.dispatch(userActions.getMassageSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(datatemp))
    this.props.dispatch(userActions.getTxListByUser(datatemp))
  }
  handlePageClickMassage = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    // this.props.dispatch(userActions.getEmsSlotBookingByUser(datatemp))
    this.props.dispatch(userActions.getMassageSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getTxListByUser(datatemp))
  }
  handlePageClickClass = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "userId": this.props.match.params.id,
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    // this.props.dispatch(userActions.getEmsSlotBookingByUser(datatemp))
    // this.props.dispatch(userActions.getMassageSlotBookingByUserId(datatemp))
    this.props.dispatch(userActions.getGroupClassSlotBookingByUserId(datatemp))
    // this.props.dispatch(userActions.getTxListByUser(datatemp))
  }

  handleOpenCreateModalUpdatePassword = (data) => {
    this.setState({ AddBalanceModal: true, fieldsUserUpdate: { id: this.props.match.params.id } });
  }
  handleOpenCreateModalPassword = (data) => {
    this.setState({ DeductBalanceModal: true, fieldsUser: { id: this.props.match.params.id } });
  }


  handlehideAndShow = (e) => {
    console.log("datadatadatadatadatadatadatadatadatadata", e.data);
    // if (e && e.data == 1) {
    //   this.setState({ emsfield: true, massagefield: false, classfield: false, parkingfield: false, txfield: false, orderfield: false, loginHistoryfield: false, attendencefield: false })
    // }
    // if (e && e.data == 2) {
    //   this.setState({ massagefield: true, emsfield: false, classfield: false, parkingfield: false, txfield: false, orderfield: false, loginHistoryfield: false, attendencefield: false })
    // }
    // if (e && e.data == 3) {
    //   this.setState({ classfield: true, emsfield: false, massagefield: false, parkingfield: false, txfield: false, orderfield: false, loginHistoryfield: false, attendencefield: false })
    // }
    // if (e && e.data == 4) {
    //   this.setState({ parkingfield: true, emsfield: false, massagefield: false, txfield: false, orderfield: false, loginHistoryfield: false, classfield: false, attendencefield: false })
    // }
    // if (e && e.data == 5) {
    //   this.setState({ txfield: true, parkingfield: false, emsfield: false, massagefield: false, orderfield: false, loginHistoryfield: false, classfield: false, attendencefield: false })
    // }
    // if (e && e.data == 6) {
    //   this.setState({ orderfield: true, parkingfield: false, emsfield: false, massagefield: false, txfield: false, loginHistoryfield: false, classfield: false, attendencefield: false })
    // }
    // if (e && e.data == 7) {
    //   this.setState({ loginHistoryfield: true, parkingfield: false, emsfield: false, massagefield: false, txfield: false, orderfield: false, classfield: false, attendencefield: false })
    // }
    // if (e && e.data == 8) {
    //   this.setState({ loginHistoryfield: false, parkingfield: false, emsfield: false, massagefield: false, txfield: false, orderfield: false, classfield: false, attendencefield: true })
    // }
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
        "calenderDate": parseInt(this.state.calenderDate),

      }
      let paginationData = {
        "userId": this.props.match.params.id,
      }

      console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);

      this.props.dispatch(userActions.AddUserBalance(reqData, paginationData));
      // this.setState({ calenderDate: "" })
      // }

    }
  }
  deductBalanceSubmit = () => {


    if (this.handleValidationUpdateUserDeduct()) {
      let reqData = {
        "id": this.state.fieldsUser.id,
        "amount": parseInt(this.state.calenderDate),

      }
      let paginationData = {
        "userId": this.props.match.params.id,
      }

      console.log("update>>>>>>>>>>>>>>>>>>>>>>>", reqData);

      this.props.dispatch(userActions.deductUserBalance(reqData, paginationData));
      // }

    }
  }

  handleValidationUpdateUserDeduct = () => {
    let calenderDate = this.state.calenderDate;
    let errorsUpdate = {};
    let formIsValid = true;

    //name
    if (!calenderDate || calenderDate === "") {
      formIsValid = false;
      errorsUpdate["calenderDate"] = "Cannot be empty";
    }


    console.log("errorsUpdateerrorsUpdateerrorsUpdate", errorsUpdate);
    this.setState({ errorsUpdate: errorsUpdate });
    return formIsValid;
  }

  handleValidationUpdateUser = () => {
    let calenderDate = this.state.calenderDate;
    let errorsUpdateQuote = {};
    let formIsValid = true;

    //name
    if (!calenderDate || calenderDate === "") {
      formIsValid = false;
      errorsUpdateQuote["calenderDate"] = "Cannot be empty";
    }


    console.log("errorsUpdateQuoteerrorsUpdateQuoteerrorsUpdateQuote", errorsUpdateQuote);
    this.setState({ errorsUpdateQuote: errorsUpdateQuote });
    return formIsValid;
  }

  setBalance = (e) => {
    e.preventDefault();
    let value = e.target.value;
    // console.log('value__________', value);
    this.setState({ calenderDate: value })
  }

  render() {

    let { users } = this.props;
    let { loading, leadData, followUpItems, followUpTotal } = users;
    // let { getUserProfile } = users;

    console.log('RENDER______________________________________________________', leadData);
    // console.log("render111111111111111", getUserProfile);
    // console.log('userTxItems::::::::::::::', userTxItems);
    // console.log('massageSlotBookData::::::::::::::', massageSlotBookData);
    // console.log('classesSlotBookData::::::::::::::', classesSlotBookData);
    // console.log("render______this.state.fieldsUserUpdate::::", followUpTotal);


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
          <main className="relative flex-1 ">

            <div className='flex w-full px-4 py-4 bg-gray-100 shadow-lg lg:space-x-10 sm:space-x-2' >


              {/* <div className='flex justify-start'>
              
                <img src={getUserProfile && getUserProfile.imageLinkUrl ? getUserProfile.imageLinkUrl : "/dist/img/profile.png"} alt="" className='rounded-full w-44 h-44' />

              </div> */}

              <div className='items-center py-10'>
                <h2 className='px-4 text-4xl font-semibold'>{leadData && leadData.requirement ? leadData.requirement : "-"}</h2>

                <div className='flex'>
                  <div>

                    <p className='px-4 '>Name : </p>
                    <p className='px-4 py-1'>Source : </p>
                    <p className='px-4 '>Date : </p>
                  </div>
                  <div>

                    <p className='px-4 py-1'>{leadData && leadData.name ? leadData.name : "-"}</p>
                    <p className='px-4 '>{leadData && leadData.source ? leadData.source : "-"}</p>
                    <p className='px-4 '>{leadData && leadData.calenderDate ? leadData.calenderDate : "Invad Date"}</p>
                  </div>
                </div>
              </div>
            </div>



            <section className="p-6 space-y-6 bg-white border rounded-md">

              <div className="flex-wrap justify-between w-full item-center">
                <div className="">
                  <h3 className="text-xl font-semibold ">Follow Up</h3>
                </div>
                <div className="pb-2 mt-4 overflow-hidden overflow-x-auto ">
                  <div className="max-w-full ">
                    <div className="inline-block min-w-full ">
                      <div className="">
                        <table className="min-w-full border-0 divide-y ">
                          <thead className="bg-gray-200">
                            <tr className="">
                              <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">#</th>
                              <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Username</th>
                              <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">comment</th>


                              <th className="px-6 py-3 text-sm font-semibold text-left text-gray-500 uppercase whitespace-nowrap">Creation Date/Time</th>


                            </tr>
                          </thead>

                          <tbody>

                            {
                              followUpItems && followUpItems.length > 0 ?
                                followUpItems.map((element, index) => (<React.Fragment key={element.id}>
                                  <tr key={element.id} className="bg-white border-b border-black border-opacity-10 ">
                                    <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">
                                      {this.state.offset + index + 1}</td>

                                    <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.adminId && element.adminId.username ? element.adminId.username : "-"}</td>

                                    <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap"> {element && element.comment ? element.comment : "-"}</td>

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
                          followUpTotal && followUpTotal > 10 ?
                            <ReactPaginate
                              previousLabel={'Prev'}
                              nextLabel={'Next'}
                              breakLabel={'...'}
                              breakClassName={'break-me'}
                              pageCount={followUpTotal / this.state.size}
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
                          followUpTotal && followUpTotal > 10 ?
                            <ReactPaginate
                              previousLabel={'Previous'}
                              nextLabel={'Next'}
                              breakLabel={'...'}
                              breakClassName={'break-me'}
                              pageCount={followUpTotal / this.state.size}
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


          </main>
        </div>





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
