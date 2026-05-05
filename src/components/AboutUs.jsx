import React from 'react';
import './AboutUs.css';
import Footer from './Footer';

const AboutUs = () => {
    return (
        <>
            <section className="about-section">
                <div className="about-hero">
                    <div className="about-hero-overlay">
                        <h1 className="about-hero-title">About TAH Holidays</h1>
                        <p className="about-hero-subtitle">Your Journey, Our Passion</p>
                    </div>
                </div>

                <div className="about-container">
                    <div className="about-content">
                        <div className="about-story">
                            <h2 className="section-title">Our Story</h2>
                            <p className="about-text">
                                Founded with a vision to make travel accessible and memorable for everyone, TAH Holidays has been serving travelers for over 16 years. What started as a small travel agency has grown into a trusted name in the tourism industry, helping thousands of families and individuals create unforgettable memories.
                            </p>
                            <p className="about-text">
                                Our journey began with a simple mission: to provide authentic travel experiences that go beyond typical tourist destinations. We believe that travel is not just about visiting places, but about creating stories that last a lifetime.
                            </p>
                        </div>

                        <div className="about-mission">
                            <h2 className="section-title">Our Mission & Vision</h2>
                            <div className="mission-grid">
                                <div className="mission-card">
                                    <div className="mission-icon">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 20.5L12 17.77L5.82 20.5L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                                        </svg>
                                    </div>
                                    <h3>Excellence</h3>
                                    <p>Delivering exceptional travel experiences with attention to detail and personalized service</p>
                                </div>
                                <div className="mission-card">
                                    <div className="mission-icon">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                            <circle cx="9" cy="7" r="4"/>
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                        </svg>
                                    </div>
                                    <h3>Trust</h3>
                                    <p>Building lasting relationships through transparency, reliability, and customer satisfaction</p>
                                </div>
                                <div className="mission-card">
                                    <div className="mission-icon">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10"/>
                                            <path d="M12 6v6l4 2"/>
                                        </svg>
                                    </div>
                                    <h3>Innovation</h3>
                                    <p>Continuously evolving our services to meet modern travel needs and expectations</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-values">
                            <h2 className="section-title">Our Values</h2>
                            <div className="values-grid">
                                <div className="value-item">
                                    <h4>Customer First</h4>
                                    <p>Your satisfaction is our top priority. We go above and beyond to ensure your travel experience exceeds expectations.</p>
                                </div>
                                <div className="value-item">
                                    <h4>Quality Assurance</h4>
                                    <p>We partner with the best hotels, airlines, and local guides to provide you with premium travel experiences.</p>
                                </div>
                                <div className="value-item">
                                    <h4>Affordable Luxury</h4>
                                    <p>Making luxury travel accessible without compromising on quality or experience.</p>
                                </div>
                                <div className="value-item">
                                    <h4>Local Expertise</h4>
                                    <p>Our deep knowledge of destinations ensures you get authentic experiences beyond typical tourist trails.</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-team">
                            <h2 className="section-title">Meet Our Team</h2>
                            <p className="team-intro">
                                Our dedicated team of travel experts is passionate about creating perfect journeys for you. With years of combined experience, we bring expertise, enthusiasm, and personal care to every trip we plan.
                            </p>
                            <div className="team-stats">
                                <div className="stat-item">
                                    <h3>50+</h3>
                                    <p>Travel Experts</p>
                                </div>
                                <div className="stat-item">
                                    <h3>15k+</h3>
                                    <p>Happy Customers</p>
                                </div>
                                <div className="stat-item">
                                    <h3>100+</h3>
                                    <p>Destinations</p>
                                </div>
                                <div className="stat-item">
                                    <h3>16+</h3>
                                    <p>Years Experience</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-cta">
                            <h2 className="section-title">Ready to Start Your Journey?</h2>
                            <p className="cta-text">
                                Join thousands of satisfied travelers who have trusted TAH Holidays with their dream vacations. Let us be your partner in creating unforgettable memories.
                            </p>
                            <div className="cta-buttons">
                                <button className="cta-primary">Contact Us</button>
                                <button className="cta-secondary">View Packages</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default AboutUs;
