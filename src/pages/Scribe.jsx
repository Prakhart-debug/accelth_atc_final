import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';
import DeleteButton from '../partials/actions/DeleteButton';
import DateSelect from '../components/DateSelect';
import FilterButton from '../components/DropdownFilter';
import OrdersTable from '../partials/orders/OrdersTable';
import PaginationClassic from '../components/PaginationClassic';
import ScribeRight from '../partials/community/ScribeRight'

function Scribe() {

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
        <Link to="/newscribe" button className="btn bg-indigo-500 hover:bg-indigo-600 text-white">
                  <svg className="w-20 h-6 fill-current opacity-50 shrink-0" viewBox="0 0 16 16">
                    <path d="M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z" />
                  </svg>
                  <span className="hidden xs:block ml-2">New Scribe</span>
                </Link>
          <div className="relative flex">

            {/* Table */}
            <OrdersTable selectedItems={handleSelectedItems} />

            <ScribeRight />


          </div>
        </main>

      </div>

    </div>
  );
}

export default Scribe;