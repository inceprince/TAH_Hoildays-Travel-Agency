import { useState } from 'react'
import Footer from '../Footer'
import CallButton from '../CallButton'
import InquiryForm from '../InquiryForm'
import './Honeymoon.css'

// Images
import heroImage from '../../assets/images-themes/honeymoon/home-honeymoon.jpg';
import package1 from '../../assets/images-themes/honeymoon/bali.jpg'
import package2 from '../../assets/images-themes/honeymoon/maldives.jpg'
import package3 from '../../assets/images-themes/honeymoon/switzerland.jpg'
import package4 from '../../assets/images-themes/honeymoon/paris.jpg'
import package5 from '../../assets/images-themes/honeymoon/santorini.jpg'
import package6 from '../../assets/images-themes/honeymoon/venice.jpg'


const Honeymoon = () => {
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState('');

    const openInquiryForm = (packageName) => {
        setSelectedPackage(packageName);
        setIsInquiryOpen(true);
    };

    const closeInquiryForm = () => {
        setIsInquiryOpen(false);
        setSelectedPackage('');
    };

    const romanticDestinations = [
        {
            id: 1,
            title: 'Bali',
            subtitle: 'Island of Gods',
            description: 'Tropical paradise with pristine beaches and ancient temples',
            price: '85,999',
            image: package1,
            includesFlight: true,
            highlights: ['Beach Villas', 'Couple Spa', 'Sunset Dinners']
        },
        {
            id: 2,
            title: 'Maldives',
            subtitle: 'Ocean Paradise',
            description: 'Overwater bungalows and crystal clear waters',
            price: '1,45,999',
            image: package2,
            includesFlight: true,
            highlights: ['Water Villas', 'Private Beach', 'Candlelight Dinners']
        },
        {
            id: 3,
            title: 'Switzerland',
            subtitle: 'Alpine Romance',
            description: 'Snow-capped mountains and charming villages',
            price: '2,25,999',
            image: package3,
            includesFlight: true,
            highlights: ['Mountain Views', 'Chalet Stays', 'Scenic Trains']
        },
        {
            id: 4,
            title: 'Paris',
            subtitle: 'City of Love',
            description: 'Romantic streets, iconic landmarks, and fine dining',
            price: '1,85,999',
            image: package4,
            includesFlight: true,
            highlights: ['Eiffel Tower', 'River Cruises', 'Wine Tours']
        },
        {
            id: 5,
            title: 'Santorini',
            subtitle: 'Greek Island Beauty',
            description: 'White-washed buildings and stunning sunsets',
            price: '1,65,999',
            image: package5,
            includesFlight: true,
            highlights: ['Sunset Views', 'Wine Tasting', 'Beach Clubs']
        },
        {
            id: 6,
            title: 'Venice',
            subtitle: 'Floating City',
            description: 'Canal rides and historic romance',
            price: '1,75,999',
            image: package6,
            includesFlight: true,
            highlights: ['Gondola Rides', 'Historic Sites', 'Italian Cuisine']
        }
    ];

    return (
        <div className="honeymoon">
            {/* Hero Section */}
            <div className="honeymoon-hero-wrapper">
                <img
                    src={heroImage}
                    alt="Honeymoon Packages"
                    className="honeymoon-hero-image"
                />
                <div className="honeymoon-hero-overlay">
                    <div className="honeymoon-hero-content">
                        <h1 className="honeymoon-hero-title">Honeymoon</h1>
                        <p className="honeymoon-hero-subtitle">Celebrate Your Love in Paradise</p>
                        <button
                            className="honeymoon-hero-btn"
                            onClick={() => openInquiryForm('Honeymoon Romance')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Romantic Destinations Section */}
            <div className="honeymoon-main-container">
                <div className="honeymoon-section-header">
                    <h2 className="honeymoon-section-title">ROMANTIC DESTINATIONS</h2>
                </div>
                <div className="honeymoon-romantic-grid">
                    {romanticDestinations.map((dest) => (
                        <div key={dest.id} className="honeymoon-romantic-card">
                            <div className="honeymoon-romantic-image-wrapper">
                                <img src={dest.image} alt={dest.title} className="honeymoon-romantic-image" />
                                <div className="honeymoon-romantic-overlay"></div>
                            </div>
                            <div className="honeymoon-romantic-details">
                                <h3 className="honeymoon-romantic-name">{dest.title}</h3>
                                <p className="honeymoon-romantic-subtitle">{dest.subtitle}</p>
                                <p className="honeymoon-romantic-description">{dest.description}</p>
                                <div className="honeymoon-romantic-highlights">
                                    {dest.highlights.map((highlight, index) => (
                                        <span key={index} className="honeymoon-highlight-tag">{highlight}</span>
                                    ))}
                                </div>
                                <p className="honeymoon-romantic-price">₹{dest.price}/- Onwards</p>
                                <button
                                    className="honeymoon-romantic-btn"
                                    onClick={() => openInquiryForm(dest.title)}
                                >
                                    Explore Romance
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Inquiry Form Modal */}
            {isInquiryOpen && (
                <InquiryForm
                    isOpen={isInquiryOpen}
                    onClose={closeInquiryForm}
                    packageName={selectedPackage}
                />
            )}

            <Footer />
            <CallButton />
        </div>
    );
};

export default Honeymoon;
