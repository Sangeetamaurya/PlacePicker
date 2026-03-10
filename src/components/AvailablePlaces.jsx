import Places from "./Places.jsx";
import { useState, useEffect } from "react";
import ErrorPage from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";
import { fetchAvailablePlaces } from "../http.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [avaliablePlace, setAvaliablePlace] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    async function fetchPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchAvailablePlaces();
        navigator.geolocation.getCurrentPosition((position) => {
          const sortedPlaces = sortPlacesByDistance(
            places,
            position.coords.latitude,
            position.coords.longitude,
          );
          setAvaliablePlace(sortedPlaces);
          setIsFetching(false);
        });
      } catch (error) {
        setError(error.message);
        setIsFetching(false);
      }
    }
    fetchPlaces();
  }, []);
  if (error) {
    return (
      <ErrorPage title="An error occurred!" message={error}/>
    );
  }

  return (
    <Places
      title="Available Places"
      places={avaliablePlace}
      isLoading={isFetching}
      loadingText="Fetching available places..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
