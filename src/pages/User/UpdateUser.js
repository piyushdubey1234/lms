import React, { Component } from 'react';
import { connect } from 'react-redux';
import { userActions, membershipActions, trainerActions, salesActions, bannerActions } from '../../_actions';
import LoadingOverlay from 'react-loading-overlay';
import { CgLogIn } from 'react-icons/cg';
import 'react-confirm-alert/src/react-confirm-alert.css';
import './style.css'

class Quote extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fieldsUserUpdate: {},
      errorsUpdateQuote: {
        content: [""],
      },
      offset: 0,
      size: 10,
      pageNo: 1,
      keyWord: '',

    }
  }
  componentDidMount() {
    let data = {
      "id": this.props.match.params.id,
    }
    console.log('datadatadatadatadatadatadatadatadata', data);
    this.props.dispatch(userActions.getUserListByUserId(data));
    this.props.dispatch(membershipActions.getAllMemberShip(data));
    this.props.dispatch(trainerActions.getAllTrainer(data));
    this.props.dispatch(salesActions.getAllSales(data));
    this.props.dispatch(bannerActions.getAllPtPackage(data));
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    console.log("nextProps.users.addUserSuccess", nextProps.users.addUserSuccess);
    if (nextProps.users.addUserSuccess) {
      return {
        ...nextProps,
        fieldsUserUpdate: nextProps.users && nextProps.users.getUserListByUserId ? nextProps.users.getUserListByUserId : null
      }
    } else {
      return {
        ...nextProps,

      }
    }
  }




  inputAddUserChange = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    let fieldsUserUpdate = this.state.fieldsUserUpdate;
    let errorsUpdateQuote = this.state.errorsUpdateQuote;
    fieldsUserUpdate[name] = value;
    errorsUpdateQuote[name] = "";
    this.setState({ fieldsUserUpdate, errorsUpdateQuote });
  }

  updateUserSubmit = () => {
    let { users } = this.props;
    let { filesDetails } = users;

    if (this.handleValidationUpdateUser()) {
      let reqData = {
        "id": this.props.match.params.id,
        "fullName": this.state.fieldsUserUpdate.fullName,
        "email": this.state.fieldsUserUpdate.email,
        "mobile": this.state.fieldsUserUpdate.mobile,
        "age": this.state.fieldsUserUpdate.age,
        "dOB": this.state.fieldsUserUpdate.dOB,
        "membershipAmont": this.state.fieldsUserUpdate.membershipAmont,
        "membershipMonth": this.state.fieldsUserUpdate.membershipMonth,
        "personalTrainer": this.state.fieldsUserUpdate.personalTrainer,
        "description": this.state.fieldsUserUpdate.description,
        "ptAmount": this.state.fieldsUserUpdate.ptAmount,
        "gender": this.state.fieldsUserUpdate.gender,
        "salesPersonName": this.state.fieldsUserUpdate.salesPersonName,
        "State": this.state.fieldsUserUpdate.State,
        "city": this.state.fieldsUserUpdate.city,
        "adress": this.state.fieldsUserUpdate.adress,
        "pin": this.state.fieldsUserUpdate.pin,
        "height": this.state.fieldsUserUpdate.height,
        "weight": this.state.fieldsUserUpdate.weight,
        "alternateContactNo": this.state.fieldsUserUpdate.alternateContactNo,
        "emergencyContactNo": this.state.fieldsUserUpdate.emergencyContactNo,
        "relationEmergencyContactNo": this.state.fieldsUserUpdate.relationEmergencyContactNo,
        "image": this.state && this.state.imageName ? this.state.imageName : this.state.fieldsUserUpdate.image,
      }
      let paginationData = {
        "keyWord": this.state.keyWord,
        "pageNo": this.state.pageNo,
        "size": this.state.size
      }

      this.props.dispatch(userActions.updateUser(reqData, paginationData, this.props));
    }

  }

  handleFile = (event) => {

    this.setState({ selectedFile: event.target.files[0] });
    if (event.target.files[0]) {
      this.setState({ selectedFile: null });
      this.props.dispatch(userActions.uploadImage(event.target.files[event.target.files.length - 1]));

    }
    else {
      // console.log("No File To Upload!")
    }

  }

  handleValidationUpdateUser = () => {
    let fieldsUserUpdate = this.state.fieldsUserUpdate;
    let errorsUpdateQuote = {};
    let formIsValid = true;

    //name
    if (!fieldsUserUpdate["fullName"] || fieldsUserUpdate["fullName"] === "") {
      formIsValid = false;
      errorsUpdateQuote["fullName"] = "Cannot be empty";
    }
    //Email
    if (!fieldsUserUpdate["email"] || fieldsUserUpdate["email"] === "") {
      formIsValid = false;
      errorsUpdateQuote["email"] = "Please Enter Email Address";
    }
    if (typeof fieldsUserUpdate["email"] !== "undefined" && fieldsUserUpdate["email"] !== "") {
      let lastAtPos = fieldsUserUpdate["email"].lastIndexOf('@');
      let lastDotPos = fieldsUserUpdate["email"].lastIndexOf('.');

      if (!(lastAtPos < lastDotPos && lastAtPos > 0 && fieldsUserUpdate["email"].indexOf('@@') === -1 && lastDotPos > 2 && (fieldsUserUpdate["email"].length - lastDotPos) > 2)) {
        formIsValid = false;
        errorsUpdateQuote["email"] = "Enter valid email!";
      }
    }
    //phoneNumber
    if (!fieldsUserUpdate["mobile"] || fieldsUserUpdate["mobile"] === "") {
      formIsValid = false;
      errorsUpdateQuote["mobile"] = "Cannot be empty";
    }
    //gender
    if (!fieldsUserUpdate["gender"] || fieldsUserUpdate["gender"] === "") {
      formIsValid = false;
      errorsUpdateQuote["gender"] = "Cannot be empty";
    }
    // if (!fieldsUserUpdate["confirmPassword"] || fieldsUserUpdate["confirmPassword"] === "") {
    //   formIsValid = false;
    //   errorsUpdateQuote["confirmPassword"] = "Cannot be empty";
    // }
    // if (!fieldsUserUpdate["password"] || fieldsUserUpdate["password"] === "") {
    //   formIsValid = false;
    //   errorsUpdateQuote["password"] = "Cannot be empty";
    // }
    //age
    if (!fieldsUserUpdate["age"] || fieldsUserUpdate["age"] === "") {
      formIsValid = false;
      errorsUpdateQuote["age"] = "Cannot be empty";
    }
    //country
    if (!fieldsUserUpdate["city"] || fieldsUserUpdate["city"] === "") {
      formIsValid = false;
      errorsUpdateQuote["city"] = "Cannot be empty";
    }
    console.log("errorsUpdateQuoteerrorsUpdateQuoteerrorsUpdateQuote", errorsUpdateQuote);
    this.setState({ errorsUpdateQuote: errorsUpdateQuote });
    return formIsValid;
  }



  render() {

    let { users, membership, trainer, sales, banner } = this.props;
    let { filesDetails, loading } = users;
    let { getAllMemberShip } = membership;
    let { getAllSales } = sales;
    let { getAllTrainer } = trainer;
    let { allPackage } = banner;
    console.log("getAllSalesgetAllSalesgetAllSales", getAllSales);
    console.log("this.state.fieldsUserUpdate", this.state.fieldsUserUpdate);

    return (

      <>
        <div>
          <LoadingOverlay
            active={loading}
            className="temp001"
            spinner
            text='Please wait...' />
        </div>

        <section className="relative overflow-y-auto text-gray-600 bg-white body-font">
          <div className="p-6">
            <div className="flex flex-col w-full px-4 py-3 text-left bg-gray-100 bg-opacity-50 border border-gray-300 rounded-md">
              <h1 className="text-2xl font-medium text-indigo-600 sm:text-3xl title-font">Edit User</h1>
            </div>
            <div className="w-full py-6">
              {/* <div className='flex -m-2 space-x-2'>
                
              </div> */}

              <div className="grid flex-wrap grid-cols-1 xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                <div className="w-full p-2 ">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Name
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["fullName"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="fullName" name="fullName" placeholder="Full Name" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.fullName ? this.state.fieldsUserUpdate.fullName : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["fullName"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["fullName"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Date of Birth
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["dOB"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="dOB" name="dOB" placeholder="Date of birth" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.dOB ? this.state.fieldsUserUpdate.dOB : ''} type="date" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["dOB"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["dOB"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Email
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["email"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="email" name="email" placeholder="example@gmail.com" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.email ? this.state.fieldsUserUpdate.email : ''} type="email" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["email"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["email"]}
                      </div>
                      : null}
                  </div>
                </div>

                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Mobile No.
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["mobile"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="mobile" name="mobile" placeholder="Enter your mobile no." value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.mobile ? this.state.fieldsUserUpdate.mobile : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["mobile"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["mobile"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Alternate Mobile No.
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["alternateContactNo"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="alternateContactNo" name="alternateContactNo" placeholder="Alternate Contact No." value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.alternateContactNo ? this.state.fieldsUserUpdate.alternateContactNo : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["alternateContactNo"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["alternateContactNo"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Emergency Contact No
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["emergencyContactNo"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="emergencyContactNo" name="emergencyContactNo" placeholder="Contact No" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.emergencyContactNo ? this.state.fieldsUserUpdate.emergencyContactNo : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["emergencyContactNo"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["emergencyContactNo"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Relation Name of Emergency Contact
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["relationEmergencyContactNo"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="relationEmergencyContactNo" name="relationEmergencyContactNo" placeholder="Relation name" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.relationEmergencyContactNo ? this.state.fieldsUserUpdate.relationEmergencyContactNo : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["relationEmergencyContactNo"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["relationEmergencyContactNo"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Age
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["age"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="age" name="age" placeholder="Enter your age" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.age ? this.state.fieldsUserUpdate.age : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["age"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["age"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Height
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["height"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="height" name="height" placeholder="Height" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.height ? this.state.fieldsUserUpdate.height : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["height"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["height"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Weight
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["weight"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="weight" name="weight" placeholder="weight" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.weight ? this.state.fieldsUserUpdate.weight : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["weight"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["weight"]}
                      </div>
                      : null}
                  </div>
                </div>

                <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Gender</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="gender"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.gender ? this.state.fieldsUserUpdate.gender : ''}
                      name="gender">

                      <option value="">Please choose&hellip;</option>
                      <option value="MALE">MALE</option>
                      <option value="FEMALE">FEMALE</option>
                      <option value="OTHER">OTHER</option>
                    </select>
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Membership Package</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="membershipMonth"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.membershipMonth ? this.state.fieldsUserUpdate.membershipMonth : ''}
                      name="membershipMonth">

                      <option value="">Please Choose Package&hellip;</option>

                      {
                        getAllMemberShip && getAllMemberShip && getAllMemberShip.length > 0 ?
                          getAllMemberShip.map((element, index) => (

                            <option key={index} value={element && element.id ? element.id : null} >month = {element && element.month
                              ? element.month
                              : null} </option>
                          )) : null
                      }

                    </select>
                  </div>
                </div>
                {/* <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Membership Amount</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="membershipAmont"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.membershipAmont ? this.state.fieldsUserUpdate.membershipAmont : ''}
                      name="membershipAmont">

                      <option value="">Please choose&hellip;</option>

                      {
                        getAllMemberShip && getAllMemberShip && getAllMemberShip.length > 0 ?
                          getAllMemberShip.map((element, index) => (

                            <option key={index} value={element && element.id ? element.id : null} >{element && element.amount
                              ? element.amount
                              : null} </option>
                          )) : null
                      }

                    </select>
                  </div>
                </div> */}
                <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Personal Trainer Name</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="personalTrainer"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.personalTrainer ? this.state.fieldsUserUpdate.personalTrainer : ''}
                      name="personalTrainer">

                      <option value="">Please choose&hellip;</option>

                      {
                        getAllTrainer && getAllTrainer && getAllTrainer.length > 0 ?
                          getAllTrainer.map((element, index) => (

                            <option key={index} value={element && element.id ? element.id : null} >{element && element.trainerName
                              ? element.trainerName
                              : null} </option>
                          )) : null
                      }

                    </select>
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>PT Package</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="ptAmount"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.ptAmount ? this.state.fieldsUserUpdate.ptAmount : ''}
                      name="ptAmount">
                      <option value="">Please choose&hellip;</option>
                      {
                        allPackage && allPackage && allPackage.length > 0 ?
                          allPackage.map((element, index) => (

                            <option key={index} value={element && element.id ? element.id : null} >Amount={element && element.amount
                              ? element.amount
                              : null},  Session Time={element && element.session
                                ? element.session
                                : null} </option>
                          )) : null
                      }
                    </select>
                    {/* <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsQuote && !this.state.errorsQuote["ptAmount"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="ptAmount" name="ptAmount" placeholder="Persanol Trainer Amount" value={this.state.fieldsQuote && this.state.fieldsQuote.ptAmount ? this.state.fieldsQuote.ptAmount : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsQuote && this.state.errorsQuote["ptAmount"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsQuote["ptAmount"]}
                      </div>
                      : null} */}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label for="frm-whatever" className='text-sm leading-7 text-gray-600'>Sales Person Name</label>
                    <select className="w-full bg-gray-100  rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 p-2.5 focus:ring-indigo-200 text-base outline-none text-gray-700  leading-8 transition-colors duration-200 ease-in-out" onChange={this.inputAddUserChange}
                      id="salesPersonName"
                      value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.salesPersonName ? this.state.fieldsUserUpdate.salesPersonName : ''}
                      name="salesPersonName">

                      <option value="">Please choose&hellip;</option>

                      {
                        getAllSales && getAllSales && getAllSales.length > 0 ?
                          getAllSales.map((element, index) => (

                            <option key={index} value={element && element.id ? element.id : null} >{element && element.fullName
                              ? element.fullName
                              : null} </option>
                          )) : null
                      }

                    </select>
                  </div>
                </div>

                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      State
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["State"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="State" name="State" placeholder="State" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.State ? this.state.fieldsUserUpdate.State : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["State"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["State"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      City
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["city"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="city" name="city" placeholder="city" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.city ? this.state.fieldsUserUpdate.city : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["city"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["city"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Pin
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["pin"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="pin" name="pin" placeholder="pin" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.pin ? this.state.fieldsUserUpdate.pin : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["pin"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["pin"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Address
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out  ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["adress"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="adress" name="adress" placeholder="B-1040 , Loren City , Alicant" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.adress ? this.state.fieldsUserUpdate.adress : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["adress"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["adress"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Special Medical Condition
                    </label>
                    <textarea rows="3" className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["description"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="description" name="description" placeholder="medical condition " value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.description ? this.state.fieldsUserUpdate.description : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["description"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["description"]}
                      </div>
                      : null}
                  </div>
                </div>
                {/* <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Password
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["password"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="password" name="password" placeholder="password" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.password ? this.state.fieldsUserUpdate.password : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["password"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["password"]}
                      </div>
                      : null}
                  </div>
                </div>
                <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Confirm Password
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["confirmPassword"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="confirmPassword" name="confirmPassword" placeholder="Confirm Password" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.confirmPassword ? this.state.fieldsUserUpdate.confirmPassword : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["confirmPassword"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["confirmPassword"]}
                      </div>
                      : null}
                  </div>
                </div> */}

                {/* <div className="w-full p-2">
                  <div className="relative">
                    <label htmlFor="name" className="text-sm leading-7 text-gray-600">
                      Device Id
                    </label>
                    <input className={`w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out   ${this.state.errorsUpdateQuote && !this.state.errorsUpdateQuote["deviceId"] ? "border  placeholder-gray-500" : "border border-red-500 "}`}
                      id="deviceId" name="deviceId" placeholder="deviceId" value={this.state.fieldsUserUpdate && this.state.fieldsUserUpdate.deviceId ? this.state.fieldsUserUpdate.deviceId : ''} type="text" onChange={this.inputAddUserChange} />
                    {this.state.errorsUpdateQuote && this.state.errorsUpdateQuote["deviceId"] ?
                      <div className="text-xs text-red-500 invalid-feedback">
                        {this.state.errorsUpdateQuote["deviceId"]}
                      </div>
                      : null}
                  </div>
                </div> */}
              </div>


              <div class="flex pt-4">
                {
                  filesDetails && filesDetails.imageURL ?
                    <>
                      <div className='px-5 pt-3 '>
                        <img className="object-cover w-20 h-20 rounded-full" src={filesDetails && filesDetails.imageURL ? filesDetails.imageURL : null} alt="not found" />
                      </div>
                    </> :
                    <>
                      <div className='px-5 pt-3'>
                        <img className="object-cover w-20 h-20 rounded-sm" src="/dist/img/profile.png" alt="not found" />
                      </div>
                    </>
                }
                <div class="overflow-hidden relative w-64 mt-4 rounded-lg">
                  <label class="bg-indigo-500 hover:bg-indigo-600 mt-3 border rounded-lg cursor-pointer text-white font-bold py-2 px-4 w-full inline-flex items-center">
                    <svg fill="#FFF" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0h24v24H0z" fill="none" />
                      <path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z" />
                    </svg>
                    <span class="ml-2">Upload Profile</span>
                    <input onChange={this.handleFile} id="image" name="image" type="file" class="cursor-pointer absolute block py-2 px-4 w-full opacity-0" accept="image/*" />
                  </label>
                </div>
              </div>


              <div className="flex justify-center py-0 mt-8 space-x-4">
                <button className="bg-indigo-500 transition duration-150 w-56 text-center text-white text-[20px] px-7 py-2 rounded-[.25rem] flex items-center justify-center hover:bg-indigo-600" type="button" onClick={this.updateUserSubmit}>Submit<CgLogIn size={22} className="ml-2" /></button>
              </div>

            </div>
          </div>
        </section>




      </>

    );
  }
}
function mapStateToProps(state) {
  const { users, membership, trainer, sales, banner } = state;
  return {
    users, membership, trainer, sales, banner
  };
}
export default connect(mapStateToProps)(Quote);