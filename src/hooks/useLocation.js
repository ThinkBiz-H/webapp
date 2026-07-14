import { useEffect, useState } from "react";

export default function useLocation() {
  const [location, setLocation] = useState({
    city: "Getting Location...",
    address: "Please wait...",
    lat: null,
    lng: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({
        city: "Not Supported",
        address: "Geolocation not supported",
        lat: null,
        lng: null,
      });

      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
          );

          const data = await response.json();

          setLocation({
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.suburb ||
              "Current Location",

            address: data.display_name,

            lat: latitude,

            lng: longitude,
          });
        } catch (err) {
          setLocation({
            city: "Current Location",

            address: `${latitude}, ${longitude}`,

            lat: latitude,

            lng: longitude,
          });
        }
      },

      () => {
        setLocation({
          city: "Permission Denied",

          address: "Enable location permission",

          lat: null,

          lng: null,
        });
      },
    );
  }, []);

  return location;
}
