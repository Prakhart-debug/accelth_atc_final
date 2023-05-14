import React, { useState } from "react";
import { NavLink, useLocation } from 'react-router-dom';

function SettingsSidebar() {


  const [open, setOpen] = useState(false);
  
  

  return (
    <div className="flex flex-nowrap overflow-x-scroll no-scrollbar md:block md:overflow-auto px-3 py-6 border-b md:border-b-0 md:border-r border-slate-200 min-w-60 md:space-y-3">
      {/* Group 1 */}
      <div>
        <div className="text-xs font-semibold text-slate-400 uppercase mb-3">
          
        <button
              className="w-full l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <p className="text-white text-l mr-10">Drone 1</p>
              <svg
                className={`w-6 h-6 shrink-0 ml-8 -mr-5 fill-current text-slate-900 group-hover:text-slate-900 ml-3 ${
                  open && "rotate-180"
                }`}
                viewBox="0 0 32 32"
              >
                <path d="M16 20l-5.4-5.4 1.4-1.4 4 4 4-4 1.4 1.4z" />
              </svg>
            </button>
        </div>
        
        {/* <div className="flex flex-nowrap md:block mr-3 md:mr-0">
          
          <svg fill="#000000" width="14px" height="14px" viewBox="0 0 1920 1920" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M1703.534 960c0-41.788-3.84-84.48-11.633-127.172l210.184-182.174-199.454-340.856-265.186 88.433c-66.974-55.567-143.323-99.389-223.85-128.415L1158.932 0h-397.78L706.49 269.704c-81.43 29.138-156.423 72.282-223.962 128.414l-265.073-88.32L18 650.654l210.184 182.174C220.39 875.52 216.55 918.212 216.55 960s3.84 84.48 11.633 127.172L18 1269.346l199.454 340.856 265.186-88.433c66.974 55.567 143.322 99.389 223.85 128.415L761.152 1920h397.779l54.663-269.704c81.318-29.138 156.424-72.282 223.963-128.414l265.073 88.433 199.454-340.856-210.184-182.174c7.793-42.805 11.633-85.497 11.633-127.285m-743.492 395.294c-217.976 0-395.294-177.318-395.294-395.294 0-217.976 177.318-395.294 395.294-395.294 217.977 0 395.294 177.318 395.294 395.294 0 217.976-177.317 395.294-395.294 395.294" fill-rule="evenodd"></path> </g></svg>
          <div className="text-black">General</div>
          </div> */}

          <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg fill="#000000" width="19px" height="18px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M30.015 12.97l-2.567-0.569c-0.2-0.64-0.462-1.252-0.762-1.841l1.389-2.313c0.518-0.829 0.78-2.047 0-2.829l-1.415-1.414c-0.78-0.781-2.098-0.64-2.894-0.088l-2.251 1.434c-0.584-0.303-1.195-0.563-1.829-0.768l-0.576-2.598c-0.172-0.953-1.005-1.984-2.11-1.984h-2c-1.104 0-1.781 1.047-2 2l-0.642 2.567c-0.678 0.216-1.328 0.492-1.948 0.819l-2.308-1.47c-0.795-0.552-2.114-0.692-2.894 0.088l-1.415 1.414c-0.781 0.782-0.519 2 0 2.828l1.461 2.435c-0.274 0.552-0.517 1.123-0.705 1.72l-2.566 0.569c-0.953 0.171-1.984 1.005-1.984 2.109v2c0 1.105 1.047 1.782 2 2l2.598 0.649c0.179 0.551 0.404 1.080 0.658 1.593l-1.462 2.438c-0.518 0.828-0.78 2.047 0 2.828l1.415 1.414c0.78 0.782 2.098 0.64 2.894 0.089l2.313-1.474c0.623 0.329 1.277 0.608 1.96 0.823l0.64 2.559c0.219 0.953 0.896 2 2 2h2c1.105 0 1.938-1.032 2.11-1.985l0.577-2.604c0.628-0.203 1.23-0.459 1.808-0.758l2.256 1.438c0.796 0.552 2.114 0.692 2.895-0.089l1.415-1.414c0.78-0.782 0.518-2 0-2.828l-1.39-2.317c0.279-0.549 0.521-1.12 0.716-1.714l2.599-0.649c0.953-0.219 2-0.895 2-2v-2c0-1.104-1.031-1.938-1.985-2.11zM30.001 16.939c-0.085 0.061-0.245 0.145-0.448 0.192l-3.708 0.926-0.344 1.051c-0.155 0.474-0.356 0.954-0.597 1.428l-0.502 0.986 1.959 3.267c0.125 0.2 0.183 0.379 0.201 0.485l-1.316 1.314c-0.127-0.040-0.271-0.092-0.341-0.14l-3.292-2.099-1.023 0.529c-0.493 0.256-0.999 0.468-1.503 0.631l-1.090 0.352-0.824 3.723c-0.038 0.199-0.145 0.36-0.218 0.417h-1.8c-0.061-0.085-0.145-0.245-0.191-0.448l-0.921-3.681-1.066-0.338c-0.549-0.173-1.097-0.404-1.63-0.684l-1.028-0.543-3.293 2.099c-0.135 0.091-0.279 0.143-0.409 0.143l-1.311-1.276c0.018-0.104 0.072-0.274 0.181-0.449l2.045-3.408-0.487-0.98c-0.227-0.462-0.407-0.895-0.547-1.325l-0.343-1.052-3.671-0.918c-0.231-0.052-0.398-0.139-0.485-0.2v-1.86c0.001 0.001 0.002 0.001 0.005 0.001 0.034 0 0.198-0.117 0.335-0.142l3.772-0.835 0.346-1.103c0.141-0.449 0.333-0.917 0.588-1.43l0.487-0.98-2.024-3.373c-0.125-0.201-0.184-0.38-0.201-0.485l1.315-1.314c0.128 0.041 0.271 0.093 0.34 0.14l3.354 2.138 1.027-0.542c0.527-0.278 1.073-0.507 1.622-0.682l1.063-0.338 0.912-3.649c0.053-0.231 0.138-0.398 0.2-0.485h1.859c-0.014 0.020 0.115 0.195 0.142 0.339l0.84 3.794 1.089 0.352c0.511 0.165 1.023 0.38 1.523 0.639l1.023 0.532 3.224-2.053c0.135-0.092 0.279-0.143 0.409-0.143l1.313 1.276c-0.017 0.104-0.072 0.276-0.181 0.45l-1.98 3.296 0.505 0.988c0.273 0.533 0.48 1.033 0.635 1.529l0.346 1.104 3.697 0.82c0.224 0.041 0.398 0.171 0.434 0.241zM16.013 9.99c-3.321 0-6.023 2.697-6.023 6.010s2.702 6.010 6.023 6.010 6.023-2.697 6.023-6.009c0-3.313-2.702-6.010-6.023-6.010zM16 20c-2.205 0-4-1.794-4-4s1.794-4 4-4c2.206 0 4 1.794 4 4s-1.794 4-4 4z"></path> </g></svg>
                  <span className="text-black ml-3">General</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg width="19px" height="19px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M19 14C19 18 12 21 12 21C12 21 5 18 5 14V5C6.5 5.16667 10 5 12 3C14 5 17.5 5.16667 19 5V14Z" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path><path d="M12 9V12M12 15V12M12 12H15M12 12H9" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></g></svg>
                  <span className="text-black ml-3">Failsafe</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 3V21M3 12H21M19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12Z" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                  <span className="text-black ml-3">Precision Landing</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg fill="#000000" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 492.308 492.308" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M86.096,86.103L72.173,72.18C25.63,118.719,0,180.507,0,246.151c0,65.654,25.63,127.442,72.173,173.976l13.923-13.923 c-42.822-42.817-66.404-99.659-66.404-160.053C19.692,185.767,43.274,128.926,86.096,86.103z"></path> </g> </g> <g> <g> <path d="M420.135,72.18l-13.923,13.923c42.822,42.822,66.404,99.663,66.404,160.048c0,60.394-23.582,117.236-66.404,160.053 l13.923,13.923c46.543-46.534,72.173-108.322,72.173-173.976C492.308,180.507,466.678,118.719,420.135,72.18z"></path> </g> </g> <g> <g> <path d="M127.346,127.353l-13.923-13.923c-35.51,35.505-55.063,82.639-55.063,132.721c0,50.087,19.553,97.226,55.063,132.731 l13.923-13.923c-31.788-31.788-49.293-73.981-49.293-118.808C78.053,201.329,95.558,159.142,127.346,127.353z"></path> </g> </g> <g> <g> <path d="M378.885,113.43l-13.923,13.923c31.789,31.788,49.293,73.976,49.293,118.798c0,44.827-17.505,87.019-49.293,118.808 l13.923,13.923c35.51-35.505,55.063-82.644,55.063-132.731C433.947,196.07,414.394,148.935,378.885,113.43z"></path> </g> </g> <g> <g> <path d="M168.596,168.599l-13.923-13.923c-24.471,24.461-37.952,56.947-37.952,91.476c0,34.524,13.476,67.014,37.952,91.486 l13.923-13.923c-20.755-20.755-32.183-48.298-32.183-77.563C136.414,216.887,147.841,189.344,168.596,168.599z"></path> </g> </g> <g> <g> <path d="M337.635,154.676l-13.923,13.923c20.755,20.745,32.183,48.288,32.183,77.553c0,29.264-11.428,56.808-32.183,77.563 l13.923,13.923c24.476-24.471,37.952-56.962,37.952-91.486C375.587,211.623,362.106,179.137,337.635,154.676z"></path> </g> </g> <g> <g> <path d="M246.154,175.084c-39.188,0-71.072,31.885-71.072,71.072s31.885,71.072,71.072,71.072s71.072-31.885,71.072-71.072 S285.341,175.084,246.154,175.084z M246.154,297.536c-28.332,0-51.38-23.048-51.38-51.38c0-28.332,23.048-51.38,51.38-51.38 s51.38,23.048,51.38,51.38C297.534,274.488,274.486,297.536,246.154,297.536z"></path> </g> </g> </g></svg>
                  <span className="text-black ml-3">Collision Safety</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="m2 8 2 2 4-4" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 8h10" stroke="#000000" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"></path><path d="m2 16 2 2 4-4" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 16h10" stroke="#000000" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"></path></g></svg>
                  <span className="text-black ml-3">Checklist</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-md font-medium text-slate-600 hover:text-slate-700">
                <svg fill="#000000" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 496 496" xml:space="preserve" width="20px" height="20px"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <g> <path d="M496,112V96h-48v-8c0-13.232-10.768-24-24-24s-24,10.768-24,24v8h-48v16h64v32h-16v16h-28.688l-16-16H140.688l-16,16H96 v-16H80v-32h64V96H96v-8c0-13.232-10.768-24-24-24S48,74.768,48,88v8H0v16h64v32H48v80h48v-16h28.688l8.592,8.592l-29.28,36.6 V416h-8v16h32v-16h-8V258.808L147.848,224h7.512l32,56H248h60.64l32-56h7.512L376,258.808V416h-8v16h32v-16h-8V253.192 l-29.28-36.608l8.592-8.584H400v16h48v-80h-16v-32H496z M64,88c0-4.416,3.584-8,8-8s8,3.584,8,8v8H64V88z M80,208H64v-48h16V208z M400,192h-35.312l-16,16H331.36l-13.712,24H296v16h12.504l-9.144,16H248h-51.36l-9.144-16H280v-16H178.352l-13.712-24h-17.328 l-16-16H96v-16h35.312l16-16h201.376l16,16H400V192z M432,208h-16v-48h16V208z M416,96v-8c0-4.416,3.584-8,8-8 c4.416,0,8,3.584,8,8v8H416z"></path> <rect x="160" y="176" width="16" height="16"></rect> <rect x="192" y="176" width="16" height="16"></rect> <rect x="296" y="176" width="16" height="16"></rect> <rect x="328" y="176" width="16" height="16"></rect> </g> </g> </g> </g></svg>
                  <span className="text-black ml-3">Docking Station</span>
                </button>
              </div>
            </div>
            
            {/* <NavLink end to="/settings/account" className={`flex items-center px-2.5 py-2 rounded whitespace-nowrap ${pathname.includes('/settings/account') && 'bg-indigo-50'}`}>
              <svg className={`w-4 h-4 shrink-0 fill-current text-slate-400 mr-2 ${pathname.includes('/settings/account') && 'text-indigo-400'}`} viewBox="0 0 16 16">
                <path d="M12.311 9.527c-1.161-.393-1.85-.825-2.143-1.175A3.991 3.991 0 0012 5V4c0-2.206-1.794-4-4-4S4 1.794 4 4v1c0 1.406.732 2.639 1.832 3.352-.292.35-.981.782-2.142 1.175A3.942 3.942 0 001 13.26V16h14v-2.74c0-1.69-1.081-3.19-2.689-3.733zM6 4c0-1.103.897-2 2-2s2 .897 2 2v1c0 1.103-.897 2-2 2s-2-.897-2-2V4zm7 10H3v-.74c0-.831.534-1.569 1.33-1.838 1.845-.624 3-1.436 3.452-2.422h.436c.452.986 1.607 1.798 3.453 2.422A1.943 1.943 0 0113 13.26V14z" />
              </svg>
              <span className={`text-sm font-medium ${pathname.includes('/settings/account') ? 'text-indigo-500' : 'hover:text-slate-700'}`}>General</span>
            </NavLink> */}
         
         
        </div>
      </div>
      
    
  );
}

export default SettingsSidebar;