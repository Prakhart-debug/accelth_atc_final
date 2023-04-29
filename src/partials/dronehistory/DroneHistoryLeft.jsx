import React, { useState } from "react";

import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import SearchForm from '../../partials/actions/SearchForm';


function DroneHistoryLeft() {
    const [category, setCategory] = useState("1");
    

  return (
    <div className="w-full hidden xl:block xl:w-80">
      <div className=" top-16  overflow-x-hidden overflow-y-auto no-scrollbar shrink-0 border-r border-slate-200 md:w-75 sm:w-80 h-[calc(100vh-64px)]">
      <div className='grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2'>

            <p className='mt-4 mr-2 font-bold text-lg'>Your Drones</p>

            {/* Add Drone button */}
            <button className='btn bg-indigo-500 hover:bg-indigo-600 text-white rounded-full mt-2 mr-2'>
            <svg className='w-4 h-4 fill-current opacity-50 shrink-0' viewBox='0 0 16 16'>
                <path d='M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z' />
            </svg>
            <span className='hidden xs:block ml-2'>Add Drone</span>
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
               
               <button className='w-85 l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3'>
            
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M8 7L8.58579 7.58579C9.49129 8.49129 10.7194 9 12 9V9C13.2806 9 14.5087 8.49129 15.4142 7.58579L16 7M16 17L15.4142 16.4142C14.5087 15.5087 13.2806 15 12 15V15C10.7194 15 9.49129 15.5087 8.58579 16.4142L8 17" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M21 6C21 7.65685 19.6569 9 18 9M15 6C15 4.34315 16.3431 3 18 3" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M8.5 6C8.5 4.61929 7.38071 3.5 6 3.5M6 8.5C4.61929 8.5 3.5 7.38071 3.5 6" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 21C16.3431 21 15 19.6569 15 18M18 15C19.6569 15 21 16.3431 21 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M9 18C9 19.6569 7.65685 21 6 21M3 18C3 16.3431 4.34315 15 6 15" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 6L15.4142 8.58579C14.5087 9.49129 14 10.7194 14 12V12C14 13.2806 14.5087 14.5087 15.4142 15.4142L18 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M6 6L8.58579 8.58579C9.49129 9.49129 10 10.7194 10 12V12C10 13.2806 9.49129 14.5087 8.58579 15.4142L6 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M7.75 6.25C7.75 7.07843 7.07843 7.75 6.25 7.75C5.42157 7.75 4.75 7.07843 4.75 6.25C4.75 5.42157 5.42157 4.75 6.25 4.75C7.07843 4.75 7.75 5.42157 7.75 6.25Z" fill="#111212"></path><path d="M7.75 18.25C7.75 19.0784 7.07843 19.75 6.25 19.75C5.42157 19.75 4.75 19.0784 4.75 18.25C4.75 17.4216 5.42157 16.75 6.25 16.75C7.07843 16.75 7.75 17.4216 7.75 18.25Z" fill="#111212"></path><path d="M19.75 6.25C19.75 7.07843 19.0784 7.75 18.25 7.75C17.4216 7.75 16.75 7.07843 16.75 6.25C16.75 5.42157 17.4216 4.75 18.25 4.75C19.0784 4.75 19.75 5.42157 19.75 6.25Z" fill="#111212"></path><path d="M19.75 18.25C19.75 19.0784 19.0784 19.75 18.25 19.75C17.4216 19.75 16.75 19.0784 16.75 18.25C16.75 17.4216 17.4216 16.75 18.25 16.75C19.0784 16.75 19.75 17.4216 19.75 18.25Z" fill="#111212"></path><path d="M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M7.5 18C7.5 18.8284 6.82843 19.5 6 19.5C5.17157 19.5 4.5 18.8284 4.5 18C4.5 17.1716 5.17157 16.5 6 16.5C6.82843 16.5 7.5 17.1716 7.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 6C19.5 6.82843 18.8284 7.5 18 7.5C17.1716 7.5 16.5 6.82843 16.5 6C16.5 5.17157 17.1716 4.5 18 4.5C18.8284 4.5 19.5 5.17157 19.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 18C19.5 18.8284 18.8284 19.5 18 19.5C17.1716 19.5 16.5 18.8284 16.5 18C16.5 17.1716 17.1716 16.5 18 16.5C18.8284 16.5 19.5 17.1716 19.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path></g></svg>

            <span className='hidden xs:block ml-0 text-sm'>#58490924 </span>
            <span className='hidden xs:block ml-2 text-sm'>09-Nov-2022 </span>
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.7071 14.7071C12.3166 15.0976 11.6834 15.0976 11.2929 14.7071L6.29289 9.70711C5.90237 9.31658 5.90237 8.68342 6.29289 8.29289C6.68342 7.90237 7.31658 7.90237 7.70711 8.29289L12 12.5858L16.2929 8.29289C16.6834 7.90237 17.3166 7.90237 17.7071 8.29289C18.0976 8.68342 18.0976 9.31658 17.7071 9.70711L12.7071 14.7071Z" fill="#000000"></path> </g></svg>
            </button>
            
            <span className='hidden xs:block ml-2 text-sm text-white'>Weight:  131 gm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Dimensions: 15*15 cm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Location: //cosmetic.overlaid.typicaly </span>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-full mt-4 mr-1'> 
            <span>Order Details</span>
            </button>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-sm text-white rounded-full mt-1 mr-1'> 
            <span>Delivery Details</span>
            </button>
            
             </a>
              
            </div>       

            <div className=" ml-2 mt-8 mr-2">
              <a
                className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group
                }`}
                href="#0"
              >
                
                <button className='w-85 l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3'>
            
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M8 7L8.58579 7.58579C9.49129 8.49129 10.7194 9 12 9V9C13.2806 9 14.5087 8.49129 15.4142 7.58579L16 7M16 17L15.4142 16.4142C14.5087 15.5087 13.2806 15 12 15V15C10.7194 15 9.49129 15.5087 8.58579 16.4142L8 17" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M21 6C21 7.65685 19.6569 9 18 9M15 6C15 4.34315 16.3431 3 18 3" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M8.5 6C8.5 4.61929 7.38071 3.5 6 3.5M6 8.5C4.61929 8.5 3.5 7.38071 3.5 6" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 21C16.3431 21 15 19.6569 15 18M18 15C19.6569 15 21 16.3431 21 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M9 18C9 19.6569 7.65685 21 6 21M3 18C3 16.3431 4.34315 15 6 15" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 6L15.4142 8.58579C14.5087 9.49129 14 10.7194 14 12V12C14 13.2806 14.5087 14.5087 15.4142 15.4142L18 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M6 6L8.58579 8.58579C9.49129 9.49129 10 10.7194 10 12V12C10 13.2806 9.49129 14.5087 8.58579 15.4142L6 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M7.75 6.25C7.75 7.07843 7.07843 7.75 6.25 7.75C5.42157 7.75 4.75 7.07843 4.75 6.25C4.75 5.42157 5.42157 4.75 6.25 4.75C7.07843 4.75 7.75 5.42157 7.75 6.25Z" fill="#111212"></path><path d="M7.75 18.25C7.75 19.0784 7.07843 19.75 6.25 19.75C5.42157 19.75 4.75 19.0784 4.75 18.25C4.75 17.4216 5.42157 16.75 6.25 16.75C7.07843 16.75 7.75 17.4216 7.75 18.25Z" fill="#111212"></path><path d="M19.75 6.25C19.75 7.07843 19.0784 7.75 18.25 7.75C17.4216 7.75 16.75 7.07843 16.75 6.25C16.75 5.42157 17.4216 4.75 18.25 4.75C19.0784 4.75 19.75 5.42157 19.75 6.25Z" fill="#111212"></path><path d="M19.75 18.25C19.75 19.0784 19.0784 19.75 18.25 19.75C17.4216 19.75 16.75 19.0784 16.75 18.25C16.75 17.4216 17.4216 16.75 18.25 16.75C19.0784 16.75 19.75 17.4216 19.75 18.25Z" fill="#111212"></path><path d="M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M7.5 18C7.5 18.8284 6.82843 19.5 6 19.5C5.17157 19.5 4.5 18.8284 4.5 18C4.5 17.1716 5.17157 16.5 6 16.5C6.82843 16.5 7.5 17.1716 7.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 6C19.5 6.82843 18.8284 7.5 18 7.5C17.1716 7.5 16.5 6.82843 16.5 6C16.5 5.17157 17.1716 4.5 18 4.5C18.8284 4.5 19.5 5.17157 19.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 18C19.5 18.8284 18.8284 19.5 18 19.5C17.1716 19.5 16.5 18.8284 16.5 18C16.5 17.1716 17.1716 16.5 18 16.5C18.8284 16.5 19.5 17.1716 19.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path></g></svg>

            <span className='hidden xs:block ml-0 text-sm'>#58490924 </span>
            <span className='hidden xs:block ml-2 text-sm'>09-Nov-2022 </span>
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.7071 14.7071C12.3166 15.0976 11.6834 15.0976 11.2929 14.7071L6.29289 9.70711C5.90237 9.31658 5.90237 8.68342 6.29289 8.29289C6.68342 7.90237 7.31658 7.90237 7.70711 8.29289L12 12.5858L16.2929 8.29289C16.6834 7.90237 17.3166 7.90237 17.7071 8.29289C18.0976 8.68342 18.0976 9.31658 17.7071 9.70711L12.7071 14.7071Z" fill="#000000"></path> </g></svg>
            </button>

            <span className='hidden xs:block ml-2 text-sm text-white'>Weight:  131 gm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Dimensions: 15*15 cm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Location: //cosmetic.overlaid.typicaly </span>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-full mt-4 mr-1'> 
            <span>Order Details</span>
            </button>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-sm text-white rounded-full mt-1 mr-1'> 
            <span>Delivery Details</span>
            </button>
            
             </a>
              
            </div> 

            <div className=" ml-2 mt-8 mr-2">
              <a
                className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group
                }`}
                href="#0"
              >
             
                
             <button className='w-85 l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3'>
            
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M8 7L8.58579 7.58579C9.49129 8.49129 10.7194 9 12 9V9C13.2806 9 14.5087 8.49129 15.4142 7.58579L16 7M16 17L15.4142 16.4142C14.5087 15.5087 13.2806 15 12 15V15C10.7194 15 9.49129 15.5087 8.58579 16.4142L8 17" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M21 6C21 7.65685 19.6569 9 18 9M15 6C15 4.34315 16.3431 3 18 3" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M8.5 6C8.5 4.61929 7.38071 3.5 6 3.5M6 8.5C4.61929 8.5 3.5 7.38071 3.5 6" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 21C16.3431 21 15 19.6569 15 18M18 15C19.6569 15 21 16.3431 21 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M9 18C9 19.6569 7.65685 21 6 21M3 18C3 16.3431 4.34315 15 6 15" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 6L15.4142 8.58579C14.5087 9.49129 14 10.7194 14 12V12C14 13.2806 14.5087 14.5087 15.4142 15.4142L18 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M6 6L8.58579 8.58579C9.49129 9.49129 10 10.7194 10 12V12C10 13.2806 9.49129 14.5087 8.58579 15.4142L6 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M7.75 6.25C7.75 7.07843 7.07843 7.75 6.25 7.75C5.42157 7.75 4.75 7.07843 4.75 6.25C4.75 5.42157 5.42157 4.75 6.25 4.75C7.07843 4.75 7.75 5.42157 7.75 6.25Z" fill="#111212"></path><path d="M7.75 18.25C7.75 19.0784 7.07843 19.75 6.25 19.75C5.42157 19.75 4.75 19.0784 4.75 18.25C4.75 17.4216 5.42157 16.75 6.25 16.75C7.07843 16.75 7.75 17.4216 7.75 18.25Z" fill="#111212"></path><path d="M19.75 6.25C19.75 7.07843 19.0784 7.75 18.25 7.75C17.4216 7.75 16.75 7.07843 16.75 6.25C16.75 5.42157 17.4216 4.75 18.25 4.75C19.0784 4.75 19.75 5.42157 19.75 6.25Z" fill="#111212"></path><path d="M19.75 18.25C19.75 19.0784 19.0784 19.75 18.25 19.75C17.4216 19.75 16.75 19.0784 16.75 18.25C16.75 17.4216 17.4216 16.75 18.25 16.75C19.0784 16.75 19.75 17.4216 19.75 18.25Z" fill="#111212"></path><path d="M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M7.5 18C7.5 18.8284 6.82843 19.5 6 19.5C5.17157 19.5 4.5 18.8284 4.5 18C4.5 17.1716 5.17157 16.5 6 16.5C6.82843 16.5 7.5 17.1716 7.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 6C19.5 6.82843 18.8284 7.5 18 7.5C17.1716 7.5 16.5 6.82843 16.5 6C16.5 5.17157 17.1716 4.5 18 4.5C18.8284 4.5 19.5 5.17157 19.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 18C19.5 18.8284 18.8284 19.5 18 19.5C17.1716 19.5 16.5 18.8284 16.5 18C16.5 17.1716 17.1716 16.5 18 16.5C18.8284 16.5 19.5 17.1716 19.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path></g></svg>

            <span className='hidden xs:block ml-0 text-sm'>#58490924 </span>
            <span className='hidden xs:block ml-2 text-sm'>09-Nov-2022 </span>
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.7071 14.7071C12.3166 15.0976 11.6834 15.0976 11.2929 14.7071L6.29289 9.70711C5.90237 9.31658 5.90237 8.68342 6.29289 8.29289C6.68342 7.90237 7.31658 7.90237 7.70711 8.29289L12 12.5858L16.2929 8.29289C16.6834 7.90237 17.3166 7.90237 17.7071 8.29289C18.0976 8.68342 18.0976 9.31658 17.7071 9.70711L12.7071 14.7071Z" fill="#000000"></path> </g></svg>
            </button>
            
            <span className='hidden xs:block ml-2 text-sm text-white'>Weight:  131 gm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Dimensions: 15*15 cm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Location: //cosmetic.overlaid.typicaly </span>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-full mt-4 mr-1'> 
            <span>Order Details</span>
            </button>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-sm text-white rounded-full mt-1 mr-1'> 
            <span>Delivery Details</span>
            </button>
            
             </a>
              
            </div> 


            <div className=" ml-2 mt-8 mr-2">
              <a
                className={`block relative before:content-[''] before:bg-gray-800 before:absolute before:-z-10 before:inset-0 p-6 group
                }`}
                href="#0"
              >
             
                
               
             <button className='w-85 l-4 btn bg-gray-500 hover:bg-gray-600 text-white rounded-full mb-3'>
            
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M8 7L8.58579 7.58579C9.49129 8.49129 10.7194 9 12 9V9C13.2806 9 14.5087 8.49129 15.4142 7.58579L16 7M16 17L15.4142 16.4142C14.5087 15.5087 13.2806 15 12 15V15C10.7194 15 9.49129 15.5087 8.58579 16.4142L8 17" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M21 6C21 7.65685 19.6569 9 18 9M15 6C15 4.34315 16.3431 3 18 3" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M8.5 6C8.5 4.61929 7.38071 3.5 6 3.5M6 8.5C4.61929 8.5 3.5 7.38071 3.5 6" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 21C16.3431 21 15 19.6569 15 18M18 15C19.6569 15 21 16.3431 21 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M9 18C9 19.6569 7.65685 21 6 21M3 18C3 16.3431 4.34315 15 6 15" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M18 6L15.4142 8.58579C14.5087 9.49129 14 10.7194 14 12V12C14 13.2806 14.5087 14.5087 15.4142 15.4142L18 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M6 6L8.58579 8.58579C9.49129 9.49129 10 10.7194 10 12V12C10 13.2806 9.49129 14.5087 8.58579 15.4142L6 18" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="0.528"></path><path d="M7.75 6.25C7.75 7.07843 7.07843 7.75 6.25 7.75C5.42157 7.75 4.75 7.07843 4.75 6.25C4.75 5.42157 5.42157 4.75 6.25 4.75C7.07843 4.75 7.75 5.42157 7.75 6.25Z" fill="#111212"></path><path d="M7.75 18.25C7.75 19.0784 7.07843 19.75 6.25 19.75C5.42157 19.75 4.75 19.0784 4.75 18.25C4.75 17.4216 5.42157 16.75 6.25 16.75C7.07843 16.75 7.75 17.4216 7.75 18.25Z" fill="#111212"></path><path d="M19.75 6.25C19.75 7.07843 19.0784 7.75 18.25 7.75C17.4216 7.75 16.75 7.07843 16.75 6.25C16.75 5.42157 17.4216 4.75 18.25 4.75C19.0784 4.75 19.75 5.42157 19.75 6.25Z" fill="#111212"></path><path d="M19.75 18.25C19.75 19.0784 19.0784 19.75 18.25 19.75C17.4216 19.75 16.75 19.0784 16.75 18.25C16.75 17.4216 17.4216 16.75 18.25 16.75C19.0784 16.75 19.75 17.4216 19.75 18.25Z" fill="#111212"></path><path d="M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M7.5 18C7.5 18.8284 6.82843 19.5 6 19.5C5.17157 19.5 4.5 18.8284 4.5 18C4.5 17.1716 5.17157 16.5 6 16.5C6.82843 16.5 7.5 17.1716 7.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 6C19.5 6.82843 18.8284 7.5 18 7.5C17.1716 7.5 16.5 6.82843 16.5 6C16.5 5.17157 17.1716 4.5 18 4.5C18.8284 4.5 19.5 5.17157 19.5 6Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path><path d="M19.5 18C19.5 18.8284 18.8284 19.5 18 19.5C17.1716 19.5 16.5 18.8284 16.5 18C16.5 17.1716 17.1716 16.5 18 16.5C18.8284 16.5 19.5 17.1716 19.5 18Z" stroke="#000000" stroke-linecap="round" stroke-width="0.528"></path></g></svg>

            <span className='hidden xs:block ml-0 text-sm'>#58490924 </span>
            <span className='hidden xs:block ml-2 text-sm'>09-Nov-2022 </span>
            <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.7071 14.7071C12.3166 15.0976 11.6834 15.0976 11.2929 14.7071L6.29289 9.70711C5.90237 9.31658 5.90237 8.68342 6.29289 8.29289C6.68342 7.90237 7.31658 7.90237 7.70711 8.29289L12 12.5858L16.2929 8.29289C16.6834 7.90237 17.3166 7.90237 17.7071 8.29289C18.0976 8.68342 18.0976 9.31658 17.7071 9.70711L12.7071 14.7071Z" fill="#000000"></path> </g></svg>
            </button>
            
            <span className='hidden xs:block ml-2 text-sm text-white'>Weight:  131 gm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Dimensions: 15*15 cm </span>
            <span className='hidden xs:block ml-2 text-sm text-white'>Location: //cosmetic.overlaid.typicaly </span>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-full mt-4 mr-1'> 
            <span>Order Details</span>
            </button>
            <button className='w-55 l-4 btn bg-gray-500 hover:bg-gray-600 text-sm text-white rounded-full mt-1 mr-1'> 
            <span>Delivery Details</span>
            </button>
            
             </a>
              
            </div> 




        </div>

      </div>

  );
}

export default DroneHistoryLeft;