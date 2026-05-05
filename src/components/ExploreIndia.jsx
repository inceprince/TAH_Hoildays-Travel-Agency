import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ExploreIndia.css';

// Images
import ladakh from '../assets/explore-india/ladakh.png'
import northSea from '../assets/explore-india/northSea.png'
import nepal from '../assets/explore-india/nepal.png'
import andaman from '../assets/explore-india/andaman.png'
import kashmir from '../assets/explore-india/kashmir.png'
import goa from '../assets/explore-india/goa.png'
import himachal from '../assets/explore-india/himachal.png'
import kerala from '../assets/explore-india/kerala.png'

const ExploreIndia = () => {
    const navigate = useNavigate();

    const handleDestinationClick = (destinationName) => {
        const routeMap = {
            'Ladakh': '/ladakh',
            'North Sea': '/northsea',
            'Nepal': '/nepal',
            'Andaman': '/andaman',
            'Kashmir': '/kashmir'
        }

        const route = routeMap[destinationName]
        if (route) {
            navigate(route)
        }
    }

    const destinations = [
        {
            id: 1,
            name: 'Ladakh',
            image: ladakh,
            description: 'Land of High Passes'
        },
        {
            id: 2,
            name: 'North Sea',
            image: northSea,
            description: 'Majestic Mountains'
        },
        {
            id: 3,
            name: 'Nepal',
            image: nepal,
            description: 'Himalayan Paradise'
        },
        {
            id: 4,
            name: 'Andaman',
            image: andaman,
            description: 'Island Paradise'
        },
        {
            id: 5,
            name: 'Kashmir',
            image: kashmir,
            description: 'Paradise on Earth'
        },
        {
            id: 6,
            name: 'Goa',
            image: goa,
            description: 'Beach Paradise'
        },
        {
            id: 7,
            name: 'Himachal',
            image: himachal,
            description: 'Land of Gods'
        },
        {
            id: 8,
            name: 'Kerala',
            image: kerala,
            description: 'God\'s Own Country'
        }
    ];

    return (
        <section className="india-section">
            <div className="india-header">
                <p className="india-label">EXPLORE</p>
                <h2 className="india-heading">Explore <span>India</span></h2>
            </div>

            <div className="india-grid">
                {destinations.map((destination) => (
                    <div
                        key={destination.id}
                        className="india-card"
                        onClick={() => handleDestinationClick(destination.name)}
                        style={{ cursor: ['Ladakh', 'North Sea', 'Nepal', 'Andaman'].includes(destination.name) ? 'pointer' : 'default' }}
                    >
                        <div className="india-card-image">
                            <img src={destination.image} alt={destination.name} />
                        </div>
                        <div className="india-card-content">
                            <h3 className="india-card-title">{destination.name}</h3>
                            <p className="india-card-description">{destination.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ExploreIndia;
