import React from "react";
import { NavLink } from "react-router";
import user from "../assets/user.png";
const Navbar = () => {
  return (
    <div className="flex justify-between">
      <div className="nav_first"></div>
      <div className="nav_center text-gray-500 space-x-3">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="nav_last flex gap-2">
        <img src={user} alt="" />
        <button className="text-white text-xl bg-gray-700 px-8">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
<h1>im navbar</h1>;
