// import "./styles.css";
import { useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { Icon } from 'leaflet';

type MapProps = {
  id: string;
  lat: number; // Required number
  lng: number; // Required number
};

// Define a type for marker data
// type MarkerData = {
//   geocode: [number, number];
//   popUp: string;
// };

// create custom icon
const customIcon = new Icon({
  // iconUrl: "https://cdn-icons-png.flaticon.com/512/447/447031.png",
  iconUrl: '/assets/icons/map-marker.svg',
  iconSize: [38, 38], // size of the icon
});

// custom cluster icon
// const createClusterCustomIcon = function (cluster: string) {
//   return new divIcon({
//     html: `<span class="cluster-icon">${cluster.getChildCount()}</span>`,
//     className: 'custom-marker-cluster',
//     iconSize: point(33, 33, true),
//   });
// };

// Define the array of markers with proper types
// const markers: MarkerData[] = [
//   {
//     geocode: [48.86, 2.3522],
//     popUp: 'Hello, I am pop up 1',
//   },
//   {
//     geocode: [48.85, 2.3522],
//     popUp: 'Hello, I am pop up 2',
//   },
//   {
//     geocode: [48.855, 2.34],
//     popUp: 'Hello, I am pop up 3',
//   },
// ];
// ZoomButton component

// ZoomButton component
type ZoomButtonProps = {
  lat?: number;
  lng?: number;
};

const ZoomButton: React.FC<ZoomButtonProps> = ({ lat, lng }) => {
  const map = useMap();
  const [zoomLevel, setZoomLevel] = useState(13);

  const handleZoomClick = () => {
    if (lat !== undefined && lng !== undefined) {
      const newZoomLevel = zoomLevel === 13 ? 18 : 13;
      map.flyTo([lat, lng], newZoomLevel);
      setZoomLevel(newZoomLevel);
    }
  };

  return (
    <button
      className={`absolute left-11 z-50 text-white hover:shadow-xl transition transform hover:scale-105 border border-white ${
        zoomLevel === 13 ? 'bg-green-500 top-3' : 'bg-rose-500 top-10'
      } p-2 rounded`}
      style={{ zIndex: 1000 }} // Ensure this is higher than the map's z-index
      onClick={handleZoomClick}
    >
      {zoomLevel === 13 ? 'Zoom in' : 'Zoom out'}
    </button>
  );
};

// Define your component using the props type
const Map: React.FC<MapProps> = ({ lat, lng, id }) => {
  return (
    <>
      <MapContainer className="h-full w-full" center={[lat, lng]} zoom={13}>
        {/* OPEN STREEN MAPS TILES */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* WATERCOLOR CUSTOM TILES */}
        {/* <TileLayer
        attribution='Map tiles by <a href="http://stamen.com">Stamen Design</a>, <a href="http://creativecommons.org/licenses/by/3.0">CC BY 3.0</a> &mdash; Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://stamen-tiles-{s}.a.ssl.fastly.net/watercolor/{z}/{x}/{y}.jpg"
      /> */}
        {/* GOOGLE MAPS TILES */}
        {/* <TileLayer
          attribution="Google Maps"
          url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}" // regular
          // url="http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}" // satellite
          // url="http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}" // terrain
          maxZoom={20}
          subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
        /> */}

        <MarkerClusterGroup
        // chunkedLoading
        // iconCreateFunction={createClusterCustomIcon}
        >
          {/* MMapMaping through the markers */}
          {/* {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.geocode} icon={customIcon}>
            <Popup>{marker.popUp}</Popup>
          </Marker>
        ))} */}

          {/* Hard coded markers */}
          <Marker position={[lat, lng]} icon={customIcon}>
            <Popup>
              {id}
              <br /> {lat}, {lng}
            </Popup>
          </Marker>
          {/* <Marker position={[51.504, -0.1]} icon={customIcon}>
          <Popup>This is popup 2</Popup>
        </Marker>
        <Marker position={[51.5, -0.09]} icon={customIcon}>
          <Popup>This is popup 3</Popup>
        </Marker> */}
        </MarkerClusterGroup>
        <ZoomButton lat={lat} lng={lng} />
      </MapContainer>
    </>
  );
};
export default Map;
