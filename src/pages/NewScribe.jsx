import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

import MeetupImage from '../images/scribe.jpg';
import MeetupPhoto01 from '../images/meetup-photo-01.jpg';
import MeetupPhoto02 from '../images/meetup-photo-02.jpg';
import MeetupPhoto03 from '../images/meetup-photo-03.jpg';
import MeetupThumb from '../images/meetups-thumb-02.jpg';
import UserImage01 from '../images/user-32-01.jpg';
import UserImage02 from '../images/user-32-02.jpg';
import UserImage03 from '../images/user-32-03.jpg';
import UserImage04 from '../images/user-32-04.jpg';
import UserImage05 from '../images/user-32-05.jpg';
import UserImage06 from '../images/user-32-06.jpg';
import UserImage07 from '../images/user-32-07.jpg';
import UserImage08 from '../images/user-32-08.jpg';
import Avatar02 from '../images/avatar-02.jpg';
import Avatar03 from '../images/avatar-03.jpg';
import Avatar04 from '../images/avatar-04.jpg';
import ScribeRight from '../partials/community/ScribeRight';
import NewScribeRight from '../partials/community/NewScribeRight';

function NewScribe() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Content area */}
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        {/*  Site header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main>
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full">
            {/* Page content */}
            <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:space-x-8 xl:space-x-16">
              {/* Content */}
              <div>

                {/* Image */}
                <figure className="mb-6">
                  <img className="w-full rounded-sm" src={MeetupImage} width="640" height="360" alt="Meetup" />
                </figure>

                {/* Post content */}
                <div>
                  <h2 className="text-xl leading-snug text-indigo-500 mb-2">Doctor</h2>
                  <p className="mb-6">In the meantime, there are some things you can do to manage your symptoms. You can try taking over-the-counter pain medication or anti-inflammatory drugs. You can also try using heat or cold therapy to help reduce pain and inflammation.</p>
                  <p className="mb-6">
                  I recommend that we do some blood tests and imaging to check for any inflammation or damage to your joints.
                  </p>
                  <h2 className="text-xl leading-snug text-amber-500 mb-2">Patient</h2>
                  <p className="mb-6"> Are there any lifestyle changes I can make to help with my symptoms?</p>
                  <h2 className="text-xl leading-snug text-indigo-500 mb-2">Doctor</h2>
                  <p className="mb-6">Yes, maintaining a healthy weight and engaging in regular exercise can help reduce the strain on your joints. You can also try incorporating more anti-inflammatory foods like fish, nuts, and berries into your diet.</p>
                </div>

              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <NewScribeRight />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default NewScribe;