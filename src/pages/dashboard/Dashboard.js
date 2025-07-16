import React, { Component } from 'react';
import {
  dashboardActions,
} from '../../_actions';
import { connect } from 'react-redux';
import ReactPaginate from 'react-paginate';
import moment from 'moment';
import { isMobile } from 'react-device-detect';
import LoadingOverlay from 'react-loading-overlay';
import { BiRestaurant } from "react-icons/bi";
import { GiCarWheel } from "react-icons/gi";
import { TbMassage } from "react-icons/tb";
import { MdOutlineSportsGymnastics } from "react-icons/md";
import { SiOpenaigym } from "react-icons/si";

class Dashboard extends Component {

  constructor(props) {
    super(props);
    this.state = {
      offset: 0,
      pageNo: 1,
      size: 10,
    }
  }

  componentDidMount() {
    let temp = {
      "keyWord": "",
      "pageNo": this.state.pageNo,
      "size": this.state.size
    }
    this.props.dispatch(dashboardActions.getDashboardData(temp));
    // this.props.dispatch(dashboardActions.getAllTypesList(temp));
  }

  handlePageClick = (data) => {
    console.log("data  ", data);
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      "keyWord": this.state.keyWord,
      "pageNo": data.selected + 1,
      "size": this.state.size
    }
    this.props.dispatch(dashboardActions.getAllTypesList(datatemp));
  }

  render() {

    let { dashboard } = this.props;
    let { loading, dashboarditems, items, total } = dashboard;

    console.log("i am in render funtion  m data kya aa rha h::::", dashboarditems);
    console.log("i am in render funtion items m data kya aa rha h::::", items);
    // console.log("i am in render funtion dashboarditems m data kya aa rha h::::", dashboarditems);

    return (
      <>
        <div >
          <LoadingOverlay
            active={loading}
            className="temp001"
            spinner
            text='Please wait...' />
        </div>

        <div className="z-0 overflow-hidden overflow-y-auto focus:outline-none">
          <div className="relative">
            <div className="relative z-20 flex min-h-screen">
              <div className="flex w-full overflow-hidden ">

                <div className="flex flex-col flex-1 overflow-hidden">
                  <main className="relative flex-1">
                    <div className="p-3 2xl:p-8 sm:p-5">
                      <div className="mx-auto max-w-screen-3xl">

                        <section className='pb-4'>
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                            {/* Value card */}
                            <div className="flex items-center justify-between p-4 bg-white rounded-md dark:bg-darker">
                              <div> <h6 className="text-sm font-medium leading-none tracking-wider text-gray-500 uppercase dark:text-primary-light">Current User</h6>
                               <span className="text-xl font-semibold">{dashboarditems?.countUser ?? "0"}
                               </span>
                            </div>

                              <div>
                                <svg className="w-12 h-12 text-gray-300 dark:text-primary-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" > <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                              </div>
                            </div>
                            {/* Users card */}
                            <div className="flex items-center justify-between p-4 bg-white rounded-md dark:bg-darker">
                              <div>
                                <h6 className="text-sm font-medium leading-none tracking-wider text-gray-500 uppercase dark:text-primary-light">
                                  Total Leads
                                </h6>
                                <span className="text-xl font-semibold">{dashboarditems && dashboarditems.countLead ? dashboarditems.countLead : "0"}</span>
                              </div>
                              <div>
                                <BiRestaurant className="w-12 h-12 text-gray-300 dark:text-primary-dark" />
                              </div>
                            </div>
                            {/* Orders card */}
                            <div className="flex items-center justify-between p-4 bg-white rounded-md dark:bg-darker">
                              <div>
                                <h6 className="text-sm font-medium leading-none tracking-wider text-gray-500 uppercase dark:text-primary-light">
                                  Total Follow Up
                                </h6>
                                <span className="text-xl font-semibold">{dashboarditems && dashboarditems.countFollowUp ? dashboarditems.countFollowUp : "0"}</span>
                              </div>
                              <div>
                                <GiCarWheel className="w-12 h-12 text-gray-300 dark:text-primary-dark" />
                              </div>
                            </div>
                            {/* Tickets card */}
                            <div className="flex items-center justify-between p-4 bg-white rounded-md dark:bg-darker">
                              <div>
                                <h6 className="text-sm font-medium leading-none tracking-wider text-gray-500 uppercase dark:text-primary-light">
                                  Total Category
                                </h6>
                                <span className="text-xl font-semibold">{dashboarditems && dashboarditems.countCategory ? dashboarditems.countCategory : "0"}</span>
                              </div>
                              <div>
                                <TbMassage className="w-12 h-12 text-gray-300 dark:text-primary-dark" />
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
            </div>
          </div>
        </div>

      </>
    );
  }
}

function mapStateToProps(state) {
  const { dashboard } = state;
  return {
    dashboard
  };
}
export default connect(mapStateToProps)(Dashboard);
