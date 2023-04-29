import React from "react";

export default function MyModal({ visible, onClose }) {
    const handleOnClose = (e) => {
        if(e.target.id === 'container') onClose();   
    };

    if(!visible) return null;

    return (
        <div 
            id='container'
            onClick={handleOnClose}
            className="fixed inset-0 ml-74 hidden xl:block xl:w-75 overflow-x-hidden overflow-y-auto bg-black bg-opacity-30 backdrop-blur-sm ml-60"
        >
           <div className={`block mt-8 relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group`}>
            <div className="mt-6 justify-center" >
                <p className="text-white text-xl">Devices</p>
                <div className="mt-2">
                 <div>  
                  <button
                    className={`btn bg-indigo-500 hover:bg-indigo-600 text-white mt-4 ml-2 mr-2`}
                  >
                    <div>
                      <span>
                        Docking
                      </span>
                    </div>
                  </button>
                  <button
                    className={`btn bg-indigo-500 hover:bg-indigo-600 text-white mt-4 ml-2 mr-2`}
                  >
                    <div>
                      <span>
                        Drone
                      </span>
                    </div>
                  </button>
                  </div>
                </div>
                <p className="text-white mt-5">Add Device</p>
                <p className="text-white mt-2">Name</p>
                <div class="relative mt-1" data-te-input-wrapper-init>
                    <input
                        type="text"
                        class="peer block min-h-[auto] w-full rounded border-0 bg-black px-3 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none dark:text-neutral-200 dark:placeholder:text-neutral-200 dark:peer-focus:text-primary [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
                        id="exampleFormControlInput1"
                        placeholder="Example label" />
                    <label
                        for="exampleFormControlInput1"
                        class="pointer-events-none absolute left-3 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
                        >
                    </label>
                </div>
                <p className="text-white mt-2">Vehicle Id</p>
                <div class="relative mt-1" data-te-input-wrapper-init>
                    <input
                        type="text"
                        class="peer block min-h-[auto] w-full rounded border-0 bg-black px-3 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none dark:text-neutral-200 dark:placeholder:text-neutral-200 dark:peer-focus:text-primary [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
                        id="exampleFormControlInput1"
                        placeholder="Example label" />
                    <label
                        for="exampleFormControlInput1"
                        class="pointer-events-none absolute left-3 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
                        >
                    </label>
                </div>
                <p className="text-white mt-2">Access Token</p>
                <div class="relative mt-1" data-te-input-wrapper-init>
                    <input
                        type="text"
                        class="peer block min-h-[auto] w-full rounded border-0 bg-black px-3 py-[0.32rem] leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none dark:text-neutral-200 dark:placeholder:text-neutral-200 dark:peer-focus:text-primary [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
                        id="exampleFormControlInput1"
                        placeholder="Example label" />
                    <label
                        for="exampleFormControlInput1"
                        class="pointer-events-none absolute left-3 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
                        >
                    </label>
                </div>
                <div className="mt-2">
                 <div>  
                  <button
                    className={`btn bg-gray-500 hover:bg-gray-600 text-white mt-4 ml-2 mr-2`}
                  >
                    <div>
                      <span>
                        Cancel
                      </span>
                    </div>
                  </button>
                  <button
                    className={`btn bg-indigo-500 hover:bg-indigo-600 text-white mt-4 ml-2 mr-2`}
                  >
                    <div>
                      <span>
                        Add
                      </span>
                    </div>
                  </button>
                  </div>
                </div>
                
              </div>
            </div>  
        </div>
    );
}