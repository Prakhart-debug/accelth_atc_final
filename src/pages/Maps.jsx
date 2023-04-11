import React, { useState } from "react";
import "../css/maps.css";
import { GoogleMap, LoadScript } from "@react-google-maps/api";

import Sidebar from "../partials/Sidebar";
import Header from "../partials/Header";
import FilterButton from "../components/DropdownFilter";
import WelcomeBanner from "../partials/dashboard/WelcomeBanner";

const containerStyle = {
  width: "400px",
  height: "400px",
};

// const center = {
//   lat: -3.745,
//   lng: -38.523
// };

function MyComponent() {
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
          {/* <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto"> */}
          {/* <WelcomeBanner /> */}

          {/* Dashboard actions */}

          <LoadScript googleMapsApiKey="AIzaSyA5F6RN_yrV5QH3UzsGCET4ORHNJEwPUBA">
            <GoogleMap
              zoom={15}
              center={{ lat: 13.3477, lng: 74.7929 }}
              mapContainerClassName="map-container"
            >
              <button className="btn bg-indigo-500 hover:bg-indigo-600 text-white">
                <svg
                  className="w-4 h-4 fill-current opacity-50 shrink-0"
                  viewBox="0 0 16 16"
                >
                  <path d="M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z" />
                </svg>
                <span className="hidden xs:block ml-2">Add Drone Feed</span>
              </button>
              {/* Child components, such as markers, info windows, etc. */}
            </GoogleMap>
          </LoadScript>
          {/* </div> */}
        </main>
      </div>
    </div>
  );
}

export default React.memo(MyComponent);
