import React from "react";
import ReduxProvider from "../redux/ReduxProvider";

const RouteLayout = ({ children }) => {
  return <ReduxProvider>{children}</ReduxProvider>;
};

export default RouteLayout;
