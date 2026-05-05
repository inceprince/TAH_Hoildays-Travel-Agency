import React, { useState } from 'react';
import './InquiryForm.css';

const InquiryForm = ({ isOpen, onClose, packageName }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        destination: 'dubai',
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

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
            newErrors.name = 'Name should contain only letters';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name should be at least 2 characters';
        }

        if (!formData.contactNumber.trim()) {
            newErrors.contactNumber = 'Contact number is required';
        } else if (!/^\d{10}$/.test(formData.contactNumber.replace(/\s/g, ''))) {
            newErrors.contactNumber = 'Contact number should be exactly 10 digits';
        }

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

        if (name === 'contactNumber') {
            const numericValue = value.replace(/\D/g, '');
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

        // Temporarily bypass validation for testing
        // if (validateFollowUpForm()) {
        const payload = {
            package: packageName,
            primaryDetails: formData,
            followUpDetails: followUpData
        };

        // Format inquiry message for WhatsApp
        const inquiryMessage = formatInquiryMessage(payload);

        // Debug logging
        console.log('Package Name:', packageName);
        console.log('Form Data:', formData);
        console.log('Follow Up Data:', followUpData);
        console.log('Inquiry Message:', inquiryMessage);

        // Send via WhatsApp
        const phoneNumber = "+918431789680";
        const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(inquiryMessage)}`;

        console.log('WhatsApp URL:', whatsappUrl);
        window.open(whatsappUrl, '_blank');

        console.log('Inquiry submission:', payload);

        // Show success message
        showSuccessMessage('Redirecting to WhatsApp to send your inquiry...');

        // Reset form
        setStep(1);
        setFormData({ name: '', contactNumber: '', destination: 'dubai', travelDate: '' });
        setFollowUpData({ specialOccasion: '', departureCity: '', travelMonth: '', language: '', bookingWindow: '', destinationBudget: '', overallBudget: '' });

        onClose();
        // }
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

    const formatInquiryMessage = (payload) => {
        const { package: pkgName, primaryDetails, followUpDetails: followUp } = payload;

        let message = `NEW TRAVEL INQUIRY\n\n`;
        message += `Package: ${pkgName}\n\n`;
        message += `Name: ${primaryDetails.name}\n`;
        message += `Contact: ${primaryDetails.contactNumber}\n`;
        message += `Destination: ${pkgName}\n`;
        message += `Travel Date: ${primaryDetails.travelDate}\n\n`;

        message += `Special Occasion: ${followUp.specialOccasion}\n`;
        message += `Departure City: ${followUp.departureCity}\n`;
        message += `Travel Month: ${followUp.travelMonth}\n`;
        message += `Language: ${followUp.language}\n`;
        message += `Booking Window: ${followUp.bookingWindow}\n`;
        message += `Overall Budget: ${followUp.overallBudget}\n`;

        if (followUp.destinationBudget && followUp.destinationBudget !== 'They are not in my budget') {
            message += `Destination Budget: ${followUp.destinationBudget}\n`;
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
        'Dubai – ₹82,999 per person',
        'Dubai with Abu Dhabi – ₹91,499 per person',
        'Dubai & Abu Dhabi Wonders – ₹1,01,499 per person',
        'Dubai Delights – ₹77,599 per person',
        'They are not in my budget'
    ];
    const overallBudgetOptions = [
        '₹25,000 or less',
        '₹25,000 – ₹50,000',
        '₹50,000 – ₹75,000',
        '₹75,000 – ₹1,00,000',
        'Above ₹1,00,000'
    ];

    if (!isOpen) return null;

    return (
        <div className="inquiry-overlay" onClick={onClose}>
            <div className="inquiry-modal" onClick={(e) => e.stopPropagation()}>
                <button className="inquiry-close" onClick={onClose}>×</button>

                <div className="inquiry-header">
                    <h2>Inquire About {packageName}</h2>
                    <p>Fill in your details and we'll get back to you soon!</p>
                </div>

                {step === 1 ? (
                    <form className="inquiry-form" onSubmit={handlePrimarySubmit}>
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
                    <form className="inquiry-form follow-up" onSubmit={handleFollowUpSubmit}>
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

                            {/* <div className="form-group">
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
                            </div> */}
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
        </div>
    );
};

export default InquiryForm;
