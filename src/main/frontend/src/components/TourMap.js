import React, { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Shows the route of a tour on a map.
// The backend sends the route as a list of [latitude, longitude] points.
const TourMap = ({ tourId }) => {
    const [route, setRoute] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadRoute = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get(`/route/${tourId}`);
                setRoute(response.data);
            } catch (err) {
                console.error("Error loading the route", err);
                setError("Could not load the route.");
            }
            setLoading(false);
        };

        loadRoute();
    }, [tourId]);

    if (loading) return <p>Loading map...</p>;
    if (error) return <p>{error}</p>;
    if (route.length === 0) return <p>No route found for this tour.</p>;

    const start = route[0];
    const end = route[route.length - 1];

    return (
        // "bounds" zooms the map so the whole route fits in.
        // "key" makes React build a new map when you pick another tour.
        <MapContainer key={tourId} bounds={route} style={{ height: "300px", marginTop: "10px" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Polyline positions={route} pathOptions={{ color: "blue", weight: 4 }} />

            {/* Circles instead of the default pin icons, those need extra setup to show up */}
            <CircleMarker center={start} radius={8} pathOptions={{ color: "green" }}>
                <Tooltip>Start</Tooltip>
            </CircleMarker>
            <CircleMarker center={end} radius={8} pathOptions={{ color: "red" }}>
                <Tooltip>Finish</Tooltip>
            </CircleMarker>
        </MapContainer>
    );
};

export default TourMap;
