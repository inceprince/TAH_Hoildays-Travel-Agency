import React, { useEffect, useState } from 'react';
import './Europe.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import europeHero from '../assets/images-europe/home-europe.jpg';
import package1 from '../assets/images-europe/package1.jpg';
import package2 from '../assets/images-europe/package2.jpg';
import package3 from '../assets/images-europe/package3.jpg';
import package4 from '../assets/images-europe/package4.jpg';
import things1 from '../assets/images-europe/things1.jpg';
import things2 from '../assets/images-europe/things2.jpg';
import things3 from '../assets/images-europe/things3.jpg';
import things4 from '../assets/images-europe/things4.jpg';
import things5 from '../assets/images-europe/things5.jpg';
import things6 from '../assets/images-europe/things6.jpg';
import things7 from '../assets/images-europe/things7.jpg';
import things8 from '../assets/images-europe/things8.jpg';
import things9 from '../assets/images-europe/things9.jpg';

const Europe = () => {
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

    useEffect(() => {
        window.scrollTo(0, 0);
        // Auto-open inquiry form on page load
        setTimeout(() => {
            openInquiryForm('Europe Adventure');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Europe Grand Tour',
            duration: '10N/11D',
            price: '1,85,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Europe Explorer',
            duration: '8N/9D',
            price: '1,55,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'European Delights',
            duration: '7N/8D',
            price: '1,35,999',
            image: package3,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Europe Highlights',
            duration: '6N/7D',
            price: '1,25,999',
            image: package4,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Eiffel Tower Paris',
            image: things1,
        },
        {
            id: 2,
            title: 'Colosseum Rome',
            image: things2,
        },
        {
            id: 3,
            title: 'Swiss Alps',
            image: things3,
        },
        {
            id: 4,
            title: 'Amsterdam Canals',
            image: things4,
        },
        {
            id: 5,
            title: 'Barcelona Beach',
            image: things5,
        },
        {
            id: 6,
            title: 'Venice Gondolas',
            image: things6,
        },
        {
            id: 7,
            title: 'London Bridge',
            image: things7,
        },
        {
            id: 8,
            title: 'Santorini Sunset',
            image: things8,
        },
        {
            id: 9,
            title: 'Prague Castle',
            image: things9,
        }
    ];

    return (
        <div className="europe">
            {/* Hero Section */}
            <div className="hero-section">
                <img
                    src={europeHero}
                    alt="Europe"
                    className="hero-image"
                />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">Europe</h1>
                        <p className="hero-subtitle">Discover the Old World Charm</p>
                        <button
                            className="hero-inquiry-btn"
                            onClick={() => openInquiryForm('Europe Adventure')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Packages Section */}
            <div className="container">
                <h2 className="section-title">EUROPE PACKAGES</h2>
                <div className="packages-grid">
                    {packages.map((pkg) => (
                        <div key={pkg.id} className="package-card">
                            <div className="package-image">
                                <img src={pkg.image} alt={pkg.title} />
                            </div>
                            <div className="package-content">
                                <div className="package-header">
                                    <h3 className="package-title">{pkg.title}</h3>
                                    <div className="package-duration">
                                        <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                            <line x1="16" y1="2" x2="16" y2="6"></line>
                                            <line x1="8" y1="2" x2="8" y2="6"></line>
                                            <line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        {pkg.duration}
                                    </div>
                                </div>
                                <div className="package-features">
                                    {pkg.includesFlight && (
                                        <div className="feature">
                                            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                                                <line x1="12" y1="22.08" x2="12" y2="12"></line>
                                            </svg>
                                            <span>Flight</span>
                                        </div>
                                    )}
                                </div>
                                <div className="package-footer">
                                    <div className="package-price">
                                        <span className="price">₹{pkg.price}/-</span>
                                        <span className="onwards">Onwards</span>
                                    </div>
                                    <button
                                        className="book-now-btn"
                                        onClick={() => openInquiryForm(pkg.title)}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Things to Do Section */}
            <div className="container">
                <h2 className="section-title">THINGS TO DO</h2>
                <div className="things-grid">
                    {thingsToDo.map((thing) => (
                        <div key={thing.id} className="thing-card">
                            <img src={thing.image} alt={thing.title} className="thing-image" />
                            <div className="thing-content">
                                <h3 className="thing-title">{thing.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Why TAH Holidays Section */}
            <WhyTAHHolidays />

            {/* Trip Pictures Section */}
            <TripPictures />

            {/* Footer */}
            <Footer />

            {/* Inquiry Form Modal */}
            {isInquiryOpen && (
                <InquiryForm
                    isOpen={isInquiryOpen}
                    onClose={closeInquiryForm}
                    packageName={selectedPackage}
                />
            )}

            {/* Call Button */}
            <CallButton />
        </div>
    );
};

export default Europe;
