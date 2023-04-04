import React from 'react';
import { Link } from 'react-router-dom';
import LineChart from '../../charts/LineChart01';
import Icon from '../../images/meetup-photo-03.jpg';
import EditMenu from '../../components/DropdownEditMenu';

// Import utilities
import { tailwindConfig, hexToRGB } from '../../utils/Utils';

function DashboardCard01() {
  return (
    <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white shadow-lg rounded-sm border border-slate-200">
      
      {/* Chart built with Chart.js 3 */}
      <div className="grow">
        {/* Change the height attribute to adjust the chart height
         /Users/prakhartripathi/Desktop/React Projects/Accelth/AccelthHIS/src/images/meetup-photo-03.jpg*/}
      <img src={Icon} width="100%" height="100%" alt="Icon 02" />
      </div>
    </div>
  );
}

export default DashboardCard01;
