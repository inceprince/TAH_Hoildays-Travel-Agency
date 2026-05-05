import './App.css'
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
// import UnderConstructionBanner from './components/UnderConstructionBanner'
import PopularDestinations from './components/PopularDestinations'
import TrendingOffers from './components/TrendingOffers'
import ExploreDestinations from './components/ExploreDestinations'
import ExploreIndia from './components/ExploreIndia'
import TripPictures from './components/TripPictures'
import ContactForm from './components/ContactForm'
import WhyTAHHolidays from './components/WhyTAHHolidays'
import Footer from './components/Footer'
import AboutUs from './components/AboutUs'
import Contact from './components/Contact'
import Family from './components/ThemePackages/Family'
import Honeymoon from './components/ThemePackages/Honeymoon'
import Dubai from './Destinations/Dubai'
import Thailand from './Destinations/Thailand'
import Bali from './Destinations/Bali'
import Singapore from './Destinations/Singapore'
import Australia from './Destinations/Australia'
import Europe from './Destinations/Europe'
import Turkey from './Destinations/Turkey'
import Mauritius from './Destinations/Mauritius'
import Maldives from './Destinations/Maldives'
import Japan from './Destinations/Japan'
import NewZealand from './Destinations/NewZealand'
import Ladakh from './ExploreIndia/Ladakh'
import NorthSea from './ExploreIndia/NorthSea'
import Nepal from './ExploreIndia/Nepal'
import CallButton from './components/CallButton'
import Andaman from './ExploreIndia/Andaman'
import Kashmir from './ExploreIndia/Kashmir'
import Goa from './ExploreIndia/Goa'
import Kerala from './ExploreIndia/Kerala'
import Malaysia from './Destinations/Malaysia'
import Vietnam from './Destinations/Vietnam'

// Placeholder components for destinations without dedicated pages yet
const HongKong = () => (
  <div className="destination-page">
    <div className="hero-section">
      <h1>Hong Kong</h1>
      <p>Coming Soon - We're working on creating an amazing experience for your Hong Kong trip!</p>
    </div>
  </div>
)

const Georgia = () => (
  <div className="destination-page">
    <div className="hero-section">
      <h1>Georgia</h1>
      <p>Coming Soon - We're working on creating an amazing experience for your Georgia trip!</p>
    </div>
  </div>
)

const Almaty = () => (
  <div className="destination-page">
    <div className="hero-section">
      <h1>Almaty</h1>
      <p>Coming Soon - We're working on creating an amazing experience for your Almaty trip!</p>
    </div>
  </div>
)

// Images
import landing1 from "./assets/landing-page/landing1.jpg";
import landing2 from "./assets/landing-page/landing2.jpg";
import landing3 from "./assets/landing-page/landing3.jpg";
import landing4 from "./assets/landing-page/landing4.jpg";
import landing5 from "./assets/landing-page/landing5.jpg";

function App() {
  const heroImages = [
    { src: landing1, alt: "Beautiful beach destination" },
    { src: landing2, alt: "Mountain adventure" },
    { src: landing3, alt: "Tropical paradise" },
    { src: landing4, alt: "Historic city tour" },
    { src: landing5, alt: "Exotic island getaway" },
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [heroImages.length])

  return (
    <Router>
      <div className="app">
        {/* <UnderConstructionBanner /> */}
        <Navbar />
        <CallButton />

        <Routes>
          <Route path="/" element={
            <>
              <main className="main-content">
                <div className="hero-carousel">
                  <div className="carousel-images">
                    {heroImages.map((image, index) => (
                      <img
                        key={index}
                        src={image.src}
                        alt={image.alt}
                        className={`carousel-image ${index === currentImageIndex ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                  <div className="carousel-overlay">
                    <p className="carousel-subtitle">DISCOVER THE WORLD</p>
                    <h1 className="carousel-title">Explore Unforgettable Destinations</h1>
                    <p className="carousel-tagline">Your Journey Begins Here</p>
                    <div className="carousel-indicators">
                      {heroImages.map((_, index) => (
                        <span
                          key={index}
                          className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                          onClick={() => setCurrentImageIndex(index)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <WhyTAHHolidays />
              </main>
              <PopularDestinations />
              <TrendingOffers />
              <ExploreDestinations />
              <ExploreIndia />
              <TripPictures />
              <ContactForm />
              <Footer />
            </>
          } />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/theme-packages/family" element={<Family />} />
          <Route path="/theme-packages/honeymoon" element={<Honeymoon />} />
          <Route path="/dubai" element={<Dubai />} />
          <Route path="/thailand" element={<Thailand />} />
          <Route path="/bali" element={<Bali />} />
          <Route path="/singapore" element={<Singapore />} />
          <Route path="/australia" element={<Australia />} />
          <Route path="/europe" element={<Europe />} />
          <Route path="/turkey" element={<Turkey />} />
          <Route path="/mauritius" element={<Mauritius />} />
          <Route path="/maldives" element={<Maldives />} />
          <Route path="/japan" element={<Japan />} />
          <Route path="/newzealand" element={<NewZealand />} />
          <Route path="/ladakh" element={<Ladakh />} />
          <Route path="/northsea" element={<NorthSea />} />
          <Route path="/nepal" element={<Nepal />} />
          <Route path="/andaman" element={<Andaman />} />
          <Route path="/kashmir" element={<Kashmir />} />
          <Route path="/goa" element={<Goa />} />
          <Route path="/kerala" element={<Kerala />} />
          <Route path="/malaysia" element={<Malaysia />} />
          <Route path="/hong-kong" element={<HongKong />} />
          <Route path="/vietnam" element={<Vietnam />} />
          <Route path="/georgia" element={<Georgia />} />
          <Route path="/almaty" element={<Almaty />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
