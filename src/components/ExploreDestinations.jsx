import './ExploreDestinations.css'
import { useNavigate } from 'react-router-dom'

// Images
import europe from '../assets/explore-destination/europe.png'
import australia from '../assets/explore-destination/australia.png'
import japan from '../assets/explore-destination/japan.png'
import newZealand from '../assets/explore-destination/newZealand.png'
import turkey from '../assets/explore-destination/turkey.png'
import southAmerica from '../assets/explore-destination/southAmerica.png'

const destinations = [
    {
        image: europe,
        name: 'Europe',
        price: '₹ 2,89,999/-'
    },
    {
        image: australia,
        name: 'Australia',
        price: '₹ 2,48,999/-'
    },
    {
        image: japan,
        name: 'Japan',
        price: '₹ 3,24,999/-'
    },
    {
        image: newZealand,
        name: 'New Zealand',
        price: '₹ 3,49,999/-'
    },
    {
        image: turkey,
        name: 'Turkey',
        price: '₹ 1,39,999/-'
    },
    {
        image: southAmerica,
        name: 'South Africa',
        price: '₹ 2,79,999/-'
    }
]

function ExploreDestinations() {
    const navigate = useNavigate()

    const handleDestinationClick = (destinationName) => {
        const routeMap = {
            'Europe': '/europe',
            'Australia': '/australia',
            'Japan': '/japan',
            'New Zealand': '/newzealand',
            'Turkey': '/turkey',
            'South Africa': '/southafrica'
        }

        const route = routeMap[destinationName]
        if (route) {
            navigate(route)
        }
    }

    return (
        <section className="explore-section">
            <div className="explore-header">
                <p>Explore</p>
                <h2>
                    EXPLORE <span>DESTINATIONS</span>
                </h2>
            </div>

            <div className="explore-grid">
                {destinations.map((destination, index) => (
                    <article
                        key={destination.name}
                        className={`explore-card ${index < 2 ? 'featured' : ''}`.trim()}
                        onClick={() => handleDestinationClick(destination.name)}
                        style={{ cursor: ['Europe', 'Australia', 'Japan', 'New Zealand', 'Turkey', 'South Africa'].includes(destination.name) ? 'pointer' : 'default' }}
                    >
                        <img src={destination.image} alt={destination.name} />
                        <div className="explore-card__info">
                            <h3>{destination.name}</h3>
                            <p>{destination.price}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default ExploreDestinations
