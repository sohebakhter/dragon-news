import React from "react";
import Header from "../Components/Header";
import { Outlet } from "react-router";
import MarqueeCom from "../Components/MarqueeCom";
import Navbar from "../Components/Navbar";
import LeftAside from "../Components/LeftAside";
import RightAside from "../Components/RightAside";

const MainLayout = () => {
  return (
    <div>
      <div className="">
        <Header></Header>
        <section className="w-11/12 mx-auto">
          <MarqueeCom></MarqueeCom>
        </section>
        <section className="w-11/12 mx-auto mt-10">
          <Navbar></Navbar>
        </section>
      </div>
      <main className="main-layout w-11/12 mx-auto grid grid-cols-12 mt-10 gap-5">
        <section className="col-span-3">
          <LeftAside></LeftAside>
        </section>
        <section className="col-span-6">
          <Outlet></Outlet>
        </section>
        <section className="col-span-3">
          <RightAside></RightAside>
        </section>
      </main>
    </div>
  );
};

export default MainLayout;
