import './TrendingOffers.css'
import { useNavigate } from 'react-router-dom'

// Images
import turkey from '../assets/trending-offers/turkey.png'
import mauritius from '../assets/trending-offers/mauritius.png'
import maldives from '../assets/trending-offers/maldives.png'
import europe from '../assets/trending-offers/europe.png'
import dubai from '../assets/trending-offers/dubai.png'
import thailand from '../assets/trending-offers/thailand.png'
import bali from '../assets/trending-offers/bali.png'
import vietnam from '../assets/trending-offers/vietnam.jpg'

const offers = [
    {
        image: turkey,
        destination: 'Turkey',
        price: '₹1,29,999/- Onwards'
    },
    {
        image: mauritius,
        destination: 'Mauritius',
        price: '₹89,999/- Onwards'
    },
    {
        image: maldives,
        destination: 'Maldives',
        price: '₹1,00,999/- Onwards'
    },
    {
        image: europe,
        destination: 'Europe',
        price: '₹2,79,999/- Onwards'
    },
    {
        image: dubai,
        destination: 'Dubai',
        price: '₹79,999/- Onwards'
    },
    {
        image: thailand,
        destination: 'Thailand',
        price: '₹69,999/- Onwards'
    },
    {
        image: bali,
        destination: 'Bali',
        price: '₹74,999/- Onwards'
    },
    {
        image: vietnam,
        destination: 'Vietnam',
        price: '₹64,999/- Onwards'
    }
]

function TrendingOffers() {
    const navigate = useNavigate()

    const handleOfferClick = (destination) => {
        const routeMap = {
            'Europe': '/europe',
            'Dubai': '/dubai',
            'Thailand': '/thailand',
            'Bali': '/bali',
            'Turkey': '/turkey',
            'Mauritius': '/mauritius',
            'Maldives': '/maldives',
            'Vietnam': '/vietnam'
        }

        const route = routeMap[destination]
        if (route) {
            navigate(route)
        }
    }

    return (
        <section className="offer-showcase">
            <div className="offer-headline">
                <p className="offer-tagline">Trending</p>
                <h2 className="offer-heading">
                    TRENDING <span>OFFERS</span>
                </h2>
            </div>

            <div className="offer-track-wrapper">
                <div className="offer-track">
                    {offers.map(offer => (
                        <article
                            key={offer.destination}
                            className={`offer-slide ${['Europe', 'Dubai', 'Thailand', 'Bali', 'Turkey', 'Mauritius', 'Maldives'].includes(offer.destination) ? 'clickable' : ''}`}
                            onClick={() => handleOfferClick(offer.destination)}
                        >
                            <img src={offer.image} alt={offer.destination} />
                            <div className="offer-slide-info">
                                <span className="offer-slide-price">{offer.price}</span>
                                <h3>{offer.destination}</h3>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TrendingOffers
