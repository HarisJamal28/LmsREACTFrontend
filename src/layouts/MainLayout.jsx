import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ContentArea from "../components/ContentArea";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-container">
        <Sidebar />
          <ContentArea />
      </div>
    </div>
  );
}