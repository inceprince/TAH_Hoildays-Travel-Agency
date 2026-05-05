import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        destination: '',
        otherDestination: '',
        travelDate: ''
    });

    const [followUpData, setFollowUpData] = useState({
        specialOccasion: '',
        departureCity: '',
        travelMonth: '',
        language: '',
        bookingWindow: '',
        destinationBudget: '',
        overallBudget: ''
    });

    const [errors, setErrors] = useState({});
    const [followUpErrors, setFollowUpErrors] = useState({});

    const validatePrimaryForm = () => {
        const newErrors = {};

        // Name validation - letters only, min 2 characters
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
            newErrors.name = 'Name should contain only letters';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name should be at least 2 characters';
        }

        // Contact number validation - exactly 10 digits
        if (!formData.contactNumber.trim()) {
            newErrors.contactNumber = 'Contact number is required';
        } else if (!/^\d{10}$/.test(formData.contactNumber.replace(/\s/g, ''))) {
            newErrors.contactNumber = 'Contact number should be exactly 10 digits';
        }

        // Destination validation
        if (!formData.destination) {
            newErrors.destination = 'Destination is required';
        } else if (formData.destination === 'other' && !formData.otherDestination.trim()) {
            newErrors.otherDestination = 'Please specify your destination';
        }

        // Travel date validation
        if (!formData.travelDate) {
            newErrors.travelDate = 'Travel date is required';
        } else {
            const selectedDate = new Date(formData.travelDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.travelDate = 'Travel date cannot be in the past';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateFollowUpForm = () => {
        const newErrors = {};
        Object.entries(followUpData).forEach(([key, value]) => {
            if (!value) {
                newErrors[key] = 'This field is required';
            }
        });
        setFollowUpErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Prevent alphabetic characters in contact number
        if (name === 'contactNumber') {
            const numericValue = value.replace(/\D/g, ''); // Remove non-numeric characters
            setFormData({
                ...formData,
                [name]: numericValue
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const handleFollowUpChange = (e) => {
        const { name, value } = e.target;
        setFollowUpData({
            ...followUpData,
            [name]: value
        });
        if (followUpErrors[name]) {
            setFollowUpErrors({
                ...followUpErrors,
                [name]: ''
            });
        }
    };

    const handlePrimarySubmit = (e) => {
        e.preventDefault();
        if (validatePrimaryForm()) {
            setStep(2);
        }
    };

    const handleFollowUpSubmit = (e) => {
        e.preventDefault();
        if (validateFollowUpForm()) {
            // Format inquiry message for WhatsApp
            const inquiryMessage = formatInquiryMessage({
                primaryDetails: formData,
                followUpDetails: followUpData
            });

            // Redirect to WhatsApp with pre-filled message
            const phoneNumber = '+918431789680';
            const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(inquiryMessage)}`;

            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');

            // Show success message
            showSuccessMessage('Redirecting to WhatsApp to send your inquiry...');

            // Reset form
            setStep(1);
            setFormData({ name: '', contactNumber: '', destination: '', otherDestination: '', travelDate: '' });
            setFollowUpData({ specialOccasion: '', departureCity: '', travelMonth: '', language: '', bookingWindow: '', destinationBudget: '', overallBudget: '' });
        }
    };

    const showSuccessMessage = (message) => {
        // Create success modal
        const successModal = document.createElement('div');
        successModal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 30px 40px;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(40, 167, 69, 0.3);
            z-index: 10000;
            text-align: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            animation: successPop 0.5s ease-out;
        `;
        successModal.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px;">✅</div>
            <h3 style="margin: 0 0 10px 0; font-size: 1.5rem;">Success!</h3>
            <p style="margin: 0; font-size: 1rem;">${message}</p>
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes successPop {
                0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
                50% { transform: translate(-50%, -50%) scale(1.1); }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(successModal);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (successModal.parentElement) {
                successModal.remove();
            }
        }, 5000);
    };

    const showErrorMessage = (message) => {
        // Create error modal
        const errorModal = document.createElement('div');
        errorModal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #dc3545, #c82333);
            color: white;
            padding: 30px 40px;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(220, 53, 69, 0.3);
            z-index: 10000;
            text-align: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            animation: errorPop 0.5s ease-out;
        `;
        errorModal.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px;">❌</div>
            <h3 style="margin: 0 0 10px 0; font-size: 1.5rem;">Error!</h3>
            <p style="margin: 0; font-size: 1rem;">${message}</p>
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes errorPop {
                0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
                50% { transform: translate(-50%, -50%) scale(1.1); }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(errorModal);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorModal.parentElement) {
                errorModal.remove();
            }
        }, 5000);
    };

    // Format inquiry message for WhatsApp
    const formatInquiryMessage = (payload) => {
        const { primaryDetails, followUpDetails } = payload;

        let message = `NEW TRAVEL INQUIRY\n\n`;
        message += `Name: ${primaryDetails.name}\n`;
        message += `Contact: ${primaryDetails.contactNumber}\n`;
        message += `Destination: ${primaryDetails.destination === 'other' ? primaryDetails.otherDestination : primaryDetails.destination}\n`;
        message += `Travel Date: ${primaryDetails.travelDate}\n\n`;

        message += `Special Occasion: ${followUpDetails.specialOccasion}\n`;
        message += `Departure City: ${followUpDetails.departureCity}\n`;
        message += `Travel Month: ${followUpDetails.travelMonth}\n`;
        message += `Language: ${followUpDetails.language}\n`;
        message += `Booking Window: ${followUpDetails.bookingWindow}\n`;
        message += `Overall Budget: ${followUpDetails.overallBudget}\n`;

        if (followUpDetails.destinationBudget && followUpDetails.destinationBudget !== 'They are not in my budget') {
            message += `Destination Budget: ${followUpDetails.destinationBudget}\n`;
        }

        message += `\nPlease contact the customer ASAP!\n`;
        message += `Submitted: ${new Date().toLocaleString()}`;

        return message;
    };

    const occasionOptions = ['Honeymoon', 'Anniversary', 'Birthday', 'Family Trip', 'Friends Trip', 'Solo Trip'];
    const cityOptions = ['Ahmedabad', 'Mumbai', 'Pune', 'Vadodara', 'Surat', 'Rajkot', 'Nashik', 'Other'];
    const monthOptions = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const languageOptions = ['Gujarati', 'Marathi', 'Hindi', 'English'];
    const bookingWindowOptions = ['Within a week', 'In a month', 'Within 60 days', 'Not sure, just exploring'];
    const destinationBudgetOptions = [
        'Thailand – ₹36,999 per person',
        'Bali – ₹74,999 per person',
        'Dubai – ₹89,999 per person',
        'Vietnam – ₹99,999 per person',
        'They are not in my budget'
    ];
    const overallBudgetOptions = [
        '₹25,000 or less',
        '₹25,000 – ₹50,000',
        '₹50,000 – ₹75,000',
        '₹75,000 – ₹1,00,000',
        'Above ₹1,00,000'
    ];

    return (
        <section className="contact-section">
            <div className="contact-header">
                <p className="contact-label">BOOK YOUR</p>
                <h2 className="contact-heading">Dream <span>Trip</span></h2>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <h3>Visit Us</h3>
                            <p>Whitefield<br />Bangalore, Karnataka, India</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <h3>Call Us</h3>
                            <p>84317 89680</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </div>
                        <div className="contact-details">
                            <h3>Email Us</h3>
                            <p>inceprince92@gmail.com</p>
                        </div>
                    </div>
                </div>

                {step === 1 ? (
                    <form className="contact-form" onSubmit={handlePrimarySubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className={errors.name ? 'error' : ''}
                                    required
                                />
                                {errors.name && <span className="error-message">{errors.name}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="contactNumber">Contact Number</label>
                                <input
                                    type="tel"
                                    id="contactNumber"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    className={errors.contactNumber ? 'error' : ''}
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength="10"
                                    required
                                />
                                {errors.contactNumber && <span className="error-message">{errors.contactNumber}</span>}
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="destination">Destination</label>
                            <select
                                id="destination"
                                name="destination"
                                value={formData.destination}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select your destination</option>
                                <option value="ladakh">Ladakh</option>
                                <option value="kashmir">Kashmir</option>
                                <option value="goa">Goa</option>
                                <option value="kerala">Kerala</option>
                                <option value="himachal">Himachal</option>
                                <option value="andaman">Andaman</option>
                                <option value="north-east">North East</option>
                                <option value="nepal">Nepal</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.destination && <span className="error-message">{errors.destination}</span>}
                        </div>

                        {formData.destination === 'other' && (
                            <div className="form-group">
                                <label htmlFor="otherDestination">Specify Destination</label>
                                <input
                                    type="text"
                                    id="otherDestination"
                                    name="otherDestination"
                                    value={formData.otherDestination}
                                    onChange={handleChange}
                                    placeholder="Enter your custom destination"
                                    className={errors.otherDestination ? 'error' : ''}
                                    required
                                />
                                {errors.otherDestination && <span className="error-message">{errors.otherDestination}</span>}
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="travelDate">Travel Date</label>
                            <input
                                type="date"
                                id="travelDate"
                                name="travelDate"
                                value={formData.travelDate}
                                onChange={handleChange}
                                required
                            />
                            {errors.travelDate && <span className="error-message">{errors.travelDate}</span>}
                        </div>

                        <button type="submit" className="submit-btn">Next</button>
                    </form>
                ) : (
                    <form className="contact-form follow-up" onSubmit={handleFollowUpSubmit}>
                        <div className="form-row follow-up-row">
                            <div className="form-group">
                                <label htmlFor="specialOccasion">Is there any special occasion?</label>
                                <select
                                    id="specialOccasion"
                                    name="specialOccasion"
                                    value={followUpData.specialOccasion}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.specialOccasion ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {occasionOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.specialOccasion && <span className="error-message">{followUpErrors.specialOccasion}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="departureCity">Choose departure city</label>
                                <select
                                    id="departureCity"
                                    name="departureCity"
                                    value={followUpData.departureCity}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.departureCity ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {cityOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.departureCity && <span className="error-message">{followUpErrors.departureCity}</span>}
                            </div>
                        </div>

                        <div className="form-row follow-up-row">
                            <div className="form-group">
                                <label htmlFor="travelMonth">Preferred travel month</label>
                                <select
                                    id="travelMonth"
                                    name="travelMonth"
                                    value={followUpData.travelMonth}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.travelMonth ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {monthOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.travelMonth && <span className="error-message">{followUpErrors.travelMonth}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="language">Preferred language</label>
                                <select
                                    id="language"
                                    name="language"
                                    value={followUpData.language}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.language ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {languageOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.language && <span className="error-message">{followUpErrors.language}</span>}
                            </div>
                        </div>

                        <div className="form-row follow-up-row">
                            <div className="form-group">
                                <label htmlFor="bookingWindow">When are you looking to book?</label>
                                <select
                                    id="bookingWindow"
                                    name="bookingWindow"
                                    value={followUpData.bookingWindow}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.bookingWindow ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {bookingWindowOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.bookingWindow && <span className="error-message">{followUpErrors.bookingWindow}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="destinationBudget">Destination & budget (incl. flights)</label>
                                <select
                                    id="destinationBudget"
                                    name="destinationBudget"
                                    value={followUpData.destinationBudget}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.destinationBudget ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {destinationBudgetOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.destinationBudget && <span className="error-message">{followUpErrors.destinationBudget}</span>}
                            </div>
                        </div>

                        <div className="form-row follow-up-row">
                            <div className="form-group">
                                <label htmlFor="overallBudget">Overall budget</label>
                                <select
                                    id="overallBudget"
                                    name="overallBudget"
                                    value={followUpData.overallBudget}
                                    onChange={handleFollowUpChange}
                                    className={followUpErrors.overallBudget ? 'error' : ''}
                                >
                                    <option value="">Select</option>
                                    {overallBudgetOptions.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                                {followUpErrors.overallBudget && <span className="error-message">{followUpErrors.overallBudget}</span>}
                            </div>

                            <div className="form-group placeholder" aria-hidden="true" />
                        </div>

                        <button type="submit" className="submit-btn submit-secondary">Submit Feedback</button>
                    </form>
                )}
            </div>
        </section>
    );
};

export default ContactForm;
