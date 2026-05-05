import { useState, useEffect } from 'react'
import Footer from '../components/Footer'
import CallButton from '../components/CallButton'
import InquiryForm from '../components/InquiryForm'

// Images
import heroImage from '../assets/images-vietnam/home-vietnam.jpg';
import package1 from '../assets/images-vietnam/package1.jpg';
import package2 from '../assets/images-vietnam/package2.jpg';
import package3 from '../assets/images-vietnam/package3.jpg';
import things1 from '../assets/images-vietnam/things1.jpg';
import things2 from '../assets/images-vietnam/things2.jpg';
import things3 from '../assets/images-vietnam/things3.jpg';
import things4 from '../assets/images-vietnam/things4.jpg';
import things5 from '../assets/images-vietnam/things5.jpg';
import things6 from '../assets/images-vietnam/things6.jpg';

const Vietnam = () => {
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
                setSelectedPackage('Vietnam Adventure');
                setIsInquiryOpen(true);
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, [isInquiryOpen]);

    const packages = [
        {
            id: 1,
            title: 'Vietnam North Explorer',
            duration: '5N/6D',
            price: '42,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Vietnam Complete Tour',
            duration: '7N/8D',
            price: '65,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Vietnam & Cambodia',
            duration: '9N/10D',
            price: '89,999',
            image: package3,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Ha Long Bay',
            image: things1,
        },
        {
            id: 2,
            title: 'Ho Chi Minh City',
            image: things2,
        },
        {
            id: 3,
            title: 'Hanoi Old Quarter',
            image: things3,
        },
        {
            id: 4,
            title: 'Hoi An Ancient Town',
            image: things4,
        },
        {
            id: 5,
            title: 'Sapa Rice Terraces',
            image: things5,
        },
        {
            id: 6,
            title: 'Mekong Delta',
            image: things6,
        }
    ];

    return (
        <div className="vietnam">
            {/* Hero Section */}
            <div className="hero-section" style={{ height: '80vh' }}>
                <img
                    src={heroImage}
                    alt="Vietnam"
                    className="hero-image"
                    style={{ height: '100%', objectFit: 'cover' }}
                />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">Vietnam</h1>
                        <p className="hero-subtitle">Land of the Ascending Dragon</p>
                        <button
                            className="hero-inquiry-btn"
                            onClick={() => openInquiryForm('Vietnam Adventure')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Packages Section */}
            <div className="container">
                <h2 className="section-title">VIETNAM PACKAGES</h2>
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
                <h2 className="section-title">THINGS TO DO IN VIETNAM</h2>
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

export default Vietnam;
