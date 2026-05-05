import { useState, useEffect } from 'react'
import Footer from '../components/Footer'
import CallButton from '../components/CallButton'
import InquiryForm from '../components/InquiryForm'

// Images
import heroImage from '../assets/images-malaysia/home-malaysia.jpg';
import package1 from '../assets/images-malaysia/package1.jpg';
import package2 from '../assets/images-malaysia/package2.jpg';
import package3 from '../assets/images-malaysia/package3.jpg';
import things1 from '../assets/images-malaysia/things1.jpg';
import things2 from '../assets/images-malaysia/things2.jpg';
import things3 from '../assets/images-malaysia/things3.jpg';
import things4 from '../assets/images-malaysia/things4.jpg';
import things5 from '../assets/images-malaysia/things5.jpg';
import things6 from '../assets/images-malaysia/things6.jpg';

const Malaysia = () => {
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

    // Auto-open inquiry modal after 5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isInquiryOpen) {
                setSelectedPackage('Malaysia Adventure');
                setIsInquiryOpen(true);
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, [isInquiryOpen]);

    const packages = [
        {
            id: 1,
            title: 'Malaysia Discovery',
            duration: '5N/6D',
            price: '45,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Malaysia & Singapore',
            duration: '6N/7D',
            price: '68,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Malaysia Complete Tour',
            duration: '7N/8D',
            price: '82,999',
            image: package3,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Petronas Towers',
            image: things1,
        },
        {
            id: 2,
            title: 'Batu Caves',
            image: things2,
        },
        {
            id: 3,
            title: 'Langkawi Island',
            image: things3,
        },
        {
            id: 4,
            title: 'Genting Highlands',
            image: things4,
        },
        {
            id: 5,
            title: 'Penang Street Art',
            image: things5,
        },
        {
            id: 6,
            title: 'Cameron Highlands',
            image: things6,
        }
    ];

    return (
        <div className="malaysia">
            {/* Hero Section */}
            <div className="hero-section" style={{ height: '80vh' }}>
                <img
                    src={heroImage}
                    alt="Malaysia"
                    className="hero-image"
                    style={{ height: '100%', objectFit: 'cover' }}
                />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">Malaysia</h1>
                        <p className="hero-subtitle">Truly Asia</p>
                        <button
                            className="hero-inquiry-btn"
                            onClick={() => openInquiryForm('Malaysia Adventure')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Packages Section */}
            <div className="container">
                <h2 className="section-title">MALAYSIA PACKAGES</h2>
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
                <h2 className="section-title">THINGS TO DO IN MALAYSIA</h2>
                <div className="things-grid">
                    {thingsToDo.map((thing) => (
                        <div key={thing.id} className="thing-card">
                            <div className="thing-image">
                                <img src={thing.image} alt={thing.title} />
                            </div>
                            <h3>{thing.title}</h3>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
            <CallButton />

            {/* Inquiry Form Modal */}
            {isInquiryOpen && (
                <InquiryForm
                    isOpen={isInquiryOpen}
                    onClose={closeInquiryForm}
                    packageName={selectedPackage}
                />
            )}
        </div>
    );
};

export default Malaysia;
