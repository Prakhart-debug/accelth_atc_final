import React, { useState } from "react";
import ModalAction from "../../components/ModalAction";
import SettingsSidebar from "./settings/SettingsSidebar";
import AccountPanel from "./settings/AccountPanel";

function SettingsModal({ settingsModalOpen, setSettingsModalOpen }) {
  const containerStyle = {
    width: "80%",
    maxWidth: "90%",
    margin: "0 auto",
  };
  return (
    <section className="bg-white">
      <div className="m-1.5">
        {/* Start */}

        <ModalAction
          id="integration-modal"
          modalOpen={settingsModalOpen}
          setModalOpen={setSettingsModalOpen}
          style={containerStyle}
        >
          <div className="bg-white shadow-lg rounded-sm mb-8">
            <div className="flex flex-col md:flex-row md:-mr-px">
              <SettingsSidebar />
              <AccountPanel />
              
            </div>
          </div>
          {/* Modal footer */}
        </ModalAction>
        {/* End */}
      </div>
    </section>
  );
}

export default SettingsModal;
