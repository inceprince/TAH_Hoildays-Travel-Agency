import React from 'react'
import { Link } from 'react-router-dom'
import ContactForm from './ContactForm'
import Footer from './Footer'
import './Contact.css'

import homeImage from '../assets/contact.jpg'

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="hero-section">
                <img src={homeImage} alt="Contact" className="hero-image" />
                <div className="hero-overlay">
                    <p className="hero-subtitle">GET IN</p>
                    <h1 className="hero-title">Touch</h1>
                    <p className="hero-tagline">WE'RE HERE TO HELP</p>
                </div>
            </div>
            <ContactForm />
            <Footer />
        </div>
    )
}

export default Contact
