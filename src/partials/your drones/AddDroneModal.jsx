import React, { useState } from "react";
import ModalAction from "../../components/ModalAction";


function AddDroneModal({ adddroneModalOpen, setAddDroneModalOpen }) {
  const containerStyle = {
    width: "80%",
    maxWidth: "90%",
    margin: "0 auto",
  };
  const [category, setCategory] = useState("1");
  return (
    <section>
      <div className="m-1.5">
        {/* Start */}

        <ModalAction
          id="integration-modal"
          modalOpen={adddroneModalOpen}
          setModalOpen={setAddDroneModalOpen}
          style={containerStyle}
        >
        <div className="rounded-sm mb-8 bg-[#1F1F1F]">
            <div className="flex flex-col md:flex-row md:-mr-px">


                <p className='mt-4 mr-2 font-bold text-lg text-white'>Devices</p>

            </div> 
            <div>
                <div className="mt-6 justify-center" >
                    <div className="flex flex-wrap justify-center -m-2.5">
                        <div>  
                            <button
                                className={`btn  rounded-full mt-2 mr-2 ${
                                category === "1"
                                ? "bg-[#00FFFF] text-black" : "bg-[#282828] text-white"
                                }`}
                                onClick={() => setCategory("1")}
                            >
                                <div className="flex items-center justify-center">
                                    <span
                                        className={`transition duration-150 ease-in-out ${
                                        category === "1"
                                        ? "text-black"
                                        : "text-white-400 bg-[#282828]"
                                        }`}
                                    >
                                    DRONES
                                    </span>
                                </div>
                            </button>
                        </div>
                        <div>
                                <button
                                    className={`btn rounded-full mt-2 mr-2 ${
                                        category === "2"
                                        ?  "bg-[#00FFFF] text-black" : "bg-[#282828] text-white"
                                            
                                    }`}
                                    onClick={() => setCategory("2")}
                                >
                                    <div className="flex items-center justify-center">
                                        <span
                                        className={`transition duration-150 ease-in-out ${
                                            category === "2"
                                            ? "text-black"
                                            : "text-white-400 bg-[#282828]"
                                        }`}
                                        >
                                        Docking Station
                                        </span>
                                    </div>
                                </button>
                        </div>
                        <div>
                            <button
                                    className={`btn rounded-full mt-2 mr-2 ${
                                        category === "3"
                                        ?  "bg-[#00FFFF] text-black" : "bg-[#282828] text-white"
                                    }`}
                                    onClick={() => setCategory("3")}
                                >
                                    <div className="flex items-center justify-center">
                                        <span
                                        className={`transition duration-150 ease-in-out ${
                                            category === "3"
                                            ? "text-black"
                                            : "text-white-400 bg-[#282828]"
                                        }`}
                                        >
                                        Add Drone
                                        </span>
                                    </div>
                                </button>
                            </div>
                    </div>
                </div>
                <div className=" ml-2 mt-8 mr-2">
                    <a
                        className={`block relative bg-[#1F1F1F] before:content-['']  before:absolute before:-z-10 before:inset-0 p-6 group ${
                        !["1"].includes(category) && "hidden"
                        }`}
                        href="#0"
                    >
                        <div
                        className="max-w-xs mx-auto sm:max-w-none mt-2 mb-2 sm:flex  space-y-4 sm:space-y-0 sm:space-x-4"
                        >
                            <div>
                                <h1 className="text-white ml-0 mt-1 text-xl">Drones</h1>
                            </div>
                            
                        </div>

                        <div className="space-y-2 divide-x">

                           
                            <label className="relative block cursor-pointer text-left w-full">
                            <input type="radio" name="radio-buttons" className="peer sr-only" defaultChecked />
                            <div className="p-4 rounded border border-slate-200 hover:border-[#00fff] shadow-sm duration-150 ease-in-out">
                                <div className="grid grid-cols-12 items-center gap-x-2">
                                
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Drone 1</div>
                                    <div className="text-white text-xs">Drone Type</div>
                                    </div>
                                </div>
                           
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Model</div>
                                    <div className="text-white text-xs">#656431-09</div>
                                    </div>
                                </div>
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">ID</div>
                                    <div className="text-white text-xs">4398ety56</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-0">
                                    <div className="grow flex space-x-5">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.825 4.48711L25.5125 6.17461C26.5 7.14961 26.5 8.73711 25.5125 9.71211L8.975 26.2496H3.75V21.0246L16.75 8.01211L20.2875 4.48711C21.2625 3.51211 22.85 3.51211 23.825 4.48711ZM6.25 23.7496L8.0125 23.8246L20.2875 11.5371L18.525 9.77461L6.25 22.0496V23.7496Z" fill="white"/>
                                        </svg>
                                        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 0.75V2H20V4.5H18.75V20.75C18.75 22.125 17.625 23.25 16.25 23.25H3.75C2.375 23.25 1.25 22.125 1.25 20.75V4.5H0V2H6.25V0.75H13.75ZM3.75 20.75H16.25V4.5H3.75V20.75ZM6.25 7H8.75V18.25H6.25V7ZM13.75 7H11.25V18.25H13.75V7Z" fill="white"/>
                                        </svg>
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 border-2 border-transparent peer-checked:border-cyan-500 rounded pointer-events-none"
                                aria-hidden="true"
                            />
                            </label>

                            <label className="relative block cursor-pointer text-left w-full">
                            <input type="radio" name="radio-buttons" className="peer sr-only" defaultChecked />
                            <div className="p-4 rounded border border-slate-200 hover:border-slate-300 shadow-sm duration-150 ease-in-out">
                                <div className="grid grid-cols-12 items-center gap-x-2">
                                
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Drone 1</div>
                                    <div className="text-white text-xs">Drone Type</div>
                                    </div>
                                </div>
                              
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Model</div>
                                    <div className="text-white text-xs">#656431-09</div>
                                    </div>
                                </div>
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">ID</div>
                                    <div className="text-white text-xs">4398ety56</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-0">
                                    <div className="grow flex space-x-5">
                                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.825 4.48711L25.5125 6.17461C26.5 7.14961 26.5 8.73711 25.5125 9.71211L8.975 26.2496H3.75V21.0246L16.75 8.01211L20.2875 4.48711C21.2625 3.51211 22.85 3.51211 23.825 4.48711ZM6.25 23.7496L8.0125 23.8246L20.2875 11.5371L18.525 9.77461L6.25 22.0496V23.7496Z" fill="white"/>
                                        </svg>
                                        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 0.75V2H20V4.5H18.75V20.75C18.75 22.125 17.625 23.25 16.25 23.25H3.75C2.375 23.25 1.25 22.125 1.25 20.75V4.5H0V2H6.25V0.75H13.75ZM3.75 20.75H16.25V4.5H3.75V20.75ZM6.25 7H8.75V18.25H6.25V7ZM13.75 7H11.25V18.25H13.75V7Z" fill="white"/>
                                        </svg>
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 border-2 border-transparent peer-checked:border-cyan-500 rounded pointer-events-none"
                                aria-hidden="true"
                            />
                            </label>

                            <label className="relative block cursor-pointer text-left w-full">
                            <input type="radio" name="radio-buttons" className="peer sr-only" defaultChecked />
                            <div className="p-4 rounded border border-slate-200 hover:border-slate-300 shadow-sm duration-150 ease-in-out">
                                <div className="grid grid-cols-12 items-center gap-x-2">
                               
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Drone 1</div>
                                    <div className="text-white text-xs">Drone Type</div>
                                    </div>
                                </div>
                              
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Model</div>
                                    <div className="text-white text-xs">#656431-09</div>
                                    </div>
                                </div>
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">ID</div>
                                    <div className="text-white text-xs">4398ety56</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-0">
                                    <div className="grow flex space-x-5">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.825 4.48711L25.5125 6.17461C26.5 7.14961 26.5 8.73711 25.5125 9.71211L8.975 26.2496H3.75V21.0246L16.75 8.01211L20.2875 4.48711C21.2625 3.51211 22.85 3.51211 23.825 4.48711ZM6.25 23.7496L8.0125 23.8246L20.2875 11.5371L18.525 9.77461L6.25 22.0496V23.7496Z" fill="white"/>
                                        </svg>
                                        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 0.75V2H20V4.5H18.75V20.75C18.75 22.125 17.625 23.25 16.25 23.25H3.75C2.375 23.25 1.25 22.125 1.25 20.75V4.5H0V2H6.25V0.75H13.75ZM3.75 20.75H16.25V4.5H3.75V20.75ZM6.25 7H8.75V18.25H6.25V7ZM13.75 7H11.25V18.25H13.75V7Z" fill="white"/>
                                        </svg>
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 border-2 border-transparent peer-checked:border-cyan-500 rounded pointer-events-none"
                                aria-hidden="true"
                            />
                            </label>

                            <label className="relative block cursor-pointer text-left w-full">
                            <input type="radio" name="radio-buttons" className="peer sr-only" defaultChecked />
                            <div className="p-4 rounded border border-slate-200 hover:border-slate-300 shadow-sm duration-150 ease-in-out">
                                <div className="grid grid-cols-12 items-center gap-x-2">
                               
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Drone 1</div>
                                    <div className="text-white text-xs">Drone Type</div>
                                    </div>
                                </div>
                                
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Model</div>
                                    <div className="text-white text-xs">#656431-09</div>
                                    </div>
                                </div>
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">ID</div>
                                    <div className="text-white text-xs">4398ety56</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-0">
                                    <div className="grow flex space-x-5">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.825 4.48711L25.5125 6.17461C26.5 7.14961 26.5 8.73711 25.5125 9.71211L8.975 26.2496H3.75V21.0246L16.75 8.01211L20.2875 4.48711C21.2625 3.51211 22.85 3.51211 23.825 4.48711ZM6.25 23.7496L8.0125 23.8246L20.2875 11.5371L18.525 9.77461L6.25 22.0496V23.7496Z" fill="white"/>
                                        </svg>
                                        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 0.75V2H20V4.5H18.75V20.75C18.75 22.125 17.625 23.25 16.25 23.25H3.75C2.375 23.25 1.25 22.125 1.25 20.75V4.5H0V2H6.25V0.75H13.75ZM3.75 20.75H16.25V4.5H3.75V20.75ZM6.25 7H8.75V18.25H6.25V7ZM13.75 7H11.25V18.25H13.75V7Z" fill="white"/>
                                        </svg>
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 border-2 border-transparent peer-checked:border-cyan-500 rounded pointer-events-none"
                                aria-hidden="true"
                            />
                            </label>

                            

                        </div>
                                        
                    </a>
                    <a
                        className={`block bg-[#1F1F1F]  before:absolute before:-z-10 before:inset-0 p-6 group ${
                        !["2"].includes(category) && "hidden"
                        }`}
                        href="#0"
                    >
                        <p className="text-white mt-2 mb-2">Docking Stations</p>

                        <div className="space-y-2">

                            <label className="relative block cursor-pointer text-left w-full">
                            <input type="radio" name="radio-buttons" className="peer sr-only" defaultChecked />
                            <div className="p-4 rounded border border-slate-200 hover:border-slate-300 shadow-sm duration-150 ease-in-out">
                                <div className="grid grid-cols-8 items-center gap-x-2">
                               
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Docking Station</div>
                                    <div className="text-white text-xs">accelth.com</div>
                                    </div>
                                </div>
                               
                                <div className="col-span-6 order-1 sm:order-none sm:col-span-3 flex items-center space-x-4 lg:sidebar-expanded:col-span-6 xl:sidebar-expanded:col-span-3">
                                    
                                    <div>
                                    <div className="text-sm font-medium text-white">Location</div>
                                    <div className="text-white text-xs">///shrub.worms.imprints</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-0">
                                    <div className="grow flex space-x-5">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.825 4.48711L25.5125 6.17461C26.5 7.14961 26.5 8.73711 25.5125 9.71211L8.975 26.2496H3.75V21.0246L16.75 8.01211L20.2875 4.48711C21.2625 3.51211 22.85 3.51211 23.825 4.48711ZM6.25 23.7496L8.0125 23.8246L20.2875 11.5371L18.525 9.77461L6.25 22.0496V23.7496Z" fill="white"/>
                                        </svg>
                                        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 0.75V2H20V4.5H18.75V20.75C18.75 22.125 17.625 23.25 16.25 23.25H3.75C2.375 23.25 1.25 22.125 1.25 20.75V4.5H0V2H6.25V0.75H13.75ZM3.75 20.75H16.25V4.5H3.75V20.75ZM6.25 7H8.75V18.25H6.25V7ZM13.75 7H11.25V18.25H13.75V7Z" fill="white"/>
                                        </svg>
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 border-2 border-transparent peer-checked:border-cyan-500 rounded pointer-events-none"
                                aria-hidden="true"
                            />
                            </label>
                        </div>    
                        
                    </a>
                    <a
                        className={`block bg-[#1F1F1F] before:absolute before:-z-10 before:inset-0 p-6 group ${
                        !["3"].includes(category) && "hidden"
                        }`}
                        href="#0"
                    >
                        <h1 className="text-xl text-white">Add Drone</h1>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white mt-2" htmlFor="name">Name</label>
                            <input id="name" className="form-input w-full" type="text" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white mt-2" htmlFor="vehicle">Vehicle Id</label>
                            <input id="vehicle" className="form-input w-full" type="text" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white mt-2" htmlFor="token">Access Token</label>
                            <input id="token" className="form-input w-full" type="text" />
                        </div>

                        <div
                        className="max-w-xs mx-auto sm:max-w-none mt-3 sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4"
                        >
                            <div>
                                <a
                                className="btn bg-[#00FFFF] text-black rounded-full hover:to-blue-500 w-full shadow-lg group"
                                href="#0"
                                >
                                Add{" "}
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
                        
                    </a>
                </div>
            
        
            </div>
        </div>
          {/* Modal footer */}
        </ModalAction>
        {/* End */}
      </div>
    </section>
  );
}

export default AddDroneModal;