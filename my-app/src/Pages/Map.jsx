import {What3wordsAutosuggest,What3wordsMap} from "@what3words/react-components";
import React from "react";

const API_KEY = "X8GHWHLX";
const MAP_API_KEY = "AIzaSyA5F6RN_yrV5QH3UzsGCET4ORHNJEwPUBA";

export default function Map() {
  return (
    <What3wordsMap
      api_key={API_KEY}
      map_api_key={MAP_API_KEY}
      zoom={18}
      selected_zoom={20}
      lat={13.351778}
      lng={74.786898}
      search_control_position={2}
      map_type_control={true}
      zoom_control={true}
      fullscreen_control={true}
      fullscreen_control_position={3}
      current_location_control_position={9}
      disable_default_ui={true}
      map_type_id="satellite"
      
      //words="filled.count.soap"
    >
      <div slot="map" style={{ width: "100%", height: "97vh" }} />
      <div slot="search-control" style={{ margin: "10px 0 0 10px" }}>
        <What3wordsAutosuggest>
          <input
            type="text"
            placeholder="Find your address"
            style={{ width: "300px" }}
            autoComplete="on"
          />
        </What3wordsAutosuggest>
      </div>
    </What3wordsMap>
  );
}
