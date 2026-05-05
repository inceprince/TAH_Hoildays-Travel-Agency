import React, { useEffect, useState } from 'react';
import './Dubai.css';
import Footer from '../components/Footer';
import InquiryForm from '../components/InquiryForm';
import WhyTAHHolidays from '../components/WhyTAHHolidays';
import TripPictures from '../components/TripPictures';
import CallButton from '../components/CallButton';

// Images
import dreameDubai from '../assets/images-dubai/dreame-dubai.jpg';
import dubaiAbuDhabi from '../assets/images-dubai/dubai-abu-dhabi.jpg';
import dubaiWonders from '../assets/images-dubai/dubai-wonders.jpg';
import dubaiDelights from '../assets/images-dubai/dubai-delights.jpg';
import thing1 from '../assets/images-dubai/things-to-do-dubai/thing1.jpg';
import thing2 from '../assets/images-dubai/things-to-do-dubai/thing2.jpg';
import thing3 from '../assets/images-dubai/things-to-do-dubai/thing3.jpg';
import thing4 from '../assets/images-dubai/things-to-do-dubai/thing4.jpg';
import thing5 from '../assets/images-dubai/things-to-do-dubai/thing5.jpg';
import thing6 from '../assets/images-dubai/things-to-do-dubai/thing6.jpg';
import thing7 from '../assets/images-dubai/things-to-do-dubai/thing7.jpg';
import thing8 from '../assets/images-dubai/things-to-do-dubai/thing8.jpg';
import dubaiHero from '../assets/images-dubai/dubai-home.jpg';


const Dubai = () => {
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
  }, []);

  const packages = [
    {
      id: 1,
      title: 'Dream Dubai',
      duration: '5N/6D',
      price: '82,999',
      image: dreameDubai,
      includesFlight: true
    },
    {
      id: 2,
      title: 'Dubai with Abu Dhabi',
      duration: '5N/6D',
      price: '91,499',
      image: dubaiAbuDhabi,
      includesFlight: true
    },
    {
      id: 3,
      title: 'Dubai & Abu Dhabi Wonders',
      duration: '6N/7D',
      price: '1,01,499',
      image: dubaiWonders,
      includesFlight: true
    },
    {
      id: 4,
      title: 'Dubai Delights',
      duration: '4N/5D',
      price: '77,599',
      image: dubaiDelights,
      includesFlight: true
    }
  ];

  const thingsToDo = [
    {
      id: 1,
      title: 'Museum of Future',
      image: thing1,
    },
    {
      id: 2,
      title: 'Amateur Traveler',
      image: thing2,
    },
    {
      id: 3,
      title: 'Desert Safari',
      image: thing3,
    },
    {
      id: 4,
      title: 'Dubai Frame',
      image: thing4,
    },
    {
      id: 5,
      title: 'Desert Safari',
      image: thing5,
    },
    {
      id: 6,
      title: 'Global Village',
      image: thing6,
    },
    {
      id: 7,
      title: 'Sea World',
      image: thing7,
    },
    {
      id: 8,
      title: 'Burj Khalifa',
      image: thing8,
    },
  ];

  return (
    <div className="dubai-packages">
      {/* Hero Section */}
      <div className="dubai-hero">
        <img src={dubaiHero} className="hero-image" alt="Dubai" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">DREAM DUBAI</h1>
            <button className="hero-inquire-btn" onClick={() => openInquiryForm('Dubai Packages')}>Inquire Now</button>
          </div>
        </div>
      </div>

      <div className="container">
        <h2 className="section-title">DUBAI PACKAGES</h2>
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
                  <button className="inquire-btn" onClick={() => openInquiryForm(pkg.title)}>Inquire Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Things to Do Section */}
        <h2 className="section-title">THINGS TO DO DUBAI</h2>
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

export default Dubai;
