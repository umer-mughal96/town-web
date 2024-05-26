import React from "react";
import { useSelector } from "react-redux";
import { Route, Redirect } from "react-router-dom";
import { getAccount } from "../store/selectors/auth.selector";

const PrivateRoute = ({ component: Component, isAuthenticated, ...rest }) => {
  const user = useSelector(getAccount);

  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
};

export default PrivateRoute;
