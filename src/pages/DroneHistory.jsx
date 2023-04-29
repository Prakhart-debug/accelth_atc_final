import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

import DroneHistoryLeft from '../partials/dronehistory/DroneHistoryLeft';
import DroneHistoryRight from '../partials/dronehistory/DroneHistoryRight';

function DroneHistory() {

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
          <div className="relative flex">

            <DroneHistoryLeft/>
            <DroneHistoryRight/>

          </div>
        </main>
      </div>
    </div>
  );
}

export default DroneHistory;