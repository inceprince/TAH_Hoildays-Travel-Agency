import React, { useEffect, useState } from 'react';
import './Bali.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import package1 from '../assets/images-bali/package1.jpg';
import package2 from '../assets/images-bali/package2.jpg';
import package3 from '../assets/images-bali/package3.jpg';
import package4 from '../assets/images-bali/package4.jpg';
import things1 from '../assets/images-bali/things1.jpg';
import things2 from '../assets/images-bali/things2.jpg';
import things3 from '../assets/images-bali/things3.jpg';
import things4 from '../assets/images-bali/things4.jpg';
import things5 from '../assets/images-bali/things5.jpg';
import things6 from '../assets/images-bali/things6.jpg';
import things7 from '../assets/images-bali/things7.jpg';
import things8 from '../assets/images-bali/things8.jpg';
import things9 from '../assets/images-bali/things9.jpg';
import things10 from '../assets/images-bali/things10.jpg';
import things11 from '../assets/images-bali/things11.jpg';
import things12 from '../assets/images-bali/things12.jpg';
import homeBali from '../assets/images-bali/home-bali.jpg';


const Bali = () => {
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
            openInquiryForm('Bali Paradise');
        }, 1000);
    }, []);

    const packages = [
        {
            id: 1,
            title: 'Bali Paradise',
            duration: '4N/5D',
            price: '32,999',
            image: package1,
            includesFlight: true
        },
        {
            id: 2,
            title: 'Bali Explorer',
            duration: '5N/6D',
            price: '38,999',
            image: package2,
            includesFlight: true
        },
        {
            id: 3,
            title: 'Romantic Bali',
            duration: '6N/7D',
            price: '45,999',
            image: package3,
            includesFlight: true
        },
        {
            id: 4,
            title: 'Bali Adventure',
            duration: '3N/4D',
            price: '28,999',
            image: package4,
            includesFlight: false
        }
    ];

    const thingsToDo = [
        {
            id: 1,
            title: 'ATV Ride',
            image: things1,
        },
        {
            id: 2,
            title: 'Bali Swing',
            image: things2,
        },
        {
            id: 3,
            title: 'Kecak Dance',
            image: things3,
        },
        {
            id: 4,
            title: 'Kintamani Volcano',
            image: things4,
        },
        {
            id: 5,
            title: 'Git Git Waterfall',
            image: things5,
        },
        {
            id: 6,
            title: 'Benova Watersports',
            image: things6,
        },
        {
            id: 7,
            title: 'Nusa Penida',
            image: things7,
        },
        {
            id: 8,
            title: 'Rice Terrace',
            image: things8,
        },
        {
            id: 9,
            title: 'River Rafting',
            image: things9,
        },
        {
            id: 10,
            title: 'Tanah Lot Temple',
            image: things10,
        },
        {
            id: 11,
            title: 'Ubud Market',
            image: things11,
        },
        {
            id: 12,
            title: 'Ulun Danu Temple',
            image: things12,
        }
    ];

    return (
        <div className="bali-packages">
            {/* Hero Section */}
            <div className="bali-hero">
                <img src={homeBali} alt="Bali" className="hero-image" />
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">DREAM BALI</h1>
                        <button className="hero-inquire-btn" onClick={() => openInquiryForm('Bali Packages')}>Inquire Now</button>
                    </div>
                </div>
            </div>

            <div className="container">
                <h2 className="section-title">BALI PACKAGES</h2>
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
                <h2 className="section-title">THINGS TO DO BALI</h2>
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

export default Bali;
