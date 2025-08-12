import React, { Component } from 'react';
import { dashboardActions } from '../../_actions';
import { connect } from 'react-redux';
import ReactPaginate from 'react-paginate';
import moment from 'moment';
import { isMobile } from 'react-device-detect';
import LoadingOverlay from 'react-loading-overlay';
import User from "../User/User";
import { User as UserIcon, ClipboardList, Flag, Network, Wallet, CreditCard, Users, Hammer, ShoppingCart } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea,
  Dot
} from "recharts";
 
// React Icons
import { FaClipboardList, FaListAlt, FaUsers } from 'react-icons/fa';
import { MdFollowTheSigns } from 'react-icons/md';
 
 
 
const data = [
  { month: "Jan", grade: 20, exams: 10 },
  { month: "Feb", grade: 30, exams: 20 },
  { month: "Mar", grade: 40, exams: 50 },
  { month: "Apr", grade: 50, exams: 70 },
  { month: "May", grade: 60, exams: 40 },
  { month: "Jun", grade: 50, exams: 20 },
  { month: "Jul", grade: 30, exams: 30 },
  { month: "Aug", grade: 40, exams: 60 },
  { month: "Sep", grade: 50, exams: 70 },
  { month: "Oct", grade: 60, exams: 50 },
  { month: "Nov", grade: 70, exams: 60 },
  { month: "Dec", grade: 80, exams: 80 },
];
 
const CustomDot = (props) => {
  const { cx, cy, index } = props;
  if (index === 7) { // Highlight August
    return (
      <circle
        cx={cx}
        cy={cy}
        r={6}
        stroke="green"
        strokeWidth={2}
        fill="white"
      />
    );
  }
  return <Dot {...props} />;
};
 
