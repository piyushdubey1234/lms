import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import 'react-confirm-alert/src/react-confirm-alert.css';
import './style.css';
import ReactPaginate from 'react-paginate';
import { isMobile } from "react-device-detect";
import moment from 'moment';
import { withRouter } from 'react-router-dom';
import { BiArrowBack } from "react-icons/bi";
import { FiTrash2 } from "react-icons/fi";
import { confirmAlert } from 'react-confirm-alert';
 
class moreDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      size: 10,
      pageNo: 1,
      keyWord: '',
      offset: 0,
    };
  }
 
  componentDidMount() {
    this.refreshFollowUpList();
    let data = { id: this.props.match.params.id };
    this.props.dispatch(userActions.getLeadById(data));
  }
 
  refreshFollowUpList = () => {
    const reqData = {
      leadId: this.props.match.params.id,
      keyWord: this.state.keyWord,
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(userActions.getFollowUpListByLeadId(reqData));
  };
 
  handleGoBack = () => {
    this.props.history.goBack();
  };
 
  handlePageClickEms = (data) => {
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, pageNo: data.selected + 1 }, () => {
      this.refreshFollowUpList();
    });
  };
 
  handleDeleteFollowUp = (id) => {
    confirmAlert({
      title: 'Confirm Deletion',
      message: 'Are you sure you want to delete this follow-up?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => {
            this.props.dispatch(userActions.deleteFollowUp({ id })).then(() => {
              let reqData = {
                leadId: this.props.match.params.id,
                keyWord: this.state.keyWord,
                pageNo: this.state.pageNo,
                size: this.state.size
              };
              this.props.dispatch(userActions.getFollowUpListByLeadId(reqData));
            });
          }
        },
        { label: 'No' }
      ]
    });
  };
 
  render() {
    let { users } = this.props;
    let { loading, leadData, followUpItems, followUpTotal } = users;
 
    return (
      <>
        <LoadingOverlay active={loading} className="temp001" spinner text="Please wait..." />
 
        <div className="flex flex-col flex-1 overflow-auto pt-20">
          <main className="relative flex-1 p-4">
            {/* Combined Section */}
            <section className="p-6 bg-white rounded-lg shadow-md space-y-4">
              {/* Back Button + Heading */}
              <div className="flex justify-between items-center mb-4">
                <button onClick={this.handleGoBack}>
                  <BiArrowBack className="w-6 h-6" />
                </button>
                <h2 className="font-medium text-xl text-[#3D405B] whitespace-nowrap">More Details</h2>
                <h2 className="text-2xl font-bold text-gray-800">{leadData?.requirement || "-"}</h2>
              </div>
 
              {/* Lead Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex">
                    <p className="w-40 font-semibold text-gray-700">Name:</p>
                    <p className="text-gray-600">{leadData?.name || "-"}</p>
                  </div>
                  <div className="flex">
                    <p className="w-40 font-semibold text-gray-700">Source:</p>
                    <p className="text-gray-600">{leadData?.source || "-"}</p>
                  </div>
                  <div className="flex">
                    <p className="w-40 font-semibold text-gray-700">Location:</p>
                    <p className="text-gray-600">{leadData?.location || "-"}</p>
                  </div>
                  <div className="flex">
                    <p className="w-40 font-semibold text-gray-700">Company Name:</p>
                    <p className="text-gray-600">{leadData?.companyName || "-"}</p>
                  </div>
                  <div className="flex">
                    <p className="w-40 font-semibold text-gray-700">Date:</p>
                    <p className="text-gray-600">{leadData?.calenderDate || "Invalid Date"}</p>
                  </div>
                </div>
              </div>
 
              {/* Follow Up Table */}
              <div>
                <h3 className="text-xl font-semibold mb-2 mt-8 text-gray-800">Follow Ups</h3>
 
                <div className="overflow-x-auto">
                  <table className="min-w-full border divide-y divide-gray-200">
                    <thead >
                     
                        <th className="px-4 py-3 text-left border-b">Sr.</th>
                        <th className="px-4 py-3 text-left border-b">Username</th>
                        <th className="px-4 py-3 text-left border-b">Comment</th>
                        <th className="px-4 py-3 text-left border-b">Creation Date/Time</th>
                        <th className="px-4 py-3 text-left border-b">Action</th>
                     
                    </thead>
                    <tbody>
                      {followUpItems && followUpItems.length > 0 ? (
                        followUpItems.map((element, index) => (
                          <tr key={element._id} className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-gray-700">{this.state.offset + index + 1}</td>
                            <td className="px-4 py-2 text-gray-700">{element?.userId?.userName || "-"}</td>
                            <td className="px-4 py-2 text-gray-700">{element?.comment || "-"}</td>
                            <td className="px-4 py-2 text-gray-700">
                              {moment(new Date(parseInt(element.createdAt)))
                                .utcOffset("+05:30")
                                .format("YYYY-MM-DD HH:mm")}
                            </td>
                            <td className="px-4 py-2 text-center space-x-2 ">
                              <FiTrash2
                                onClick={() => this.handleDeleteFollowUp(element._id)}
                                className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-700 transition"
                              />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center text-gray-500 py-4">
                            No follow-ups found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
 
                {/* Pagination */}
                {followUpTotal > 10 && (
                  <div className="flex justify-end mt-4">
                    <ReactPaginate
                      previousLabel={isMobile ? '<' : 'Previous'}
                      nextLabel={isMobile ? '>' : 'Next'}
                      breakLabel={'...'}
                      pageCount={Math.ceil(followUpTotal / this.state.size)}
                      marginPagesDisplayed={1}
                      pageRangeDisplayed={2}
                      onPageChange={this.handlePageClickEms}
                      forcePage={this.state.pageNo - 1}
                      containerClassName="flex items-center gap-2"
                      pageLinkClassName="w-8 h-8 flex items-center justify-center border text-gray-700 border-gray-300 rounded-md hover:bg-blue-600 hover:text-white transition"
                      activeLinkClassName="bg-blue-600 text-white rounded-md w-8 h-8 flex items-center justify-center"
                      previousLinkClassName="w-8 h-8 flex items-center justify-center border rounded-md text-gray-700 hover:bg-gray-200 transition"
                      nextLinkClassName="w-8 h-8 flex items-center justify-center border rounded-md text-gray-700 hover:bg-gray-200 transition"
                      breakLinkClassName="w-8 h-8 flex items-center justify-center text-gray-500"
                    />
                  </div>
                )}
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
  return { users };
}
 
export default withRouter(connect(mapStateToProps)(moreDetails));
 
 