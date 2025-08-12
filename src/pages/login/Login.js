import React, { Component } from "react";
import { connect } from "react-redux";
import { userActions } from "../../_actions";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebookF } from "react-icons/fa";
import { AiOutlineFileText } from "react-icons/ai";
import signupIcon from '../../assets/img/signupIcon.png';

class Login extends Component {
  constructor(props) {
    super(props);
    this.loginSubmit = this.loginSubmit.bind(this);
    this.inputChange = this.inputChange.bind(this);
    this.state = {
      fieldslogin: {},
      errorslogin: {},
    };
  }

  inputChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      fieldslogin: {
        ...prevState.fieldslogin,
        [name]: value,
      },
      errorslogin: {
        ...prevState.errorslogin,
        [name]: "",
      },
    }));
  };

  loginSubmit = (e) => {
    e.preventDefault();
    if (this.handleValidationLogin()) {
      const { userName, password } = this.state.fieldslogin;
      this.props.dispatch(userActions.login({ userName, password }, this.props));
    }
  };

  handleValidationLogin = () => {
    const { userName, password } = this.state.fieldslogin;
    const errorslogin = {};
    let formIsValid = true;

    if (!userName) {
      formIsValid = false;
      errorslogin["userName"] = "Cannot be empty";
    }

    if (!password) {
      formIsValid = false;
      errorslogin["password"] = "Please enter password!";
    }

    this.setState({ errorslogin });
    return formIsValid;
  };

  onClickMenu = (url) => {
    this.props.history.push(url);
  };

  // ✅ NEW: Google login click handler
  handleGoogleLogin = () => {
    window.location.href = "http://localhost:6366/api/v1/auth/google";
  };

  render() {
    return (
      <div className="flex min-h-screen bg-[#f9f9ff] items-center justify-center">
        <div className="flex w-full max-w-6xl justify-between px-6">

          {/* Left Section */}
          <div className="w-1/2 flex items-center justify-center h-full">
            <div className="w-full h-full max-w-md p-8 rounded-xl text-center">
              <div className="flex items-center mb-6">
                <img src={signupIcon} alt="Logo" className="w-12 h-12 mr-2" />
                <h1 className="text-2xl font-bold text-blue-800">LMS DASHBOARD</h1>
              </div>
              <p className="text-lg text-black font-medium max-w-sm mx-auto">
                Quick & Easy Online Accounting and Billing Software!
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="w-1/2 flex items-center justify-center">
            <div className="w-full max-w-md p-8 rounded-xl bg-white shadow-lg">
              <h2 className="text-2xl font-bold text-[#002D74] mb-6 text-center">Login</h2>

              {/* Regular login form */}
              <form className="space-y-5" onSubmit={this.loginSubmit}>
                {/* Username */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">User Name</label>
                  <input
                    type="text"
                    name="userName"
                    placeholder="Enter Username"
                    onChange={this.inputChange}
                    className={`w-full px-4 py-2 border ${this.state.errorslogin["userName"] ? "border-red-500" : "border-gray-300"} rounded`}
                  />
                  {this.state.errorslogin["userName"] && (
                    <span className="text-xs text-red-500">{this.state.errorslogin["userName"]}</span>
                  )}
                </div>

                {/* Password */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={this.inputChange}
                    className={`w-full px-4 py-2 border ${this.state.errorslogin["password"] ? "border-red-500" : "border-gray-300"} rounded`}
                  />
                  {this.state.errorslogin["password"] && (
                    <span className="text-xs text-red-500">{this.state.errorslogin["password"]}</span>
                  )}
                </div>

                {/* Forgot Password */}
                <div className="text-right text-sm text-blue-700 cursor-pointer hover:underline"
                  onClick={() => this.onClickMenu('/forget-password')}>
                  Forgot Password?
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full py-2 bg-[#002D74] text-white rounded hover:bg-blue-800 transition duration-300"
                >
                  Login
                </button>
              </form>

              
              {/* <div className="text-center mt-4 text-sm text-gray-600">
                Sign In with Other Options
              </div>

              <div className="flex justify-center gap-4 mt-4">
                <button
                  className="border px-4 py-2 rounded flex items-center justify-center"
                  onClick={this.handleGoogleLogin}
                >
                  <FcGoogle size={22} />
                </button> */}
{/* 
                Other buttons inactive for now 
                <button className="border px-4 py-2 rounded flex items-center justify-center">
                  <FaApple size={22} />
                </button>
                <button className="border px-4 py-2 rounded flex items-center justify-center text-blue-600">
                  <FaFacebookF size={22} />
                </button>
              </div> */}

              {/* Signup */}
              <div className="text-center mt-6">
                <span className="text-sm text-gray-600">
                  Don't have an account?{" "}
                  <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={() => this.onClickMenu('/signup')}
                  >
                    Sign Up
                  </span>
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
  const { loggingIn, user, otpSent } = state.authentication;
  const { users } = state;
  return {
    loggingIn,
    otpSent,
    user,
    users,
  };
}

export default connect(mapStateToProps)(Login);
