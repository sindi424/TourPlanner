import React, { useState } from "react";

// Shows the tours that App.js loaded. It doesn't load anything itself,
// otherwise it would have its own copy that doesn't update after a create or delete.
const TourList = ({ tours, loading, error, selectedTourId, onSelectTour, onCreateTour }) => {
    const [searchTerm, setSearchTerm] = useState('');

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    const filteredTours = tours.filter(tour =>
        tour.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h2>Tour List
                <button onClick={onCreateTour} style={{ marginLeft: '10px' }}>Create Tour</button>
            </h2>
            <input
                type="text"
                placeholder="Search tours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ marginBottom: '10px', width: '100%' }}
            />
            <ul>
                {filteredTours.map((tour) => (
                    <li
                        key={tour.id}
                        onClick={() => onSelectTour(tour)}
                        className={tour.id === selectedTourId ? 'selected' : ''}
                    >
                        {tour.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TourList;
