import React, { useState, useEffect } from 'react';
import './UnderConstructionBanner.css';

const UnderConstructionBanner = () => {
  // const [isVisible, setIsVisible] = useState(true);

  // useEffect(() => {
  //   if (isVisible) {
  //     document.body.classList.add('under-construction-active');
  //   } else {
  //     document.body.classList.remove('under-construction-active');
  //   }

  //   return () => {
  //     document.body.classList.remove('under-construction-active');
  //   };
  // }, [isVisible]);

  // const handleClose = () => {
  //   setIsVisible(false);
  // };

  // if (!isVisible) return null;

  // return (
  //   <div className="under-construction-banner">
  //     <div className="banner-backdrop"></div>
  //     <div className="banner-container">
  //       <div className="banner-left">
  //         <div className="status-indicator">
  //           <div className="pulse-dot"></div>
  //           <span className="status-text">LIVE</span>
  //         </div>
  //       </div>

  //       <div className="banner-center">
  //         <div className="banner-content-wrapper">
  //           <div className="banner-text-content">
  //             <h4 className="banner-title">Our Website is Under Progress</h4>
  //             <p className="banner-subtitle">Building amazing travel experiences</p>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="banner-right">
  //         <button
  //           className="banner-close-btn"
  //           onClick={handleClose}
  //           aria-label="Close banner"
  //         >
  //           <span className="close-line"></span>
  //           <span className="close-line"></span>
  //         </button>
  //       </div>
  //     </div>
  //   </div>
  // );

  return null;
};

export default UnderConstructionBanner;
