import React, { useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../partials/Sidebar";
import Header from "../partials/Header";
import SettingsModal from "../partials/your drones/SettingsModal";
import YourDronesLeft from "../partials/your drones/YourDronesLeft";
import YourDronesRight from "../partials/your drones/YourDronesRight";

function YourDrones() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [adddroneModalOpen, setAddDroneModalOpen] = useState(false);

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
            <YourDronesLeft
              settingsModalOpen={settingsModalOpen}
              setSettingsModalOpen={setSettingsModalOpen}

              adddroneModalOpen={adddroneModalOpen}
              setAddDroneModalOpen={setAddDroneModalOpen}              
            />
            <YourDronesRight
              settingsModalOpen={settingsModalOpen}
              setSettingsModalOpen={setSettingsModalOpen}

              adddroneModalOpen={adddroneModalOpen}
              setAddDroneModalOpen={setAddDroneModalOpen}
            />
            {/* <SettingsModal
              settingsModalOpen={settingsModalOpen}
              setSettingsModalOpen={setSettingsModalOpen}
            /> */}
          </div>
        </main>
      </div>
    </div>
  );
}

export default YourDrones;
