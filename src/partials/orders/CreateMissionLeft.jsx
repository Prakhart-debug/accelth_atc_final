import React, { useState } from "react";

import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import SearchForm from '../../partials/actions/SearchForm';

const marks = [
    {
      value: 0,
      label: '0 m/s',
    },
    {
      value: 100,
      label: '100 m/s',
    },
  ];

  const marks1 = [
    {
      value: 0,
      label: '0 m/s',
    },
    {
      value: 100,
      label: '20 m/s',
    },
  ];

  const marks2 = [
    {
      value: 0,
      label: '0 m',
    },
    {
      value: 100,
      label: '100 m',
    },
  ];

  const marks3 = [
    {
      value: 0,
      label: '-90 deg',
    },
    {
      value: 100,
      label: '0 deg',
    },
  ];

  const marks4 = [
    {
      value: 0,
      label: '0 deg',
    },
    {
      value: 100,
      label: '360 deg',
    },
  ];


  function valuetext(value) {
    return `${value}m/s`;
  }
  function valuetext1(value) {
    return `${value}m`;
  }
  function valuetext2(value) {
    return `${value}deg`;
  }

function CreateMissionLeft() {
    const [category, setCategory] = useState("1");
    

  return (
    <div className="w-full hidden xl:block xl:w-72">
      <div className=" top-16  overflow-x-hidden overflow-y-auto no-scrollbar shrink-0 border-r border-slate-200 md:w-72 sm:w-80 h-[calc(100vh-64px)]">
      <div className='grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2'>

            <p className='mt-4 mr-2 font-bold text-lg'>Create Mission</p>

            {/* Add Drone button */}
            <button className='btn bg-indigo-500 hover:bg-indigo-600 text-white rounded-full mt-2 mr-2'>
            <svg className='w-4 h-4 fill-current opacity-50 shrink-0' viewBox='0 0 16 16'>
                <path d='M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z' />
            </svg>
            <span className='hidden xs:block ml-2'>Add Drone</span>
            </button>

        </div> 
            <div>
              <div className="mt-6 justify-center" >
                <div className="flex flex-wrap justify-center -m-2.5">
                 <div>  
                  <button
                    className={`btn bg-indigo-500 hover:bg-indigo-600 text-white mt-2 mr-2 ${
                      category === "1"
                        ? "shadow-lg shadow-blue-500/25 before:via-gray-300"
                        : "before:via-gray-600"
                    }`}
                    onClick={() => setCategory("1")}
                  >
                    <div className="flex items-center justify-center">
                      <span
                        className={`transition duration-150 ease-in-out ${
                          category === "1"
                            ? "text-white"
                            : "text-gray-400 group-hover:text-gray-300"
                        }`}
                      >
                        ROUTE
                      </span>
                    </div>
                  </button>
                  </div>
                  <div>
                  <button
                    className={`btn bg-indigo-500 hover:bg-indigo-600 text-white mt-2 mr-2 ${
                      category === "2"
                        ? "shadow-lg shadow-blue-500/25 before:via-gray-300"
                        : "before:via-gray-600"
                    }`}
                    onClick={() => setCategory("2")}
                  >
                    <div className="flex items-center justify-center">
                      <span
                        className={`transition duration-150 ease-in-out ${
                          category === "2"
                            ? "text-white"
                            : "text-gray-400 group-hover:text-gray-300"
                        }`}
                      >
                        GRID
                      </span>
                    </div>
                  </button>
                  </div>
                </div>
              </div>
              <div className=" ml-2 mt-8 mr-2">
              <a
                className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group ${
                  !["1", "3", "4"].includes(category) && "hidden"
                }`}
                href="#0"
              >
                <h3 className="text-white">Mission Speed</h3>
                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext}
                    valueLabelDisplay="auto"
                    marks={marks}
                />

                <h3 className="text-white mt-4">Mission Start Speed</h3>
                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext}
                    valueLabelDisplay="auto"
                    marks={marks1}
                />

                <h3 className="text-white mt-4">Mission Altitude</h3>
                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext1}
                    valueLabelDisplay="auto"
                    marks={marks2}
                />
                <p className="text-white mt-2">Finish Action</p>
                <SearchForm placeholder="Select Action" />
              </a>
              <a
                className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group ${
                  !["2"].includes(category) && "hidden"
                }`}
                href="#0"
              >
                <p className="text-white mt-2 mb-2">Grid Actions</p>
                <SearchForm placeholder="Actions" />

                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext2}
                    valueLabelDisplay="auto"
                    marks={marks3}
                />

                <h3 className="text-white mt-4">Spacing</h3>
                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext1}
                    valueLabelDisplay="auto"
                    marks={marks2}
                />

                <h3 className="text-white mt-4">Angle</h3>
                <Slider
                    aria-label="Custom marks"
                    getAriaValueText={valuetext2}
                    valueLabelDisplay="auto"
                    marks={marks4}
                />
              </a>
              <div
              className="max-w-xs mx-auto sm:max-w-none mt-2 mb-2 sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <div>
                <a
                  className="btn text-white bg-gradient-to-t from-indigo-600 to-indigo-600 rounded-full hover:to-blue-500 w-full shadow-lg group"
                  href="#0"
                >
                  Create{" "}
                  <span className="tracking-normal text-blue-200 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-1"></span>
                </a>
              </div>
              <div>
                <a
                  className="btn text-gray-300 bg-gradient-to-t from-gray-800 to-gray-700 hover:to-gray-800 w-full rounded-full shadow-lg"
                  href="#0"
                >
                  Cancel
                </a>
              </div>
            </div>
            </div>
           </div>         
        </div>

      </div>

  );
}

export default CreateMissionLeft;