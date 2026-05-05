import React, { useEffect, useState } from 'react';
import './Singapore.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import singaporeHero from '../assets/images-singapore/home-singapore.jpg';
import package1 from '../assets/images-singapore/package1.jpg';
import package2 from '../assets/images-singapore/package2.jpg';
import package3 from '../assets/images-singapore/package3.jpg';
import package4 from '../assets/images-singapore/package4.jpg';
import package5 from '../assets/images-singapore/package5.jpg';
import things1 from '../assets/images-singapore/things1.jpg';
import things2 from '../assets/images-singapore/things2.jpg';
import things3 from '../assets/images-singapore/things3.jpg';
import things4 from '../assets/images-singapore/things4.jpg';
import things5 from '../assets/images-singapore/things5.jpg';
import things6 from '../assets/images-singapore/things6.jpg';

const Singapore = () => {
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
            openInquiryForm('Singapore Explorer');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Singapore Explorer',
            duration: '4N/5D',
            price: '42,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Singapore Delights',
            duration: '5N/6D',
            price: '48,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Singapore Adventure',
            duration: '3N/4D',
            price: '35,999',
            image: package3,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Singapore Malaysia Delights',
            duration: '6N/7D',
            price: '52,999',
            image: package4,
            includesFlight: true
        },
        {
            id: 5,
            title: 'Singapore and Malaysia',
            duration: '4N/5D',
            price: '38,999',
            image: package5,
            includesFlight: false
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Marina Bay Sands',
            image: things1,
        },
        {
            id: 2,
            title: 'Marina Bay Sand',
            image: things2,
        },
        {
            id: 3,
            title: 'Night Safari',
            image: things3,
        },
        {
            id: 4,
            title: 'Sentosa Island Tour',
            image: things4,
        },
        {
            id: 5,
            title: 'Singapore City Tour',
            image: things5,
        },
        {
            id: 6,
            title: 'Sling cocktail',
            image: things6,
        }
    ];

    return (
        <div className="singapore-packages">
            {/* Hero Section */}
            <div className="singapore-hero">
                <img src={singaporeHero} alt="Singapore" className="hero-image" />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">DREAM SINGAPORE</h1>
                        <button className="hero-inquire-btn" onClick={() => openInquiryForm('Singapore Packages')}>Inquire Now</button>
                    </div>
                </div>
            </div>

            <div className="container">
                <h2 className="section-title">SINGAPORE PACKAGES</h2>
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
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <polyline points="12 6 12 12 16 14"></polyline>
                                        </svg>
                                        <span>{pkg.duration}</span>
                                    </div>
                                </div>
                                <div className="package-footer">
                                    <div className="package-price">
                                        <span className="price">₹{pkg.price}/-</span>
                                        <span className="onwards">Onwards</span>
                                    </div>
                                    <button className="inquire-btn" onClick={() => openInquiryForm(pkg.title)}>Inquire Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Things to Do Section */}
                <h2 className="section-title">THINGS TO DO SINGAPORE</h2>
                <div className="things-to-do-grid">
                    {thingsToDo.map((item) => (
                        <div key={item.id} className="thing-card">
                            <div className="thing-image">
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className="thing-content">
                                <h3 className="thing-title">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <WhyTAHHolidays />
            <TripPictures />

            <Footer />

            <InquiryForm
                isOpen={isInquiryOpen}
                onClose={closeInquiryForm}
                packageName={selectedPackage}
            />
            <CallButton />
        </div>
    );
};

export default Singapore;
