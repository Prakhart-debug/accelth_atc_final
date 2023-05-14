import React from "react";
import "../../css/maps.css";
import { GoogleMap, LoadScript } from "@react-google-maps/api";
import SettingsModal from "./SettingsModal";
import AddDroneModal from "./AddDroneModal";

function YourDronesRight({
  profileSidebarOpen,
  setProfileSidebarOpen,
  settingsModalOpen,
  setSettingsModalOpen,
  adddroneModalOpen,
  setAddDroneModalOpen,
}) {
  return (
    <div
      className={`grow flex flex-col md:translate-x-0 transition-transform duration-300 ease-in-out ${
        profileSidebarOpen ? "translate-x-1/3" : "translate-x-0"
      }`}
    >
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
        <SettingsModal
          settingsModalOpen={settingsModalOpen}
          setSettingsModalOpen={setSettingsModalOpen}
        />
        <AddDroneModal
          adddroneModalOpen={adddroneModalOpen}
          setAddDroneModalOpen={setAddDroneModalOpen}
        />
        {/* </div> */}
      </main>
    </div>
  );
}

export default YourDronesRight;
