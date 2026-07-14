import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useEffect, useState } from "react";

const containerStyle = {
  width: "100%",
  height: "350px",
};

export default function MapPicker({ onLocationSelect }) {
  const [center, setCenter] = useState({
    lat: 28.6139,
    lng: 77.209,
  });

  const [marker, setMarker] = useState(center);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          setCenter(loc);
          setMarker(loc);

          getAddress(loc.lat, loc.lng);
        },
        () => {
          console.log("Location permission denied");
        },
      );
    }
  }, []);

  const getAddress = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${
          import.meta.env.VITE_GOOGLE_MAPS_API_KEY
        }`,
      );

      const data = await res.json();

      if (data.results.length > 0) {
        const result = data.results[0];

        let city = "";
        let pincode = "";

        result.address_components.forEach((item) => {
          if (item.types.includes("locality")) {
            city = item.long_name;
          }

          if (item.types.includes("postal_code")) {
            pincode = item.long_name;
          }
        });

        onLocationSelect({
          address: result.formatted_address,
          city,
          pincode,
          lat_map: lat,
          long_map: lng,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const onDragEnd = (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    setMarker({
      lat,
      lng,
    });

    getAddress(lat, lng);
  };
  console.log("MAP KEY:", import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  return (
    <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={16}>
        <Marker position={marker} draggable onDragEnd={onDragEnd} />
      </GoogleMap>
    </LoadScript>
  );
}

// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
// import { useEffect, useState } from "react";

// const containerStyle = {
//   width: "100%",
//   height: "350px",
// };

// const DEFAULT_LOCATION = {
//   lat: 28.6266,
//   lng: 77.3723,
// };

// export default function MapPicker({ onLocationSelect }) {
//   const [center, setCenter] = useState(DEFAULT_LOCATION);
//   const [marker, setMarker] = useState(DEFAULT_LOCATION);

//   useEffect(() => {
//     if (!navigator.geolocation) {
//       sendDefault();
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const loc = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         };

//         setCenter(loc);
//         setMarker(loc);

//         getAddress(loc.lat, loc.lng);
//       },
//       () => {
//         sendDefault();
//       },
//     );
//   }, []);

//   const sendDefault = () => {
//     setCenter(DEFAULT_LOCATION);
//     setMarker(DEFAULT_LOCATION);

//     onLocationSelect({
//       address: "Sector 62, Noida",
//       city: "Noida",
//       pincode: "201309",
//       lat_map: DEFAULT_LOCATION.lat,
//       long_map: DEFAULT_LOCATION.lng,
//     });
//   };

//   const getAddress = async (lat, lng) => {
//     try {
//       const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

//       if (!key) {
//         sendDefault();
//         return;
//       }

//       const res = await fetch(
//         `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${key}`,
//       );

//       const data = await res.json();

//       if (data.status !== "OK" || !data.results.length) {
//         sendDefault();
//         return;
//       }

//       const result = data.results[0];

//       let city = "";
//       let pincode = "";

//       result.address_components.forEach((item) => {
//         if (item.types.includes("locality")) {
//           city = item.long_name;
//         }

//         if (item.types.includes("postal_code")) {
//           pincode = item.long_name;
//         }
//       });

//       onLocationSelect({
//         address: result.formatted_address,
//         city,
//         pincode,
//         lat_map: lat,
//         long_map: lng,
//       });
//     } catch (err) {
//       console.log(err);

//       sendDefault();
//     }
//   };

//   const onDragEnd = (e) => {
//     const lat = e.latLng.lat();
//     const lng = e.latLng.lng();

//     setMarker({
//       lat,
//       lng,
//     });

//     getAddress(lat, lng);
//   };

//   return (
//     <LoadScript
//       googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""}
//     >
//       <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={16}>
//         <Marker position={marker} draggable onDragEnd={onDragEnd} />
//       </GoogleMap>
//     </LoadScript>
//   );
// }
