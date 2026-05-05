import './PopularDestinations.css'
import { useNavigate } from 'react-router-dom'

// Images
import dubai from "../assets/dubai.jpg";
import thailand from "../assets/thailand.jpg";
import bali from "../assets/bali.jpg";
import singapore from "../assets/singapore.png";
import australia from "../assets/australia.png";
import europe from "../assets/europe.png";
import hongKong from "../assets/hong-kong.png";

function PopularDestinations() {
    const navigate = useNavigate()

    const destinations = [
        {
            image: dubai,
            adjective: 'Dazzling',
            name: 'Dubai'
        },
        {
            image: thailand,
            adjective: 'Twinkling',
            name: 'THAILAND'
        },
        {
            image: bali,
            adjective: 'Enchanting',
            name: 'BALI'
        },
        {
            image: singapore,
            adjective: 'Vibrant',
            name: 'SINGAPORE'
        },
        {
            image: australia,
            adjective: 'Majestic',
            name: 'AUSTRALIA'
        },
        {
            image: europe,
            adjective: 'Timeless',
            name: 'EUROPE'
        },
        {
            image: hongKong,
            adjective: 'Dynamic',
            name: 'HONG KONG'
        }
    ]

    const handleDestinationClick = (destinationName) => {
        if (destinationName === 'Dubai') {
            navigate('/dubai')
        } else if (destinationName === 'THAILAND') {
            navigate('/thailand')
        } else if (destinationName === 'BALI') {
            navigate('/bali')
        } else if (destinationName === 'SINGAPORE') {
            navigate('/singapore')
        } else if (destinationName === 'AUSTRALIA') {
            navigate('/australia')
        } else if (destinationName === 'EUROPE') {
            navigate('/europe')
        } else if (destinationName === 'HONG KONG') {
            navigate('/hong-kong')
        }
    }

    const scrollLeft = () => {
        const container = document.querySelector('.destinations-container');
        container.scrollBy({ left: -300, behavior: 'smooth' });
    }

    const scrollRight = () => {
        const container = document.querySelector('.destinations-container');
        container.scrollBy({ left: 300, behavior: 'smooth' });
    }

    return (
        <section className="popular-destinations">
            <div className="destinations-heading">
                <p className="destinations-label">Popular</p>
                <h2>
                    POPULAR <span>DESTINATIONS</span>
                </h2>
            </div>

            <div className="destinations-wrapper">
                <button className="scroll-btn left" onClick={scrollLeft}>
                    <i className="fas fa-chevron-left"></i>
                </button>

                <div className="destinations-container">
                    {destinations.map((destination, index) => (
                        <div key={index} className="destination-card" onClick={() => handleDestinationClick(destination.name)}>
                            <img src={destination.image} alt={destination.name} className="destination-image" />
                            <div className="destination-info">
                                <p className="destination-adjective">{destination.adjective}</p>
                                <h3 className="destination-name">{destination.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="scroll-btn right" onClick={scrollRight}>
                    <i className="fas fa-chevron-right"></i>
                </button>
            </div>
        </section>
    )
}

export default PopularDestinations
