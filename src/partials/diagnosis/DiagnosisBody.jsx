import React from 'react';

import ProfileBg from '../../images/profile-bg.jpg';
import UserAvatar from '../../images/user-128-01.jpg';
import Icon02 from '../../images/icon-02.svg';
import Icon03 from '../../images/icon-03.svg';
import UserImage01 from '../../images/avatar-01.jpg';
import UserImage02 from '../../images/avatar-02.jpg';
import UserImage03 from '../../images/avatar-03.jpg';
import UserImage04 from '../../images/avatar-04.jpg';
import UserImage05 from '../../images/avatar-05.jpg';
import UserImage06 from '../../images/avatar-06.jpg';
import FeedImage01 from '../../images/brainimg.jpg';

function DiagnosisBody({
  profileSidebarOpen,
  setProfileSidebarOpen
}) {
  return (
    <div
      className={`grow flex flex-col md:translate-x-0 transition-transform duration-300 ease-in-out ${
        profileSidebarOpen ? 'translate-x-1/3' : 'translate-x-0'
      }`}
    >
      <div className="relative !my-4">
            <img className=" ml-2" src={FeedImage01} width="650" height="20" alt="" />
        </div>
      <div className="bg-white shadow-md rounded border border-slate-200 p-5">
    
        {/* Body */}
        <div className="text-sm text-slate-800 space-y-2 mb-5">
          <h3 className='font-bold'>A neurological exam:</h3>
          <p>A neurological exam tests different parts of your brain to see how they're working. This exam may include checking your vision, hearing, balance, coordination, strength and reflexes. If you have trouble in one or more areas, this is a clue for your health care provider. A neurological exam doesn't detect a brain tumor. But it helps your provider understand what part of your brain might be having a problem.</p>
          <h3 className='font-bold'>Head CT scan</h3>
          <p> A computed tomography scan, also called a CT scan, uses X-rays to make pictures. It's widely available, and results come back quickly. So CT might be the first imaging test that's done if you have headaches or other symptoms that have many possible causes. A CT scan can detect problems in and around your brain. The results give your health care provider clues to decide what test to do next. If your provider thinks your CT scan shows a brain tumor, you might need a brain MRI.</p>
          <h3 className='font-bold'>Brain MRI</h3>
          <p>Magnetic resonance imaging, also called MRI, uses strong magnets to create pictures of the inside of the body. MRI is often used to detect brain tumors because it shows the brain more clearly than do other imaging tests.

        Often a dye is injected into a vein in the arm before an MRI. The dye makes clearer pictures. This makes it easier to see smaller tumors. It can help your health care team see the difference between a brain tumor and healthy brain tissue.

        Sometimes you need a special type of MRI to create more-detailed pictures. One example is functional MRI. This special MRI shows which parts of the brain control speaking, moving and other important tasks. This helps your health care provider plan surgery and other treatments.

        Another special MRI test is magnetic resonance spectroscopy. This test uses MRI to measure levels of certain chemicals in the tumor cells. Having too much or too little of the chemicals might tell your health care team about the kind of brain tumor you have.

        Magnetic resonance perfusion is another special type of MRI. This test uses MRI to measure the amount of blood in different parts of the brain tumor. The parts of the tumor that have a higher amount of blood may be the most active parts of the tumor. Your health care team uses this information to plan your treatment.</p>
        </div>
        
      </div>
            
    </div>
    
  );
}

export default DiagnosisBody;
