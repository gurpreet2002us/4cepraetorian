import { FaLocationArrow, FaPhone, FaEnvelope, FaGlobe } from 'react-icons/fa';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="page-header" style={{
                background: 'linear-gradient(rgba(0, 33, 71, 0.8), rgba(0, 33, 71, 0.8)), url(/hero.png) no-repeat center center/cover',
                padding: '5rem 5%',
                textAlign: 'center',
                color: 'white'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Contact Us</h1>
                <p>We are here to answer any questions you may have about our security services.</p>
            </div>

            <section className="contact-section" style={{ padding: '5rem 5%' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                    <div className="contact-info">
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}>Contact Details</h2>
                        <InfoItem icon={<FaLocationArrow />} title="Registered & Branch Address" desc="Number D, Khata Number 43/2-44/4B, Balaji Layout 5, Kodigehalli, Bangalore – 560094, Karnataka" />
                        <InfoItem icon={<FaPhone />} title="Phone" desc="+91-8197255618" />
                        <InfoItem icon={<FaEnvelope />} title="Email" desc="info@4cepraetorian.com" />
                        <InfoItem icon={<FaGlobe />} title="Website" desc="www.4cepraetorian.com" />

                        <div style={{ marginTop: '2rem' }}>
                            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Key Contact Person</h3>
                            <p style={{ fontWeight: 'bold' }}>Gurjinder Singh</p>
                        </div>
                    </div>

                    <div className="contact-form-container" style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Send Message</h2>
                        <ContactForm />
                    </div>

                </div>
            </section>

            <div className="map-section">
                {/* Updated Map to Bangalore location approximately */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.698377759604!2d77.57563854832561!3d13.048386377712392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17a000000001%3A0x0!2sKodigehalli%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1703058897586!5m2!1sen!2sin"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        </div>
    );
};

const InfoItem = ({ icon, title, desc }) => (
    <div className="info-item" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ fontSize: '1.5rem', color: 'var(--accent-color)' }}>{icon}</div>
        <div>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{title}</h3>
            <p>{desc}</p>
        </div>
    </div>
);

const ContactForm = () => {
    const form = useRef();
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // UPDATED WITH USER KEYS
        const SERVICE_ID = 'service_khsupvn';
        const TEMPLATE_ID = 'template_3r405ht';
        const PUBLIC_KEY = 'bC6MyYIhqg1I59B6o';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                e.target.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <form ref={form} onSubmit={sendEmail}>
            <div style={{ marginBottom: '1.5rem' }}>
                <input type="text" name="user_name" placeholder="Your Name" required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
                <input type="email" name="user_email" placeholder="Your Email" required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
                <input type="tel" name="contact_number" placeholder="Phone Number" required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
                <textarea name="message" placeholder="Message" required style={{ ...inputStyle, height: '150px' }}></textarea>
            </div>
            <button type="submit" className="btn" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--primary-color)', color: 'white', padding: '15px', borderRadius: '5px', fontSize: '1rem' }}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p style={{ color: 'green', marginTop: '1rem' }}>Message sent successfully!</p>}
            {status === 'error' && <p style={{ color: 'red', marginTop: '1rem' }}>Failed to send message. Please check console or try again.</p>}
        </form>
    );
};

const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    boxSizing: 'border-box'
};

export default Contact;
