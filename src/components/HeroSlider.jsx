import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Images accessed directly from public folder
const hero1 = '/hero_security.png';
const slider2 = '/hero_surveillance.png';
const slider3 = '/hero_patrol.png';

const slides = [
    {
        image: hero1,
        title: "Expert Security Solutions",
        subtitle: "Providing professional security and facility services for homes, businesses and industrial sites across India.",
        cta: "Get a Quote",
        link: "/contact"
    },
    {
        image: slider2,
        title: "Advanced Surveillance",
        subtitle: "State-of-the-art monitoring systems ensuring 24/7 protection for your assets.",
        cta: "Our Services",
        link: "/services"
    },
    {
        image: slider3,
        title: "Vigilant Patrolling",
        subtitle: "Dedicated patrol teams preventing threats before they happen.",
        cta: "Contact Us",
        link: "/contact"
    }
];

const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="hero-slider">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`slide ${index === current ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    {/* Company Name Overlay - Positioned High Up */}
                    <h2 className="company-name-overlay">4CE PRAETORIAN SECURITY & FACILITY SERVICE</h2>
                    <p className="iso-certification-overlay">An ISO 9001 : 2015 Certified Company</p>

                    <div className="hero-content">
                        <h1>
                            {slide.title.split(' ').slice(0, 2).join(' ')} <br />
                            <span style={{ color: 'var(--accent-color)' }}>{slide.title.split(' ').slice(2).join(' ')}</span>
                        </h1>
                        <p>{slide.subtitle}</p>
                        <Link to={slide.link} className="btn">{slide.cta}</Link>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default HeroSlider;
