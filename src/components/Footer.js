import React from 'react';

const Footer = () => {
  return (
    <footer className="footer bg-gradient text-secondary text-white text-center py-4">
      <div className="container">
        <p className="mb-0 fw-bold">
          <i className="fas fa-code me-2"></i>
          Created by Rachit Kumar and Riya Dhiryan
          {/* <i className="fas fa-heart text-danger ms-2"></i> */}
        </p>
        <p className="mb-0 small opacity-75">
          <i className="fas fa-language me-1"></i>
          Language Learning Game &copy;2025
        </p>
      </div>
    </footer>
  );
};

export default Footer;
