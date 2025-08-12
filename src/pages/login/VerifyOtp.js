import React, { Component } from "react";
import { AiOutlineFileText } from "react-icons/ai";

class VerifyOtp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      otp: Array(6).fill(""),
    };
  }

  handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (value.length <= 1) {
      const newOtp = [...this.state.otp];
      newOtp[index] = value;
      this.setState({ otp: newOtp }, () => {
        if (value && index < 5) {
          document.getElementById(`otp-${index + 1}`).focus();
        }
      });
    }
  };

  handleVerify = (e) => {
    e.preventDefault();
    const { otp } = this.state;
    const fullOtp = otp.join("");

    if (fullOtp.length !== 6) {
     // alert("Please enter complete OTP");
      return;
    }

    // Backend API verification logic here
    //alert("Verifying OTP: " + fullOtp);
  };

  render() {
    const { otp } = this.state;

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
              <h2 className="text-xl font-bold text-[#002D74] mb-4 text-center">Verify OTP</h2>

              <form onSubmit={this.handleVerify} className="space-y-4 text-center">
                <label className="text-sm font-medium block mb-2">Enter OTP</label>

                <div className="flex justify-center gap-2 mb-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => this.handleChange(e, index)}
                      className="w-12 h-12 text-center border border-gray-300 rounded text-lg"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-[#002D74] text-white font-semibold rounded hover:bg-blue-800 transition duration-300"
                >
                  Verify
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    );
  }
}

export default VerifyOtp;