class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      offset: 0,
      pageNo: 1,
      size: 10,
    };
  }
 
  componentDidMount() {
    let temp = {
      keyWord: '',
      pageNo: this.state.pageNo,
      size: this.state.size
    };
    this.props.dispatch(dashboardActions.getDashboardData(temp));
  }
 
 
 
  handlePageClick = (data) => {
    let offset = Math.ceil(data.selected * this.state.size);
    this.setState({ offset: offset, page: data.selected });
    let datatemp = {
      keyWord: this.state.keyWord,
      pageNo: data.selected + 1,
      size: this.state.size
    };
    this.props.dispatch(dashboardActions.getAllTypesList(datatemp));
  };
 
  render() {
    const { user } = this.props;
    let { dashboard } = this.props;
    let { loading, dashboarditems } = dashboard;
 
    const Card = ({ icon: Icon, label, value, bgColor, iconColor }) => (
      <div className="flex items-center justify-between p-4 bg-white shadow-md hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300 cursor-pointer">
        <div className="flex flex-col">
          <h6 className="text-sm font-medium text-gray-600">{label}</h6>
          <p className="text-xl font-bold text-black mt-1">{value ?? '0'}</p>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bgColor}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
    );
 
    console.log("user", user)
 
 
    if (user?.userinfo?.roleId === 0) {
 
      return (
        <>
          <LoadingOverlay active={loading} className="temp001" spinner text="Please wait..." />
          <div className="h-screen overflow-auto bg-gray-100 py-8 px-3 pt-20 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
 
 
              <section className="mt-1">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Card
                    icon={FaUsers}
                    label="Current User"
                    value={dashboarditems?.countUser}
                    bgColor="bg-green-100"
                    iconColor="text-green-600"
                  />
                  <Card
                    icon={ClipboardList}
                    label="Total Leads"
                    value={dashboarditems?.countLead}
                    bgColor="bg-blue-100"
                    iconColor="text-blue-600"
                  />
                  <Card
                    icon={MdFollowTheSigns}
                    label="Total Follow Up"
                    value={dashboarditems?.countFollowUp}
                    bgColor="bg-pink-100"
                    iconColor="text-pink-600"
                  />
                  <Card
                    icon={Network}
                    label="Total Category"
                    value={dashboarditems?.countCategory}
                    bgColor="bg-red-100"
                    iconColor="text-red-600"
                  />
                </div>
              </section>
 
 
            </div>
            <div className="flex gap-4">
              <div className="p-4 mt-3 bg-white shadow-md  w-[60%]">
                <h2 className="text-xl font-semibold mb-2">User Details</h2>
                <h3 className="text-lg font-medium mb-4">Progress Score</h3>
 
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <ReferenceArea x1="Aug" x2="Aug" strokeOpacity={0.1} fill="#ddd" />
                    <Line
                      type="monotone"
                      dataKey="grade"
                      stroke="#2E64FE"
                      name="Average Grade"
                      dot={<CustomDot />}
                    />
                    <Line
                      type="monotone"
                      dataKey="exams"
                      stroke="#2ECC71"
                      name="Exams"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="w-[40%] p-4 bg-white mt-3 shadow-md">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Top Users</h3>
                  <span className="text-gray-400 cursor-pointer">{'>'}</span>
                </div>
 
                {/* User List */}
                <div className="space-y-4">
                  {[
                    { name: "Maharrm Hasanli", phone: "+91 9876543210", count: "5.6K", image: "https://i.pravatar.cc/40?img=1" },
                    { name: "Jack Smith", phone: "+91 9876543210", count: "5.6K", image: "https://i.pravatar.cc/40?img=2" },
                    { name: "dr Jakir khan", phone: "+91 9876543210", count: "5.6K", image: "https://i.pravatar.cc/40?img=3" },
                    { name: "Jason Roy", phone: "+91 9876543210", count: "5.6K", image: "https://i.pravatar.cc/40?img=4" },
                  ].map((user, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100">
                      <div className="flex items-center space-x-3">
                        <img src={user.image} alt={user.name} className="w-10 h-10 rounded-lg" />
                        <div>
                          <p className="font-semibold text-gray-800">{user.name}</p>
                          <p className="text-gray-500 text-sm">{user.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <p className="text-gray-500 text-sm">Follow Up:</p>
                        <p className="font-semibold text-gray-800">{user.count}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white mt-3 p-4 h-auto overflow-hidden">
              <User hideBackButton={true} hideAddUserButton={true} heading={"All User List"} noScroll />
            </div>
          </div>
 
        </>
      );
    }
    else {
      return (
        <>
          <LoadingOverlay active={loading} className="temp001" spinner text="Please wait..." />
 
          <div className="h-screen overflow-auto bg-white py-4 px-4 pt-20 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-900 border-b-4">    Dashboard</h2>
 
            < div className="max-w-7xl mx-auto">
              {/* Static Admin Summary Section */}
<div className='border p-3'>
              <h3 className="text-xl font-bold mb-4 mt-4 text-blue-900 border-b">Total Receivables</h3>
              <p className="text-sm text-gray-600 mb-2">Total Receivables ₹10.00</p>
              <div className="w-full bg-gray-200  h-2 mb-4 mt-4">
                <div className="bg-blue-600 h-2" style={{ width: "10%" }}></div>
              </div>
</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
 
                {/* Card 1 */}
                <div className="bg-white border p-4 rounded-md flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">CURRENT BALANCE</p>
                    <p className="text-lg font-bold">₹100.00</p>
                  </div>
                  <Wallet className="text-blue-700" size={28} />
                </div>
 
                {/* Card 2 */}
                <div className="bg-white border p-4 rounded-md flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">EXPENSE TOTAL</p>
                    <p className="text-lg font-bold">₹100.00</p>
                    <p className="text-xs text-gray-600">1-15 Days</p>
                  </div>
                  <CreditCard className="text-blue-700" size={28} />
                </div>
 
                {/* Card 3 */}
                <div className="bg-white border p-4 rounded-md flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">NEW CUSTOMERS</p>
                    <p className="text-lg font-bold">₹200.00</p>
                    <p className="text-xs text-gray-600">16-30 Days</p>
                  </div>
                  <Users className="text-blue-700" size={28} />
                </div>
 
                {/* Card 4 */}
                <div className="bg-white border p-4 rounded-md flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">RUNNING PROJECT</p>
                    <p className="text-lg font-bold">₹30.00</p>
                    <p className="text-xs text-gray-600">31-45 Days</p>
                  </div>
                  <Hammer className="text-purple-700" size={28} />
                </div>
 
                {/* Card 5 */}
                <div className="bg-white border p-4 rounded-md flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">TOTAL SALES</p>
                    <p className="text-lg font-bold">₹240.00</p>
                    <p className="text-xs text-gray-600">Above 45 Days</p>
                  </div>
                  <ShoppingCart className="text-red-700" size={28} />
                </div>
              </div>
 
 
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
                <div className="lg:col-span-2 bg-white border p-4 ">
                  <h4 className="font-semibold mb-2">Sales</h4>
                  <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                    Bar chart placeholder (static UI)
                  </div>
                  <p className="text-sm text-blue-600 mt-2">Sales Value displayed is inclusive of tax and credits</p>
                </div>
 
                <div className="flex flex-col gap-4">
                  <div className="bg-red-100 p-4 ">
                    <h5 className="font-bold text-red-700">₹234.00</h5>
                    <p className="text-sm text-gray-600">Total Sales</p>
                    <p className="text-xs text-green-600">+8% from yesterday</p>
                  </div>
                  <div className="bg-green-100 p-4 ">
                    <h5 className="font-bold text-green-700">₹234.00</h5>
                    <p className="text-sm text-gray-600">Total Receives</p>
                    <p className="text-xs text-green-600">+8% from yesterday</p>
                  </div>
                </div>
              </div>
 
              <div className="mt-6 bg-white border  overflow-x-auto">
               
                <h3 className=' font-semibold mb-4 text-center mt-4'>Sales, Receipts and Due</h3>
               
                <table className="min-w-full table-auto text-sm text-left">
                  <thead >
                 
                      <th className="px-4 py-2 font-semibold text-gray-700 border-b border-t">Day/Months</th>
                      <th className="px-4 py-2 font-semibold text-gray-700 border-b border-t">Sales</th>
                      <th className="px-4 py-2 font-semibold text-gray-700 border-b border-t">Receipts</th>
                      <th className="px-4 py-2 font-semibold text-gray-700 border-b border-t">Due</th>
                   
                  </thead>
                  <tbody>
                    {["Today", "This Week", "This Month", "This Quarter", "This Year"].map((label, idx) => (
                      <tr key={idx} className="border-b">
                        <td className="px-4 py-2">{label}</td>
                        <td className="px-4 py-2">₹20.00</td>
                        <td className="px-4 py-2">₹30.00</td>
                        <td className="px-4 py-2">₹50.00</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
 
 
            </div>
          </div>
 
        </>
 
      );
    }
 
  }
}
 
 
function mapStateToProps(state) {
  return {
    dashboard: state.dashboard,
    user: state.authentication.user,
  };
}
 
export default connect(mapStateToProps)(Dashboard);