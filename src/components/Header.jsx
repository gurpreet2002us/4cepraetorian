import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
const logo = '/logo_new.png'; // Accessing from public folder

const Header = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const location = useLocation();

    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <header>
            <nav className="navbar">
                <div className="nav-left" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div className="logo">
                        <Link to="/">
                            <img src={logo} alt="4CE Praetorian Security" />
                        </Link>
                    </div>
                    <ul className={`nav-links ${isNavOpen ? 'active' : ''}`}>
                        <li><Link to="/" className={isActive('/')} onClick={() => setIsNavOpen(false)}>Home</Link></li>
                        <li><Link to="/about" className={isActive('/about')} onClick={() => setIsNavOpen(false)}>About Us</Link></li>
                        <li><Link to="/services" className={isActive('/services')} onClick={() => setIsNavOpen(false)}>Services</Link></li>
                        <li><Link to="/career" className={isActive('/career')} onClick={() => setIsNavOpen(false)}>Career</Link></li>
                        <li><Link to="/training" className={isActive('/training')} onClick={() => setIsNavOpen(false)}>Training</Link></li>
                        <li><Link to="/contact" className={isActive('/contact')} onClick={() => setIsNavOpen(false)}>Contact Us</Link></li>
                    </ul>
                </div>

                <div className="nav-contact" style={{ display: 'flex', gap: '2rem', fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '600', alignItems: 'center', whiteSpace: 'nowrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                        <FaPhoneAlt style={{ color: '#D4AF37', fontSize: '1rem' }} />
                        +91-8197255618
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                        <FaEnvelope style={{ color: '#D4AF37', fontSize: '1rem' }} />
                        info@4cepraetorian.com
                    </span>
                </div>

                <div className="hamburger" onClick={toggleNav}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </header>
    );
};

export default Header;
