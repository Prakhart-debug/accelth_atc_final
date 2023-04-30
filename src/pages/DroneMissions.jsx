import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

import DroneMissionsRight from '../partials/drone missions/DroneMissionsRight';
import DroneMissionsLeft from '../partials/drone missions/DroneMissionsLeft';


function DroneMissions() {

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

            <DroneMissionsLeft/>
            <DroneMissionsRight />

          </div>
        </main>
      </div>
    </div>
  );
}

export default DroneMissions;