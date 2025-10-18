import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <img src={logo} alt="" />
      <p>Journalism Without Fear or Favour</p>
      <p className="text-lg font-medium text-gray-500">
        {format(new Date(), "EEEE, MMMM dd, yyyy")}
      </p>
    </div>
  );
};

export default Header;
