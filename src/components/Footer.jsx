import { Link } from 'react-router-dom';
const logo = '/logo_new.png';
import { FaFacebook, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <div className="footer-logo">
                    <img src={logo} alt="4CE Praetorian Security" />
                    <h3 style={{ marginBottom: '0' }}>4CE PRAETORIAN</h3>
                    <p style={{ fontSize: '0.85rem', fontStyle: 'italic', marginTop: '0', marginBottom: '10px' }}>An ISO 9001 : 2015 Certified Company</p>
                    <p style={{ whiteSpace: 'nowrap' }}>Your trusted partner in security and facility management.</p>
                </div>
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/training">Training</Link></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h4>Important Links</h4>
                    <ul>
                        <li><Link to="/career">Career</Link></li>
                        <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link to="/terms">Terms</Link></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h4>Contact Us</h4>
                    <p><FaPhone /> +91-8197255618</p>
                    <p><FaEnvelope /> info@4cepraetorian.com</p>
                    <p><FaMapMarkerAlt /> Bangalore, Karnataka</p>

                    <div className="social-links" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                        <a href="#"><FaFacebook style={{ fontSize: '1.5rem', color: 'white' }} /></a>
                        <a href="#"><FaXTwitter style={{ fontSize: '1.5rem', color: 'white' }} /></a>
                        <a href="#"><FaLinkedin style={{ fontSize: '1.5rem', color: 'white' }} /></a>
                    </div>
                </div>
            </div>
            <div className="copy">
                <p>&copy; 2025 4CE Praetorian Security. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
