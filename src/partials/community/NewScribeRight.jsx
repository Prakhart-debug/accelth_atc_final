import React from 'react';

import UserImage from '../../images/user-40-04.jpg';

function NewScribeRight() {
  return (
    <div className="w-full hidden xl:block xl:w-72">
      <div className="lg:h-[calc(100vh-64px)]">

        
            {/* Block 2 */}
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
            <form className="relative">
              <label htmlFor="profile-search" className="sr-only">
                Search
              </label>
              <input id="profile-search" className="form-input w-full pl-9 focus:border-slate-300" type="search" placeholder="Search…" />
              <button className="absolute inset-0 right-auto group" type="submit" aria-label="Search">
                <svg
                  className="w-4 h-4 shrink-0 fill-current text-slate-400 group-hover:text-slate-500 ml-3 mr-2"
                  viewBox="0 0 16 16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 14c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7zM7 2C4.243 2 2 4.243 2 7s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5z" />
                  <path d="M15.707 14.293L13.314 11.9a8.019 8.019 0 01-1.414 1.414l2.393 2.393a.997.997 0 001.414 0 .999.999 0 000-1.414z" />
                </svg>
              </button>
            </form>
            <h2 className="text-xl leading-snug text-indigo-500 mt-2 mb-2">Doctor</h2>
                  <p className="mb-6 text-xs">Hello, how can I assist you today?</p>
                  <h2 className="text-xl leading-snug text-amber-500 mb-2">Patient</h2>
                  <p className="mb-6 text-xs"> Hi doctor, I've been experiencing some joint pain and stiffness lately. It's really starting to affect my ability to move around.</p>
                  <h2 className="text-xl leading-snug text-indigo-500 mb-2">Doctor</h2>
                  <p className="mb-6 text-xs"> I see. Can you tell me more about the location and nature of the pain?</p>
                  <h2 className="text-xl leading-snug text-amber-500 mb-2">Patient</h2>
                  <p className="mb-6 text-xs"> It's mostly in my knees and elbows, and it's a dull, achy pain. The joints feel stiff and it's hard to move them without discomfort.</p>
                  <h2 className="text-xl leading-snug text-indigo-500 mb-2">Doctor</h2>
                  <p className="mb-6 text-xs"> I suspect that you might have arthritis. To be sure, I recommend that we do some blood tests and imaging to check for any inflammation or damage to your joints.</p>
                  <h2 className="text-xl leading-snug text-amber-500 mb-2">Patient</h2>
                  <p className="mb-6 text-xs"> Okay, that sounds good.</p>
              <div className="mt-4">
                <button className="btn-sm w-full bg-white border-slate-200 hover:border-slate-300 text-indigo-500 shadow-none">View All</button>
              </div>
            </div>
      </div>
    </div>
  );
}

export default NewScribeRight;