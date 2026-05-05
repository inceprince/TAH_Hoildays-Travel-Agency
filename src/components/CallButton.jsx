import React, { useState } from 'react';
import './CallButton.css';

// Images
import whatsappIcon from '../assets/whatsapp.png';
import phoneIcon from '../assets/phone.png';

const CallButton = () => {
    const phoneNumber = "8431789680";
    const [showOptions, setShowOptions] = useState(false);

    const handleWhatsAppClick = () => {
        const whatsappUrl = `https://wa.me/91${phoneNumber.replace(/\s/g, '')}`;
        window.open(whatsappUrl, '_blank');
    };

    const handlePhoneClick = () => {
        window.location.href = `tel:${phoneNumber}`;
    };

    const toggleOptions = () => {
        setShowOptions(!showOptions);
    };

    return (
        <div className="call-button-container">
            <div className="call-options-wrapper">
                <button
                    className="call-button-circle"
                    aria-label="Contact options"
                    onClick={toggleOptions}
                >
                    <img src={phoneIcon} alt="Phone" className="phone-icon" />
                </button>

                {showOptions && (
                    <div className="contact-options">
                        <button
                            className="contact-option whatsapp-option"
                            onClick={handleWhatsAppClick}
                            aria-label="Contact on WhatsApp"
                        >
                            <img src={whatsappIcon} alt="WhatsApp" className="option-icon" />
                            <span>WhatsApp</span>
                        </button>

                        <button
                            className="contact-option call-option"
                            onClick={handlePhoneClick}
                            aria-label="Call us"
                        >
                            <img src={phoneIcon} alt="Phone" className="option-icon" />
                            <span>84317 89680</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CallButton;
