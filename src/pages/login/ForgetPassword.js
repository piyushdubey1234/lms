import React, { Component } from "react";
import { AiOutlineFileText } from "react-icons/ai";
import { withRouter } from "react-router-dom";

class ForgotPassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      identifier: "",
      error: "",
    };
  }

  handleChange = (e) => {
    this.setState({ identifier: e.target.value, error: "" });
  };

  handleSendOtp = (e) => {
    e.preventDefault();

    const { identifier } = this.state;
    if (!identifier) {
      this.setState({ error: "Please enter Email or Phone Number" });
      return;
    }

    // Here OTP send logic will go (API call)
    alert("OTP Sent to " + identifier);

    // Navigate to Verify OTP page
    this.props.history.push({
      pathname: "/verify-otp",
      state: { identifier }
    });
  };

  render() {
    return (
      <div className="flex min-h-screen bg-[#f9f9ff] items-center justify-center">
        <div className="flex w-full max-w-6xl justify-between px-6">
          {/* Left */}
          <div className="w-1/2 flex items-center justify-center">
            <div className="w-full h-full max-w-md p-8 rounded-xl text-center">
              <AiOutlineFileText className="text-blue-700 text-5xl mb-4 mx-auto" />
              <h1 className="text-2xl font-bold text-blue-700 mb-2">LMS DASHBOARD</h1>
              <p className="text-lg text-black font-medium max-w-sm mx-auto">
                Quick & Easy Online Accounting and Billing Software!
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="w-1/2 flex items-center justify-center">
            <div className="w-full max-w-md p-8 rounded-xl bg-white shadow-lg">
              <h2 className="text-xl font-bold text-[#002D74] mb-4 text-center">Forgot Password</h2>

              <form onSubmit={this.handleSendOtp} className="space-y-4">
                <label className="text-sm font-medium">Email Or Phone Number</label>
                <input
                  type="text"
                  value={this.state.identifier}
                  onChange={this.handleChange}
                  placeholder="Email Or Phone Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                />
                {this.state.error && (
                  <span className="text-red-500 text-sm">{this.state.error}</span>
                )}

                <button
                  type="submit"
                  className="w-full py-2 bg-[#002D74] text-white font-semibold rounded hover:bg-blue-800 transition duration-300"
                >
                  Send OTP
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(ForgotPassword);
