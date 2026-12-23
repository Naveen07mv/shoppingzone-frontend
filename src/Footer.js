import React from 'react';
import { FiClock, FiPhone, FiMail } from 'react-icons/fi';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-column">
                    <h3>CUSTOMER CARE</h3>

                    <div className="footer-info">
                        <span className="footer-icon"><FiClock /></span>
                        <div>
                            <h4>STORE HOURS</h4>
                            <p>11:00 - 8:00, Monday - Saturday</p>
                        </div>
                    </div>

                    <div className="footer-info">
                        <span className="footer-icon"><FiPhone /></span>
                        <div>
                            <h4>CALL US</h4>
                            <p>7010343521</p>
                        </div>
                    </div>

                    <div className="footer-info">
                        <span className="footer-icon"><FiMail /></span>
                        <div>
                            <h4>EMAIL US</h4>
                            <p>shoppingzone980@gmail.com</p>
                        </div>
                    </div>
                </div>

                <div className="footer-column">
                    <h3>HELP & INFORMATION</h3>

                    <ul>
                        <li>Terms & Conditions</li>
                        <li>Privacy Policy</li>
                        <li>Frequently Asked Questions</li>
                        <li>Support</li>
                        <li>Contact us</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>STAY CONNECTED</h3>
                    <p>Follow us on social media and stay up to date.</p>
                </div>

            </div>

            <div className="footer-bottom">
                © 2026 shoppingzone. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;