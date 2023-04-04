import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';
import DeleteButton from '../partials/actions/DeleteButton';
import DateSelect from '../components/DateSelect';
import FilterButton from '../components/DropdownFilter';
import HisTable from '../partials/orders/HisTable';
import PaginationClassic from '../components/PaginationClassic';
import HisCard from '../partials/dashboard/HisCard';
import HisCard2 from '../partials/dashboard/HisCard2';
import HisCard3 from '../partials/dashboard/HisCard3';;

function HIS_Dashboard() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleSelectedItems = (selectedItems) => {
    setSelectedItems([...selectedItems]);
  };

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Content area */}
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        {/*  Site header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main>
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            {/* Cards */}
            <div className="grid grid-cols-12 gap-6">

            {/* Line chart (Accelth Plus) */}
            <HisCard />
            <HisCard2 />
            <HisCard3 />
            
        </div>

     </div>
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            {/* Page header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">

              {/* Left: Title */}

              {/* Right: Actions */}

            </div>

            {/* Table */}
            <HisTable selectedItems={handleSelectedItems} />

            {/* Pagination */}
            <div className="mt-8">
              <PaginationClassic />
            </div>

          </div>
        </main>

      </div>

    </div>
  );
}

export default HIS_Dashboard;