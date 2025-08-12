import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions } from '../_actions';
import LoadingOverlay from 'react-loading-overlay';
import { CgLogIn } from 'react-icons/cg';
import 'react-confirm-alert/src/react-confirm-alert.css';
 
class ChangePassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fieldsQuote: {},
      errorsQuote: {},
    };
  }
 
  inputAddUserChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    const fieldsQuote = { ...this.state.fieldsQuote, [name]: value };
    const errorsQuote = { ...this.state.errorsQuote, [name]: "" };
    this.setState({ fieldsQuote, errorsQuote });
  };
 
  submitChangePassword = () => {
    if (this.handleValidationAddUser()) {
      const reqData = {
        newpassword: this.state.fieldsQuote.newpassword,
        confirmnewpassword: this.state.fieldsQuote.confirmnewpassword,
        currentpassword: this.state.fieldsQuote.currentpassword,
      };
      this.props.dispatch(userActions.changePassword(reqData, this.props));
    }
  };
 
  handleValidationAddUser = () => {
    const { fieldsQuote } = this.state;
    let errorsQuote = {};
    let formIsValid = true;
 
    if (!fieldsQuote["currentpassword"] || fieldsQuote["currentpassword"].trim() === "") {
      formIsValid = false;
      errorsQuote["currentpassword"] = "Current Password cannot be empty";
    }
    if (!fieldsQuote["newpassword"] || fieldsQuote["newpassword"].trim() === "") {
      formIsValid = false;
      errorsQuote["newpassword"] = "New Password cannot be empty";
    }
    if (!fieldsQuote["confirmnewpassword"] || fieldsQuote["confirmnewpassword"].trim() === "") {
      formIsValid = false;
      errorsQuote["confirmnewpassword"] = "Confirm Password cannot be empty";
    }
    this.setState({ errorsQuote });
    return formIsValid;
  };
 
  render() {
    const { users } = this.props;
    const { loading } = users;
 
    return (
      <>
        {/* Loading Overlay */}
        <LoadingOverlay
          active={loading}
          spinner
          text="Please wait..."
          styles={{
            overlay: (base) => ({
              ...base,
              position: 'fixed', // lock overlay to screen
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 50,
            }),
          }}
        />
 
        {/* Fullscreen Centered Wrapper */}
        <div className="flex items-center justify-center h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
 
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
              Change Password
            </h1>
 
            {/* Form */}
            <div className="space-y-6">
              {/* Current Password */}
              <div>
                <label
                  htmlFor="currentpassword"
                  className="block mb-1 text-gray-700 font-semibold"
                >
                  Current Password
                </label>
                <input
                  type="password"
                  id="currentpassword"
                  name="currentpassword"
                  placeholder="Enter current password"
                  value={this.state.fieldsQuote.currentpassword || ""}
                  onChange={this.inputAddUserChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    this.state.errorsQuote["currentpassword"]
                      ? "border-red-500"
                      : "border-gray-300"
                  } focus:outline-none focus:ring-1 focus:ring-black`}
                />
                {this.state.errorsQuote["currentpassword"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {this.state.errorsQuote["currentpassword"]}
                  </p>
                )}
              </div>
 
              {/* New Password */}
              <div>
                <label
                  htmlFor="newpassword"
                  className="block mb-1 text-gray-700 font-semibold"
                >
                  New Password
                </label>
                <input
                  type="password"
                  id="newpassword"
                  name="newpassword"
                  placeholder="Enter new password"
                  value={this.state.fieldsQuote.newpassword || ""}
                  onChange={this.inputAddUserChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    this.state.errorsQuote["newpassword"]
                      ? "border-red-500"
                      : "border-gray-300"
                  } focus:outline-none focus:ring-1 focus:ring-black`}
                />
                {this.state.errorsQuote["newpassword"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {this.state.errorsQuote["newpassword"]}
                  </p>
                )}
              </div>
 
              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmnewpassword"
                  className="block mb-1 text-gray-700 font-semibold"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmnewpassword"
                  name="confirmnewpassword"
                  placeholder="Confirm new password"
                  value={this.state.fieldsQuote.confirmnewpassword || ""}
                  onChange={this.inputAddUserChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    this.state.errorsQuote["confirmnewpassword"]
                      ? "border-red-500"
                      : "border-gray-300"
                  } focus:outline-none focus:ring-1 focus:ring-black`}
                />
                {this.state.errorsQuote["confirmnewpassword"] && (
                  <p className="text-red-500 text-sm mt-1">
                    {this.state.errorsQuote["confirmnewpassword"]}
                  </p>
                )}
              </div>
 
              {/* Submit Button */}
              <div className="flex justify-center mt-6">
                <button
                  onClick={this.submitChangePassword}
                  type="button"
                   className="bg-[#0A22A8] text-white px-6 py-2 rounded hover:bg-blue-700 flex items-center"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
 
function mapStateToProps(state) {
  const { users } = state;
  return { users };
}
 
export default connect(mapStateToProps)(ChangePassword);
 
 