import { FaGraduationCap, FaBriefcaseMedical, FaArrowCircleUp } from 'react-icons/fa';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Career = () => {
    return (
        <div className="career-page">
            <div className="page-header" style={{
                backgroundImage: 'url(/career_hero.png)',
                padding: '8rem 5%',
                textAlign: 'center',
                color: 'white',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 33, 71, 0.7)' }}></div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Join Our Team</h1>
                    <p style={{ fontSize: '1.2rem' }}>Build a rewarding career with India's leading security provider.</p>
                </div>
            </div>

            <section className="career-content" style={{ padding: '5rem 5%' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Why Work With Us?</h2>
                        <p>We believe our employees are our greatest asset. We offer competitive salaries, comprehensive training and opportunities for growth.</p>
                    </div>

                    <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                        <BenefitCard icon={<FaGraduationCap />} title="Paid Training" desc="Skill development programs to keep you ahead." />
                        <BenefitCard icon={<FaBriefcaseMedical />} title="Health Benefits" desc="Comprehensive medical coverage for you and family." />
                        <BenefitCard icon={<FaArrowCircleUp />} title="Career Growth" desc="Clear path for promotion and leadership roles." />
                    </div>

                    <div className="application-form" style={{ background: 'var(--white)', boxShadow: '0 0 20px rgba(0,0,0,0.1)', padding: '3rem', borderRadius: '10px' }}>
                        <h3 style={{ color: 'var(--primary-color)', marginBottom: '2rem', textAlign: 'center' }}>Apply Now</h3>
                        <CareerForm />
                    </div>
                </div>
            </section>
        </div>
    );
};

const CareerForm = () => {
    const form = useRef();
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // UPDATED WITH USER KEYS
        const SERVICE_ID = 'service_khsupvn';
        const TEMPLATE_ID = 'template_7ltbg4f';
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <input type="text" name="first_name" placeholder="First Name" required style={inputStyle} />
                <input type="text" name="last_name" placeholder="Last Name" required style={inputStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <input type="email" name="user_email" placeholder="Email Address" required style={inputStyle} />
                <input type="tel" name="contact_number" placeholder="Phone Number" required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
                <select name="position" required style={inputStyle}>
                    <option value="">Select Position</option>
                    <option value="security_guard">Security Guard</option>
                    <option value="supervisor">Supervisor</option>
                    <option value="cpo">Close Protection Officer</option>
                    <option value="technician">Systems Technician</option>
                </select>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
                <textarea name="cover_letter" placeholder="Brief Cover Letter / Experience" required style={{ ...inputStyle, height: '100px' }}></textarea>
            </div>
            <button type="submit" className="btn" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'var(--primary-color)', color: 'white', padding: '15px', borderRadius: '5px', fontSize: '1rem' }}>
                {status === 'sending' ? 'Sending...' : 'Submit Application'}
            </button>
            {status === 'success' && <p style={{ color: 'green', marginTop: '1rem', textAlign: 'center' }}>Application sent successfully!</p>}
            {status === 'error' && <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>Failed to send application. Please check console.</p>}
        </form>
    );
};

const BenefitCard = ({ icon, title, desc }) => (
    <div className="benefit-card" style={{ textAlign: 'center', padding: '2rem', background: 'var(--light-gray)', borderRadius: '10px' }}>
        <div style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>{icon}</div>
        <h3>{title}</h3>
        <p>{desc}</p>
    </div>
);

const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    boxSizing: 'border-box'
};

export default Career;
