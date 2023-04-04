import React from 'react';

import FeedImage01 from '../../images/brainimg1.jpg';
import FeedImage02 from '../../images/brainimg2.jpg';
import FeedImage03 from '../../images/brainimg3.jpg';

function DiagnosisSidebar({
  profileSidebarOpen,
  setProfileSidebarOpen
}) {
  return (
    <div
      id="profile-sidebar"
      className={`absolute z-20 top-0 bottom-0 w-full md:w-auto md:static md:top-auto md:bottom-auto -mr-px md:translate-x-0 transition-transform duration-200 ease-in-out ${
        profileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="sticky top-16 bg-white overflow-x-hidden overflow-y-auto no-scrollbar shrink-0 border-r border-slate-200 md:w-72 xl:w-80 h-[calc(100vh-64px)]">
        <div className="relative !my-4">
            <img className=" ml-2" src={FeedImage01} width="300" height="20" alt="" />
            <img className=" mt-2 ml-2" src={FeedImage02} width="300" height="20" alt="" />
            <img className=" mt-2 ml-2" src={FeedImage03} width="300" height="20" alt="" />
        </div>
      </div>
    </div>
  );
}

export default DiagnosisSidebar;