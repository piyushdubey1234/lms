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
      {
        label: 'No'
      }
    ]
  });
};


  render() {
    let { users } = this.props;
    let { loading, leadData, followUpItems, followUpTotal } = users;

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
          <main className="relative flex-1">
            <section className="p-6 space-y-6 bg-white border rounded-md">
              <div className="flex-wrap justify-between w-full item-center">
                <div className="flex space-x-6">
                  <div onClick={this.handleGoBack} className='p-1 text-gray-600 border border-gray-400 rounded-full cursor-pointer hover:bg-blue-400 hover:border-blue-400 hover:text-white'>
                    <BiArrowBack className='w-6 h-6' />
                  </div>
                </div>
              </div>
            </section>

            <div className='flex w-full px-4 py-4 bg-gray-100 shadow-lg lg:space-x-10 sm:space-x-2'>
              <div className='items-center py-10'>
                <h2 className='px-4 text-4xl font-semibold'>{leadData?.requirement || "-"}</h2>
                <br />
                <div className='flex'>
                  <div className="space-y-1">
                    <div className="flex">
                      <p className="w-40 font-medium px-4">Name :</p>
                      <p className="px-4">{leadData?.name || "-"}</p>
                    </div>
                    <div className="flex">
                      <p className="w-40 font-medium px-4">Source :</p>
                      <p className="px-4">{leadData?.source || "-"}</p>
                    </div>
                    <div className="flex">
                      <p className="w-40 font-medium px-4">Location :</p>
                      <p className="px-4">{leadData?.location || "-"}</p>
                    </div>
                    <div className="flex">
                      <p className="w-40 font-medium px-4">Company Name :</p>
                      <p className="px-4">{leadData?.companyName || "-"}</p>
                    </div>
                    <div className="flex">
                      <p className="w-40 font-medium px-4">Date :</p>
                      <p className="px-4">{leadData?.calenderDate || "Invalid Date"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section className="p-6 space-y-6 bg-white border rounded-md">
              <div className="flex-wrap justify-between w-full item-center">
                <div className="flex space-x-6">
                  <h3 className="text-xl font-semibold ">Follow Up</h3>
                </div>

                <div className="pb-2 mt-4 overflow-hidden overflow-x-auto">
                  <div className="max-w-full">
                    <div className="inline-block min-w-full">
                      <div className="">
                        <table className="min-w-full border-0 divide-y">
                          <thead className="bg-gray-200">
                            <tr className="text-sm font-semibold text-left text-gray-500 uppercase">
                              <th className="px-6 py-3 whitespace-nowrap">#</th>
                              <th className="px-6 py-3 whitespace-nowrap">Username</th>
                              <th className="px-6 py-3 whitespace-nowrap">Comment</th>
                              <th className="px-6 py-3 whitespace-nowrap">Creation Date/Time</th>
                              <th className="px-6 py-3 text-center whitespace-nowrap">Action</th>

                            </tr>
                          </thead>
                          <tbody>
                            {
                              followUpItems && followUpItems.length > 0 ?
                                followUpItems.map((element, index) => (
                                  <tr key={element._id} className="bg-white border-b border-black border-opacity-10">
                                    <td className="px-6 py-3 text-sm font-medium text-gray-600 whitespace-nowrap">{this.state.offset + index + 1}</td>
                                    <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{element?.userId?.userName || "-"}</td>
                                    <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">{element?.comment || "-"}</td>
                                    <td className="px-6 py-3 text-sm text-gray-600 whitespace-nowrap">
                                      {moment(new Date(parseInt(element.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD HH:mm")}
                                    </td>
                                    <td className="px-6 py-3 text-center whitespace-nowrap">
                                      <FiTrash2
                                        onClick={() => this.handleDeleteFollowUp(element._id)}
                                        className="w-5 h-5 text-black cursor-pointer hover:text-gray-700 inline-block"
                                      />
                                    </td>

                                  </tr>
                                ))
                                : (<tr className="bg-white bg-opacity-5">
                                  <td className="col-span-5 px-6 py-3 text-sm font-medium text-gray-500 whitespace-nowrap">No follow-ups found</td>
                                </tr>)
                            }
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {
                    isMobile ?
                      <nav className="relative z-0 flex justify-end mt-5 w-76">
                        {
                          followUpTotal && followUpTotal > 10 &&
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
                        }
                      </nav> :
                      <nav className="relative z-0 flex justify-end mt-5 w-76">
                        {
                          followUpTotal && followUpTotal > 10 &&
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
                        }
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

export default withRouter(connect(mapStateToProps)(moreDetails));
