import React from 'react'
import '../css/maps.css'
import { GoogleMap, LoadScript } from '@react-google-maps/api';

const containerStyle = {
  width: '700px',
  height: '700px'
};

// const center = {
//   lat: -3.745,
//   lng: -38.523
// };

function MyComponent() {
  return (
    
    // <div className=" bg-slate-200 px-48 py-10">
    <LoadScript
      googleMapsApiKey="AIzaSyA5F6RN_yrV5QH3UzsGCET4ORHNJEwPUBA"
    >
      <GoogleMap
        zoom={15}
        center={{lat: 13.3477, lng: 74.7929}} 
        mapContainerClassName='map-container'
      >
        { /* Child components, such as markers, info windows, etc. */ }
        
      </GoogleMap>
    </LoadScript>
    //</div>
    
  )
}

export default React.memo(MyComponent)