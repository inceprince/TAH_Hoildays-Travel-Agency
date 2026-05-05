import './WhyTAHHolidays.css'

function WhyTAHHolidays() {
    return (
        <section className="why-tah-holidays">
            <div className="container">
                <h2 className="section-title">WHY <span style={{ color: "#0f766e" }}> TAH HOLIDAYS?</span></h2>

                <div className="stats-grid">
                    <div className="stat-item">
                        <div className="stat-icon google-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="rating">
                                <div className="stars">★★★★★</div>
                                <span className="rating-number">4.9</span>
                            </div>
                            <p className="stat-label">Google Rating</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon customers-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-number">15k+</div>
                            <p className="stat-label">Customers Served</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon award-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L14.09 8.26L20.5 9.27L16 13.14L17.18 19.5L12 16.5L6.82 19.5L8 13.14L3.5 9.27L9.91 8.26L12 2Z" />
                            </svg>
                        </div>
                        <div className="stat-content">
                            <div className="stat-number">Award</div>
                            <p className="stat-label">Winners</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon service-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                            <span className="service-badge">24</span>
                        </div>
                        <div className="stat-content">
                            <div className="stat-number">Customer</div>
                            <p className="stat-label">Service</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon experience-icon">
                            <div className="experience-number">5</div>
                            <div className="experience-text">Years</div>
                        </div>
                        <div className="stat-content">
                            <div className="stat-number">of</div>
                            <p className="stat-label">Experience</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyTAHHolidays;
