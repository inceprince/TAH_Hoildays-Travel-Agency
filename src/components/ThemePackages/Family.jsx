import { useState } from 'react'
import Footer from '../Footer'
import CallButton from '../CallButton'
import InquiryForm from '../InquiryForm'
import './Family.css'

// Images
import heroImage from '../../assets/images-themes/family/home-family.jpg';
import baliImage from '../../assets/images-themes/family/bali.jpg';
import vietnamImage from '../../assets/images-themes/family/vietnam.jpg';
import bakuImage from '../../assets/images-themes/family/baku.jpg';
import thailandImage from '../../assets/images-themes/family/thailand.jpg';
import turkeyImage from '../../assets/images-themes/family/turkey.jpg';

const Family = () => {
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

    const packages = [
        {
            id: 1,
            title: 'Bali with Gili',
            price: '82,499',
            image: baliImage,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Vietnam Highlights',
            price: '1,00,999',
            image: vietnamImage,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Super Saver Baku',
            price: '87,399',
            image: bakuImage,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Vibrant Thailand',
            price: '49,399',
            image: thailandImage,
            includesFlight: false
        },
        {
            id: 5,
            title: 'Turkish Wonders',
            price: '1,34,299',
            image: turkeyImage,
            includesFlight: true
        }
    ];

    return (
        <div className="family-main-container">
            {/* Hero Section */}
            <div className="family-hero-wrapper">
                <img
                    src={heroImage}
                    alt="Family Packages"
                    className="family-hero-image"
                />
                <div className="family-hero-overlay">
                    <div className="family-hero-content">
                        <h1 className="family-hero-title">Family Packages</h1>
                        <p className="family-hero-subtitle">Create Unforgettable Family Memories</p>
                        <button
                            className="family-hero-btn"
                            onClick={() => openInquiryForm('Family Adventure')}
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Trending Family Section */}
            <div className="family-main-container">
                <div className="family-section-header">
                    <h2 className="family-section-title">TRENDING FAMILY</h2>
                </div>
                <div className="family-trending-grid">
                    {packages.map((pkg) => (
                        <div key={pkg.id} className="family-package-card">
                            <div className="family-package-image-wrapper">
                                <img src={pkg.image} alt={pkg.title} className="family-package-image" />
                            </div>
                            <div className="family-package-details">
                                <h3 className="family-package-name">{pkg.title}</h3>
                                <p className="family-package-price">₹{pkg.price}/- Onwards</p>
                                {pkg.includesFlight && <span className="family-package-badge">Flight Included</span>}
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

export default Family;
