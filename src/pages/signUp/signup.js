import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../../_actions';
import { FaChartBar, FaBoxes, FaUserFriends, FaFileInvoiceDollar } from 'react-icons/fa';
import signupIcon from '../../assets/img/signupIcon.png';
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebookF } from "react-icons/fa";

class Signup extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fields: {},
      errors: {},
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    const fields = { ...this.state.fields, [name]: value };
    const errors = { ...this.state.errors, [name]: '' };
    this.setState({ fields, errors });
  };

  handleValidation = () => {
    const { fields } = this.state;
    let errors = {};
    let formIsValid = true;

    if (!fields['fullName']) {
      formIsValid = false;
      errors['fullName'] = 'Full name is required!';
    }

    if (!fields['userName']) {
      formIsValid = false;
      errors['userName'] = 'Username is required!';
    }

    if (!fields['email']) {
      formIsValid = false;
      errors['email'] = 'Email is required!';
    }

    if (!fields['mobNo']) {
      formIsValid = false;
      errors['mobNo'] = 'Mobile number is required!';
    }

    if (!fields['password']) {
      formIsValid = false;
      errors['password'] = 'Password is required!';
    }

    if (fields['password'] !== fields['confirmPassword']) {
      formIsValid = false;
      errors['confirmPassword'] = 'Passwords do not match!';
    }

    this.setState({ errors });
    return formIsValid;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.handleValidation()) {
      const { fullName, userName, email, mobNo, password } = this.state.fields;
      const payload = { fullName, userName, email, mobNo, password };
      this.props.dispatch(userActions.register(payload, this.props));
    }
  };

  goToLogin = () => {
    this.props.history.push('/login');
  };

  render() {
    const { errors } = this.state;

    return (
      <div className="min-h-screen flex justify-center items-center bg-white">
        <div className="flex w-full max-w-6xl rounded overflow-hidden">
          {/* Left Side */}
          <div className="w-1/2 p-24 flex flex-col justify-start">
            <div className="flex items-center mb-6">
              <img src={signupIcon} alt="Logo" className="w-8 h-8 mr-2" />
              <h1 className="text-2xl font-bold text-blue-800">LMS DASHBOARD</h1>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              <h2><strong>Quick & Easy Online Accounting and Billing Software!</strong></h2><br />
              OnlineInvoices Software makes it easy to manage sales, create invoices,
              receive and keep track of payments, do your business accounting and calculate taxes,
              use comprehensive wide-range features to accurately measure business progress.
              With the OnlineInvoices tools, you can view business activity to any level.
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-blue-800 font-medium text-sm mt-6 w-[300px]">
              <div className="flex items-center gap-2">
                <FaChartBar className="text-2xl"   /> <span className='text-lg'>Sales</span>
              </div>
              <div className="flex items-center gap-2">
                <FaBoxes className='text-2xl' /> <span className='text-lg'>Inventory</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUserFriends className='text-2xl' /> <span className='text-lg'>CRM</span>
              </div>
              <div className="flex items-center gap-2">
                <FaFileInvoiceDollar className='text-2xl' /> <span className='text-lg'>Accounting</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
         <div className="w-1/2 flex items-center justify-center">
            <div className="w-full max-w-md p-8 rounded-xl bg-white shadow-lg">
              <h2 className="text-2xl font-bold text-center text-blue-800 mb-6">Sign Up</h2>
             
              <form className="flex flex-col gap-4" onSubmit={this.handleSubmit}>
                <div class="flex flex-col" 
                  
                >
             <label className="text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter Full Name"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                </div>
                {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
                <div class="flex flex-col">
                <label className="text-sm font-medium mb-1">User Name</label>
                <input
                  type="text"
                  name="userName"
                  placeholder="Enter User Name"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.userName ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                </div>
                {errors.userName && <span className="text-xs text-red-500">{errors.userName}</span>}
                   <div class="flex flex-col">
                   <label className="text-sm font-medium mb-1">Mob Number</label>
                <input
                  type="text"
                  name="mobNo"
                  placeholder="Enter Mobile Number"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.mobNo ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                   </div>
                {errors.mobNo && <span className="text-xs text-red-500">{errors.mobNo}</span>}
                      <div class="flex flex-col">
                      <label className="text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email ID"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                    </div>
                {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                   <div class="flex flex-col">
                  <label className="text-sm font-medium mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.password ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                    </div>
                {errors.password && <span className="text-xs text-red-500">{errors.password}</span>}
                     <div class="flex flex-col">
                   <label className="text-sm font-medium mb-1">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  onChange={this.handleChange}
                  className={`px-4 py-2 border rounded ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-blue-500`}
                />
                </div>
                {errors.confirmPassword && <span className="text-xs text-red-500">{errors.confirmPassword}</span>}

                <div className="flex items-center text-sm">
                  <input type="checkbox" className="mr-2" />
                  <label className="text-gray-600">Terms and Conditions</label>
                </div>

                <button
                  type="submit"
                  className="bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
                >
                  Sign Up
                </button>
              </form>
{/* 
              Social Login 
                            <div className="text-center mt-4 text-sm text-gray-600">
                              Sign Up Others Option
                            </div>
                            <div className="flex justify-center gap-4 mt-4">
                              <button className="border px-4 py-2 rounded flex items-center justify-center">
                                <FcGoogle size={22} />
                              </button>
                              <button className="border px-4 py-2 rounded flex items-center justify-center">
                                <FaApple size={22} />
                              </button>
                              <button className="border px-4 py-2 rounded flex items-center justify-center text-blue-600">
                                <FaFacebookF size={22} />
                              </button>
                            </div> */}
              

              <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <span
                  onClick={this.goToLogin}
                  className="text-blue-600 font-medium cursor-pointer hover:underline"
                >
                  Login
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {};
}

export default connect(mapStateToProps)(Signup);
