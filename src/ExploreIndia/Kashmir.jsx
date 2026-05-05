import React, { useEffect, useState } from 'react';
import './Kashmir.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import homeKashmir from '../assets/images-kashmir/home-kashmir.jpg';
import package1 from '../assets/images-kashmir/package1.jpg';
import package2 from '../assets/images-kashmir/package2.jpg';
import package3 from '../assets/images-kashmir/package3.jpg';
import package4 from '../assets/images-kashmir/package4.jpg';
import things1 from '../assets/images-kashmir/things1.jpg';
import things2 from '../assets/images-kashmir/things2.jpg';
import things3 from '../assets/images-kashmir/things3.jpg';
import things4 from '../assets/images-kashmir/things4.jpg';
import things5 from '../assets/images-kashmir/things5.jpg';
import things6 from '../assets/images-kashmir/things6.jpg';

const Kashmir = () => {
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
            openInquiryForm('Kashmir Paradise');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Kashmir Grand Tour',
            duration: '7N/8D',
            price: '58,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Kashmir Explorer',
            duration: '6N/7D',
            price: '49,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Kashmir Highlights',
            duration: '5N/6D',
            price: '42,999',
            image: package3,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Kashmir Getaway',
            duration: '4N/5D',
            price: '35,999',
            image: package4,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Dal Lake',
            image: things1,
        },
        {
            id: 2,
            title: 'Gulmarg',
            image: things2,
        },
        {
            id: 3,
            title: 'Pahalgam',
            image: things3,
        },
        {
            id: 4,
            title: 'Sonamarg',
            image: things4,
        },
        {
            id: 5,
            title: 'Shalimar Bagh',
            image: things5,
        },
        {
            id: 6,
            title: 'Nishat Bagh',
            image: things6,
        }
    ];

    return (
        <div className="kashmir">
            {/* Hero Section */}
            <div className="kashmir-hero-section">
                <img
                    src={homeKashmir}
                    alt="Kashmir"
                    className="kashmir-hero-image"
                />
                <div className="kashmir-hero-overlay">
                    <div className="kashmir-hero-content">
                        <h1 className="kashmir-hero-title">Kashmir</h1>
                        <p className="kashmir-hero-subtitle">Paradise on Earth</p>
                        <button
                            className="kashmir-hero-inquiry-btn"
                            onClick={() => openInquiryForm('Kashmir Paradise')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Packages Section */}
            <div className="container">
                <h2 className="kashmir-section-title">KASHMIR PACKAGES</h2>
                <div className="kashmir-packages-grid">
                    {packages.map((pkg) => (
                        <div key={pkg.id} className="kashmir-package-card">
                            <div className="kashmir-package-image">
                                <img src={pkg.image} alt={pkg.title} />
                            </div>
                            <div className="kashmir-package-content">
                                <div className="kashmir-package-header">
                                    <h3 className="kashmir-package-title">{pkg.title}</h3>
                                    <div className="kashmir-package-duration">
                                        <svg className="kashmir-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                            <line x1="16" y1="2" x2="16" y2="6"></line>
                                            <line x1="8" y1="2" x2="8" y2="6"></line>
                                            <line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        {pkg.duration}
                                    </div>
                                </div>
                                <div className="kashmir-package-features">
                                    {pkg.includesFlight && (
                                        <div className="kashmir-feature">
                                            <svg className="kashmir-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                                                <line x1="12" y1="22.08" x2="12" y2="12"></line>
                                            </svg>
                                            <span>Flight</span>
                                        </div>
                                    )}
                                </div>
                                <div className="kashmir-package-footer">
                                    <div className="kashmir-package-price">
                                        <span className="kashmir-price">₹{pkg.price}/-</span>
                                        <span className="kashmir-onwards">Onwards</span>
                                    </div>
                                    <button
                                        className="kashmir-book-now-btn"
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
                <h2 className="kashmir-section-title">THINGS TO DO</h2>
                <div className="kashmir-things-grid">
                    {thingsToDo.map((thing) => (
                        <div key={thing.id} className="kashmir-thing-card">
                            <img src={thing.image} alt={thing.title} className="kashmir-thing-image" />
                            <div className="kashmir-thing-content">
                                <h3 className="kashmir-thing-title">{thing.title}</h3>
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

export default Kashmir;
