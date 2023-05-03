import React, { useState } from "react";

import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import SearchForm from "../../partials/actions/SearchForm";

function YourDronesLeft({ settingsModalOpen, setSettingsModalOpen }) {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);

  return (
    <div className="w-full hidden xl:block xl:w-72">
      <div className=" top-16  overflow-x-hidden overflow-y-auto no-scrollbar shrink-0 border-r border-slate-200 md:w-72 sm:w-80 h-[calc(100vh-64px)]">
        <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
          <p className="mt-4 mr-2 font-bold text-lg">Your Drones</p>

          {/* Add Drone button */}
          <button
            className="btn bg-indigo-500 hover:bg-indigo-600 text-white rounded-full mt-2 mr-2"
            onClick={() => setShowMyModal(true)}
          >
            <svg
              className="w-4 h-4 fill-current opacity-50 shrink-0"
              viewBox="0 0 16 16"
            >
              <path d="M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z" />
            </svg>
            <span className="hidden xs:block ml-2">Add Drone</span>
          </button>
        </div>
        <div className="mt-5 ml-6 mr-2">
          <SearchForm placeholder="Search Drones" />
        </div>
        <div className=" ml-2 mt-8 mr-2">
          <a
            className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group
                }`}
            href="#0"
          >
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

            <p className="text-white text-sm mt-2">Model No: #654341-039</p>
            <p className="text-white text-sm">Device Id: 4398ety56</p>
            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-6 h-8 mr-2"
                    viewBox="0 0 32 32"
                    enable-background="new 0 0 32 32"
                    id="Editable-line"
                    version="1.1"
                    xml:space="preserve"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    fill="#303F9F"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <path
                        d=" M23.995,13.089C23.996,13.059,24,13.03,24,13c0-4.418-3.582-8-8-8c-3.814,0-6.998,2.671-7.8,6.242C5.208,12.038,3,14.757,3,18 c0,3.866,3.134,7,7,7h13c3.314,0,6-2.686,6-6C29,16.026,26.834,13.564,23.995,13.089z"
                        fill="none"
                        id="XMLID_24_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <path
                        d=" M11,17c0,2.761,2.239,5,5,5c0.711,0,1.387-0.148,1.999-0.416"
                        fill="none"
                        id="XMLID_25_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <path
                        d=" M21,17c0-2.761-2.239-5-5-5c-0.712,0-1.39,0.149-2.003,0.418"
                        fill="none"
                        id="XMLID_26_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <polygon
                        fill="none"
                        id="XMLID_27_"
                        points=" 9,17 11,15 13,17 "
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></polygon>
                      <polygon
                        fill="none"
                        id="XMLID_28_"
                        points=" 23,17 21,19 19,17 "
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></polygon>
                    </g>
                  </svg>
                  <span className="text-white">257 ms</span>
                </button>
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="#5C6BC0"
                    width="64px"
                    height="64px"
                    viewBox="0 0 512 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <path d="M500.5 231.4l-192-160C287.9 54.3 256 68.6 256 96v320c0 27.4 31.9 41.8 52.5 24.6l192-160c15.3-12.8 15.3-36.4 0-49.2zm-256 0l-192-160C31.9 54.3 0 68.6 0 96v320c0 27.4 31.9 41.8 52.5 24.6l192-160c15.3-12.8 15.3-36.4 0-49.2z"></path>
                    </g>
                  </svg>
                  <span className="text-white">0.00 ms</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-4 h-4 mr-2"
                    viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#5C6BC0"
                    class="bi bi-triangle-half"
                    stroke="#5C6BC0"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <path d="M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017.162.162 0 0 0 .054-.06.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z"></path>{" "}
                    </g>
                  </svg>
                  <span className="text-white">30.00 ms</span>
                </button>
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="#5C6BC0"
                    width="64px"
                    height="64px"
                    viewBox="0 0 1920 1920"
                    xmlns="http://www.w3.org/2000/svg"
                    transform="matrix(-1, 0, 0, -1, 0, 0)rotate(90)"
                    stroke="#5C6BC0"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <path
                        d="M855.281 308.99v522.256L0 309.524v1300.242l855.281-521.83V1610.3l1064.612-650.655z"
                        fill-rule="evenodd"
                      ></path>{" "}
                    </g>
                  </svg>
                  <span className="text-white">0.00 ms</span>
                </button>
              </div>
            </div>

            <div className={`text-sm ${!open && "hidden"}`}>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Latency : 257 ms</span>
                  <span className="text-xs text-white">Altitude : 30m</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Horizontal: 0.00ms</span>
                  <span className="text-xs text-white">Vertical: 0.00ms</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Latitude: 18.439</span>
                  <span className="text-xs text-white">Longitude: 73.484</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">GPS: 15</span>
                  <span className="text-xs text-white">Status: BUSY</span>
                </div>
              </div>
              <div className="max-w-xs mx-auto sm:max-w-none mt-5 mb-2 sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  className="btn text-white bg-gradient-to-t from-indigo-600 to-indigo-600 rounded-full hover:to-blue-500 w-full shadow-lg group"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setSettingsModalOpen(true);
                  }}
                >
                  Settings{" "}
                  <span className="tracking-normal text-blue-200 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-1"></span>
                </button>
                <div
                  className="btn text-gray-300 bg-gradient-to-t from-gray-800 to-gray-700 hover:to-gray-800 w-full rounded-full shadow-lg"
                  href="#0"
                >
                  <a>Location</a>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className=" ml-2 mt-8 mr-2">
          <a
            className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group
                }`}
            href="#0"
          >
            <button
              className="w-full l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3"
              aria-expanded={open}
              onClick={() => setOpen1(!open1)}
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

            <p className="text-white text-sm mt-2">Model No: #654341-039</p>
            <p className="text-white text-sm">Device Id: 4398ety56</p>
            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-6 h-8 mr-2"
                    viewBox="0 0 32 32"
                    enable-background="new 0 0 32 32"
                    id="Editable-line"
                    version="1.1"
                    xml:space="preserve"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    fill="#303F9F"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <path
                        d=" M23.995,13.089C23.996,13.059,24,13.03,24,13c0-4.418-3.582-8-8-8c-3.814,0-6.998,2.671-7.8,6.242C5.208,12.038,3,14.757,3,18 c0,3.866,3.134,7,7,7h13c3.314,0,6-2.686,6-6C29,16.026,26.834,13.564,23.995,13.089z"
                        fill="none"
                        id="XMLID_24_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <path
                        d=" M11,17c0,2.761,2.239,5,5,5c0.711,0,1.387-0.148,1.999-0.416"
                        fill="none"
                        id="XMLID_25_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <path
                        d=" M21,17c0-2.761-2.239-5-5-5c-0.712,0-1.39,0.149-2.003,0.418"
                        fill="none"
                        id="XMLID_26_"
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></path>
                      <polygon
                        fill="none"
                        id="XMLID_27_"
                        points=" 9,17 11,15 13,17 "
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></polygon>
                      <polygon
                        fill="none"
                        id="XMLID_28_"
                        points=" 23,17 21,19 19,17 "
                        stroke="#5C6BC0"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        stroke-width="2"
                      ></polygon>
                    </g>
                  </svg>
                  <span className="text-white">257 ms</span>
                </button>
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="#5C6BC0"
                    width="64px"
                    height="64px"
                    viewBox="0 0 512 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <path d="M500.5 231.4l-192-160C287.9 54.3 256 68.6 256 96v320c0 27.4 31.9 41.8 52.5 24.6l192-160c15.3-12.8 15.3-36.4 0-49.2zm-256 0l-192-160C31.9 54.3 0 68.6 0 96v320c0 27.4 31.9 41.8 52.5 24.6l192-160c15.3-12.8 15.3-36.4 0-49.2z"></path>
                    </g>
                  </svg>
                  <span className="text-white">0.00 ms</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="grow flex space-x-5">
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-4 h-4 mr-2"
                    viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#5C6BC0"
                    class="bi bi-triangle-half"
                    stroke="#5C6BC0"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <path d="M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017.162.162 0 0 0 .054-.06.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z"></path>{" "}
                    </g>
                  </svg>
                  <span className="text-white">30.00 ms</span>
                </button>
                <button className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-700">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="#5C6BC0"
                    width="64px"
                    height="64px"
                    viewBox="0 0 1920 1920"
                    xmlns="http://www.w3.org/2000/svg"
                    transform="matrix(-1, 0, 0, -1, 0, 0)rotate(90)"
                    stroke="#5C6BC0"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <path
                        d="M855.281 308.99v522.256L0 309.524v1300.242l855.281-521.83V1610.3l1064.612-650.655z"
                        fill-rule="evenodd"
                      ></path>{" "}
                    </g>
                  </svg>
                  <span className="text-white">0.00 ms</span>
                </button>
              </div>
            </div>

            <div className={`text-sm ${!open1 && "hidden"}`}>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Latency : 257 ms</span>
                  <span className="text-xs text-white">Altitude : 30m</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Horizontal: 0.00ms</span>
                  <span className="text-xs text-white">Vertical: 0.00ms</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">Latitude: 18.439</span>
                  <span className="text-xs text-white">Longitude: 73.484</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="grow flex space-x-5">
                  <span className="text-xs text-white">GPS: 15</span>
                  <span className="text-xs text-white">Status: BUSY</span>
                </div>
              </div>
              <div className="max-w-xs mx-auto sm:max-w-none mt-5 mb-2 sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <div>
                  <a
                    className="btn text-white bg-gradient-to-t from-indigo-600 to-indigo-600 rounded-full hover:to-blue-500 w-full shadow-lg group"
                    href="#0"
                  >
                    Settings{" "}
                    <span className="tracking-normal text-blue-200 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-1"></span>
                  </a>
                </div>
                <div>
                  <a
                    className="btn text-gray-300 bg-gradient-to-t from-gray-800 to-gray-700 hover:to-gray-800 w-full rounded-full shadow-lg"
                    href="#0"
                  >
                    Location
                  </a>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default YourDronesLeft;
