import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

import logo from '../assets/tah-brand.svg';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section company-info">
                    <div className="footer-logo">
                        <img src={logo} alt="TAH Holidays Logo" className="logo-image" />
                    </div>
                    <h3 className="footer-title">TAH Holidays</h3>
                    <p className="footer-description">
                        Your trusted partner for unforgettable travel experiences. We create memories that last a lifetime with curated travel packages and attentive service.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-link" aria-label="Facebook">f</a>
                        <a href="#" className="social-link" aria-label="Instagram">in</a>
                        <a href="#" className="social-link" aria-label="Twitter">x</a>
                        <a href="#" className="social-link" aria-label="YouTube">yt</a>
                    </div>
                </div>

                <div className="footer-section">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/about" className="footer-link">About Us</Link></li>
                        <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
                        <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="footer-link">Terms of Service</Link></li>
                        <li><Link to="/faq" className="footer-link">FAQ</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4 className="footer-heading">Popular Destinations</h4>
                    <ul className="footer-links">
                        <li><Link to="/goa" className="footer-link">Goa</Link></li>
                        <li><Link to="/dubai" className="footer-link">Dubai</Link></li>
                        <li><Link to="/kerala" className="footer-link">Kerala</Link></li>
                        <li><Link to="/andaman" className="footer-link">Andaman</Link></li>
                        <li><Link to="/thailand" className="footer-link">Thailand</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact-info">
                    <h4 className="footer-heading">Contact Info</h4>
                    <div className="contact-item">
                        <div className="contact-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <p><strong>Head Office:</strong></p>
                            <p>Whitefield<br />Bangalore, Karnataka, India</p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <div className="contact-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <p><strong>Phone:</strong></p>
                            <p>84317 89680</p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <div className="contact-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <p><strong>Email:</strong></p>
                            <p>inceprince92@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-container">
                    <p className="copyright">
                        &copy; 2025 TAH Holidays. All rights reserved. |
                        <Link to="/privacy" className="footer-link">Privacy Policy</Link> |
                        <Link to="/terms" className="footer-link">Terms of Service</Link>
                    </p>
                    <p className="developed-by">Developed by Prince Singh</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
