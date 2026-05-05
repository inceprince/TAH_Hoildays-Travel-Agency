import React, { useEffect, useState } from 'react';
import './Thailand.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import homeImage from '../assets/images-thailand/thailand-home.jpg';
import package1 from '../assets/images-thailand/package1.jpg';
import package2 from '../assets/images-thailand/package2.jpg';
import package3 from '../assets/images-thailand/package3.jpg';
import things1 from '../assets/images-thailand/things1.jpg';
import things2 from '../assets/images-thailand/things2.jpg';
import things3 from '../assets/images-thailand/things3.jpg';
import things4 from '../assets/images-thailand/things4.jpg';
import things5 from '../assets/images-thailand/things5.jpg';

const Thailand = () => {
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
            openInquiryForm('Vibrant Thailand');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Vibrant Thailand',
            duration: '4N/5D',
            price: '36,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Super Saver Krabi and Phuket Thailand',
            duration: '5N/6D',
            price: '42,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Fun and Fiesta Thailand',
            duration: '3N/4D',
            price: '28,999',
            image: package3,
            includesFlight: true
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'Grand Palace',
            image: things1,
        },
        {
            id: 2,
            title: 'Phi Phi Islands',
            image: things2,
        },
        {
            id: 3,
            title: 'Wat Arun Temple',
            image: things3,
        },
        {
            id: 4,
            title: 'Floating Market',
            image: things4,
        },
        {
            id: 5,
            title: 'Pattaya Beach',
            image: things5,
        },
    ];

    return (
        <div className="thailand-packages">
            {/* Hero Section */}
            <div className="thailand-hero">
                <img src={homeImage} alt="Thailand" className="hero-image" />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">DREAM THAILAND </h1>
                        <button className="hero-inquire-btn" onClick={() => openInquiryForm('Thailand Packages')}>Inquire Now</button>
                    </div>
                </div>
            </div>

            <div className="container">
                <h2 className="section-title">THAILAND PACKAGES</h2>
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
                                {/* <div className="package-features">
                  <div className="feature">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                    </svg>
                    <span>Hotel Stay</span>
                  </div>
                  <div className="feature">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    <span>Sightseeing</span>
                  </div>
                  <div className="feature">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12h18m-9-9v18"></path>
                    </svg>
                    <span>Meals</span>
                  </div>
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
                </div> */}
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
                <h2 className="section-title">THINGS TO DO THAILAND</h2>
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

export default Thailand;
