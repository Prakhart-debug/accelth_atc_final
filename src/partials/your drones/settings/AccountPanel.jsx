import React, { useState } from "react";

import Image from "../../../images/user-avatar-80.png";

function AccountPanel() {
  const [sync, setSync] = useState(false);

  return (
    <div className="grow">
      {/* Panel body */}
      <div className="p-6 space-y-6">
        <h2 className="text-xl text-decoration-line: underline text-slate-800 font-semibold mb-5">Preferences</h2>
        
         <span className="text-black ml-0 mr-5">Units</span>
         <span className="text-black ml-12">Metre</span>
        <br></br>
        <span className="text-black ml-0 mr-5">Map</span>
         <span className="text-black ml-12">Satellite</span>
         
       </div>

       <div className="p-6 space-y-6">
        <h2 className="text-xl text-decoration-line: underline text-slate-800 font-semibold mb-5">Drone Controls</h2>
        
         <span className="text-black text-sm ml-0 mr-5">Flight Speed</span>
         <span className="text-black text-sm ml-8">10m/s</span>
        <br></br>
        <span className="text-black text-sm ml-0 mr-5">Flight Altitude</span>
         <span className="text-black text-sm ml-7">30m</span>
        <br></br>
        <span className="text-black text-sm ml-0 mr-2">Vertical Speed</span>
         <span className="text-black text-sm ml-8">10m/s</span>
        <br></br>
        <span className="text-black text-sm mr-1">Horizontal Speed</span>
         <span className="text-black text-sm ml-4">10m/s</span>
        
         
       </div>
    </div>
  
  );
}

export default AccountPanel;