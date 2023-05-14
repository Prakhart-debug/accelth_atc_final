import React, { useState } from "react";

import Sidebar from "../partials/Sidebar";
import Header from "../partials/Header";
import WelcomeBanner from "../partials/dashboard/WelcomeBanner";
import DashboardAvatars from "../partials/dashboard/DashboardAvatars";
import FilterButton from "../components/DropdownFilter";
import Datepicker from "../components/Datepicker";
import DashboardCard01 from "../partials/dashboard/DroneImg";
import DashboardCard02 from "../partials/dashboard/DashboardCard02";
import DashboardCard03 from "../partials/dashboard/DashboardCard03";
import DashboardCard04 from "../partials/dashboard/DashboardCard04";
import DashboardCard05 from "../partials/dashboard/DashboardCard05";
import DashboardCard06 from "../partials/dashboard/DashboardCard06";
import DashboardCard07 from "../partials/dashboard/DashboardCard07";
import DashboardCard08 from "../partials/dashboard/DashboardCard08";
import DashboardCard09 from "../partials/dashboard/DashboardCard09";
import DashboardCard10 from "../partials/dashboard/DashboardCard10";
import DashboardCard11 from "../partials/dashboard/DashboardCard11";

function ATCDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Content area */}
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        {/*  Site header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main>
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto bg-[#1c1b1f]">
            {/* Welcome banner */}
            <WelcomeBanner />

            {/* Dashboard actions */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8 ">
              {/* Left: Avatars */}
              {/* <DashboardAvatars /> */}

              {/* Right: Actions */}
              <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                {/* Filter button */}
                <FilterButton align="left" className=" bg-[#00ffff]" />
                {/* Datepicker built with flatpickr */}
                {/* <Datepicker align="right" /> */}
                {/* Add view button */}
                <button className="btn bg-[#00ffff] hover:bg-[#04bdbd] text-white">
                  <svg
                    className="w-4 h-4 fill-current text-black opacity-50 shrink-0"
                    viewBox="0 0 16 16"
                  >
                    <path d="M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z" />
                  </svg>
                  <span className="hidden text-black xs:block ml-2">Add Drone Feed</span>
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-12 gap-4">
              {/* Line chart (AirBound Plus) */}
              <DashboardCard01 />
              {/* Line chart (AirBound Advanced) */}
              <DashboardCard01 />
              {/* Line chart (AirBound Professional) */}
              <DashboardCard01 />
              {/* Bar chart (Direct vs Indirect) */}
              <DashboardCard01 />
              {/* Line chart (Real Time Value) */}
              <DashboardCard01 />
              {/* Doughnut chart (Top Countries) */}
              <DashboardCard01 />
              {/* Table (Top Channels) */}
              <DashboardCard01 />
              {/* Line chart (Sales Over Time) */}
              <DashboardCard01 />
              {/* Stacked bar chart (Sales VS Refunds) */}
              <DashboardCard01 />
              {/* Card (Recent Activity) */}
              {/* <DashboardCard10 /> */}
              {/* Card (Income/Expenses) */}
              {/* <DashboardCard11 /> */}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ATCDashboard;
