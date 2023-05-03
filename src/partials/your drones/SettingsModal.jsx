// import React, { useState } from "react";
// import ModalAction from "../../components/ModalAction";

// function SettingsModal({ settingsModalOpen, setSettingsModalOpen }) {
//   return (
//     <section className="bg-white">
//       <div className="m-1.5">
//         {/* Start */}

//         <ModalAction
//           id="integration-modal"
//           modalOpen={settingsModalOpen}
//           setModalOpen={setSettingsModalOpen}
//         >
//           {/* Modal header */}
//           <div className="mb-5 text-center">
//             {/* Icons */}
//             <div className="inline-flex items-center justify-center space-x-3 mb-4">
//               {/* Mosaic logo */}
//               <svg width="48" height="48" viewBox="0 0 32 32">
//                 <defs>
//                   <linearGradient
//                     x1="28.538%"
//                     y1="20.229%"
//                     x2="100%"
//                     y2="108.156%"
//                     id="nl-a"
//                   >
//                     <stop stopColor="#A5B4FC" stopOpacity="0" offset="0%" />
//                     <stop stopColor="#A5B4FC" offset="100%" />
//                   </linearGradient>
//                   <linearGradient
//                     x1="88.638%"
//                     y1="29.267%"
//                     x2="22.42%"
//                     y2="100%"
//                     id="nl-b"
//                   >
//                     <stop stopColor="#38BDF8" stopOpacity="0" offset="0%" />
//                     <stop stopColor="#38BDF8" offset="100%" />
//                   </linearGradient>
//                 </defs>
//                 <rect fill="#6366F1" width="32" height="32" rx="16" />
//                 <path
//                   d="M18.277.16C26.035 1.267 32 7.938 32 16c0 8.837-7.163 16-16 16a15.937 15.937 0 01-10.426-3.863L18.277.161z"
//                   fill="#4F46E5"
//                 />
//                 <path
//                   d="M7.404 2.503l18.339 26.19A15.93 15.93 0 0116 32C7.163 32 0 24.837 0 16 0 10.327 2.952 5.344 7.404 2.503z"
//                   fill="url(#nl-a)"
//                 />
//                 <path
//                   d="M2.223 24.14L29.777 7.86A15.926 15.926 0 0132 16c0 8.837-7.163 16-16 16-5.864 0-10.991-3.154-13.777-7.86z"
//                   fill="url(#nl-b)"
//                 />
//               </svg>
//               {/* Arrows */}
//               <svg
//                 className="h-4 w-4 fill-current text-slate-400"
//                 viewBox="0 0 16 16"
//               >
//                 <path d="M5 3V0L0 4l5 4V5h8a1 1 0 000-2H5zM11 11H3a1 1 0 000 2h8v3l5-4-5-4v3z" />
//               </svg>
//               {/* logo */}
//               <svg width="48" height="48" viewBox="0 0 48 48">
//                 <rect fill="#E0E7FF" width="48" height="48" rx="24" />
//                 <path
//                   d="M34 24c0-1.38-1.126-2.5-2.515-2.5A2.507 2.507 0 0028.97 24c0 1.38 1.126 2.5 2.515 2.5A2.507 2.507 0 0034 24"
//                   fill="#34D399"
//                 />
//                 <path
//                   d="M31.112 31.07a10.024 10.024 0 01-4.582 2.615c-.8.205-1.64.315-2.506.315a10.007 10.007 0 01-7.553-3.426A9.943 9.943 0 0114 24c0-2.517.932-4.816 2.471-6.574A10.007 10.007 0 0124.024 14a10.024 10.024 0 017.088 2.93l-3.544 3.535A5.003 5.003 0 0024.024 19a5.006 5.006 0 00-5.012 5l.001.13A5.007 5.007 0 0024.024 29c1.384 0 2.637-.56 3.544-1.465l3.544 3.536z"
//                   fill="#6366F1"
//                 />
//               </svg>
//             </div>
//             <div className="text-lg font-semibold text-slate-800">
//               Connect Mosaic with your account
//             </div>
//           </div>
//           {/* Modal content */}
//           <div className="text-sm mb-5">
//             <div className="font-medium text-slate-800 mb-3">
//               Mosaic would like to:
//             </div>
//             <ul className="space-y-2 mb-5">
//               <li className="flex items-center">
//                 <svg
//                   className="w-3 h-3 shrink-0 fill-current text-emerald-500 mr-2"
//                   viewBox="0 0 12 12"
//                 >
//                   <path d="M10.28 1.28L3.989 7.575 1.695 5.28A1 1 0 00.28 6.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 1.28z" />
//                 </svg>
//                 <div>Lorem ipsum dolor sit amet</div>
//               </li>
//               <li className="flex items-center">
//                 <svg
//                   className="w-3 h-3 shrink-0 fill-current text-emerald-500 mr-2"
//                   viewBox="0 0 12 12"
//                 >
//                   <path d="M10.28 1.28L3.989 7.575 1.695 5.28A1 1 0 00.28 6.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 1.28z" />
//                 </svg>
//                 <div>Semper eget duis at tellus at urna</div>
//               </li>
//               <li className="flex items-center">
//                 <svg
//                   className="w-3 h-3 shrink-0 fill-current text-emerald-500 mr-2"
//                   viewBox="0 0 12 12"
//                 >
//                   <path d="M10.28 1.28L3.989 7.575 1.695 5.28A1 1 0 00.28 6.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 1.28z" />
//                 </svg>
//                 <div>Lorem ipsum dolor sit amet</div>
//               </li>
//               <li className="flex items-center">
//                 <svg
//                   className="w-3 h-3 shrink-0 fill-current text-emerald-500 mr-2"
//                   viewBox="0 0 12 12"
//                 >
//                   <path d="M10.28 1.28L3.989 7.575 1.695 5.28A1 1 0 00.28 6.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 1.28z" />
//                 </svg>
//                 <div>Suspendisse faucibus interdum</div>
//               </li>
//             </ul>
//             <div className="text-xs text-slate-500">
//               By clicking on Allow access, you authorize Mosaic to use your
//               information in accordance with its{" "}
//               <a className="text-indigo-500 hover:text-indigo-600" href="#0">
//                 Privacy Policy
//               </a>
//               . You can stop it at any time on the integrations page of your
//               Mosaic account.
//             </div>
//           </div>
//           {/* Modal footer */}
//           <div className="flex flex-wrap justify-end space-x-2">
//             <button
//               className="btn-sm border-slate-200 hover:border-slate-300 text-slate-600"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setSettingsModalOpen(false);
//               }}
//             >
//               Cancel
//             </button>
//             <button className="btn-sm bg-indigo-500 hover:bg-indigo-600 text-white">
//               Allow Access
//             </button>
//           </div>
//         </ModalAction>
//         {/* End */}
//       </div>
//     </section>
//   );
// }

// export default SettingsModal;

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

export default SettingsModal;
