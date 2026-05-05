import React, { useEffect, useState } from 'react';
import './Nepal.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import homeNepal from '../assets/images-nepal/home-nepal.jpg';
import pachages1 from '../assets/images-nepal/packages1.jpg';
import pachages2 from '../assets/images-nepal/packages2.jpg';
import pachages3 from '../assets/images-nepal/packages3.jpg';
import pachages4 from '../assets/images-nepal/packages4.jpg';
import things1 from '../assets/images-nepal/things1.jpg';
import things2 from '../assets/images-nepal/things2.jpg';
import things3 from '../assets/images-nepal/things3.jpg';
import things4 from '../assets/images-nepal/things4.jpg';
import things5 from '../assets/images-nepal/things5.jpg';
import things6 from '../assets/images-nepal/things6.jpg';



const Nepal = () => {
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
            openInquiryForm('Nepal Adventure');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Nepal Grand Tour',
            duration: '8N/9D',
            price: '48,999',
            image: pachages1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Nepal Explorer',
            duration: '7N/8D',
            price: '41,999',
            image: pachages2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Nepal Highlights',
            duration: '6N/7D',
            price: '34,999',
            image: pachages3,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Nepal Getaway',
            duration: '5N/6D',
            price: '27,999',
            image: pachages4,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Mount Everest View',
            image: things1,
        },
        {
            id: 2,
            title: 'Kathmandu Temples',
            image: things2,
        },
        {
            id: 3,
            title: 'Pokhara Lakes',
            image: things3,
        },
        {
            id: 4,
            title: 'Annapurna Trek',
            image: things4,
        },
        {
            id: 5,
            title: 'Chitwan Safari',
            image: things5,
        },
        {
            id: 6,
            title: 'Lumbini Gardens',
            image: things6,
        }
    ];

    return (
        <div className="nepal">
            {/* Hero Section */}
            <div className="hero-section">
                <img
                    src={homeNepal}
                    alt="Nepal"
                    className="hero-image"
                />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">Nepal</h1>
                        <p className="hero-subtitle">Himalayan Paradise</p>
                        <button
                            className="hero-inquiry-btn"
                            onClick={() => openInquiryForm('Nepal Adventure')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Packages Section */}
            <div className="container">
                <h2 className="section-title">NEPAL PACKAGES</h2>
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

export default Nepal;
