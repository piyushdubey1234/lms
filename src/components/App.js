import React from "react";
import { HashRouter, Route, Switch, Redirect } from "react-router-dom";
import {withRouter} from 'react-router';
import env from "@beam-australia/react-env";

import Layout from "./Layout";
import Error from "../pages/error";
import Login from "../pages/login";

import NetworkDetector from '../components/Hoc/NetworkDetector';
import signup from "../pages/signUp/signup";
import ForgetPassword from "../pages/login/ForgetPassword";
import VerifyOtp from "../pages/login/VerifyOtp";



 function App() {
  // global
  //var { isAuthenticated } = useUserState();
  console.log('env("API_HOST")______', env("secretKey"));

  return (
    <HashRouter>
      <Switch>
        <Route exact path="/" render={() => <Redirect to="/app/dashboard" />} />
        <Route
          exact
          path="/app"
          render={() => <Redirect to="/app/dashboard" />}
        />
        <PrivateRoute path="/app" component={withRouter(Layout)} />
        <PublicRoute path="/login" component={withRouter(Login)} />
        <PublicRoute path="/signup" component={withRouter(signup)} />
        <PublicRoute path="/forget-password" component={withRouter(ForgetPassword)} />
        <PublicRoute path="/verify-otp" component={withRouter(VerifyOtp)} />
        <Route component={Error} />
      </Switch>
    </HashRouter>
  );

  // #######################################################################

  function PrivateRoute({ component, ...rest }) {
    return (
      <Route
        {...rest}
        render={props =>
          localStorage.getItem('adminuser') ? (
          // true ? (
            React.createElement(component, props)
          ) : (
            <Redirect
              to={{
                pathname: "/login",
                state: {
                  from: props.location,
                },
              }}
            />
          )
        }
      />
    );
  }

  function PublicRoute({ component, ...rest }) {
    return (
      <Route
        {...rest}
        render={props =>
          false ? (
            <Redirect
              to={{
                pathname: "/",
              }}
            />
          ) : (
            React.createElement(component, props)
          )
        }
      />
    );
  }
}
export default NetworkDetector(App);