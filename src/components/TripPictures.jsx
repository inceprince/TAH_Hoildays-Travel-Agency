import React from 'react';
import './TripPictures.css';

const TripPictures = () => {
    const trips = [
        {
            id: 1,
            name: 'Island Escape',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
            description: 'Soft shores, clear blue water, and slow days made for unforgettable travel stories'
        },
        {
            id: 2,
            name: 'Mountain Retreat',
            image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
            description: 'Snowy peaks, quiet valleys, and wide open views for peaceful escapes'
        },
        {
            id: 3,
            name: 'Golden City Trails',
            image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
            description: 'Warm city lights, iconic skylines, and evenings that feel cinematic'
        }
    ];

    return (
        <section className="trip-section">
            <div className="trip-header">
                <h2 className="trip-heading">Unforgettable Journeys, <span>Captured in Moments</span></h2>
            </div>

            <div className="trip-grid">
                {trips.map((trip) => (
                    <div key={trip.id} className="trip-card">
                        <div className="trip-card-image">
                            <img src={trip.image} alt={trip.name} />
                        </div>
                        <div className="trip-card-content">
                            <h3 className="trip-card-title">{trip.name}</h3>
                            <p className="trip-card-description">{trip.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TripPictures;
