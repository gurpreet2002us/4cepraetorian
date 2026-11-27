import { FaHandshake, FaStar, FaUsers, FaUserClock, FaEye, FaBullseye } from 'react-icons/fa';
import founderImg from '../assets/founder.jpg';

const About = () => {
    return (
        <div className="about-page">
            <div className="page-header" style={{
                background: 'linear-gradient(rgba(0, 33, 71, 0.8), rgba(0, 33, 71, 0.8)), url(/hero.png) no-repeat center center/cover',
                padding: '5rem 5%',
                textAlign: 'center',
                color: 'white'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>About Us</h1>
                <p>Your Trusted Partner in Safety & Facility Management</p>
            </div>

            <section className="about-content" style={{ padding: '5rem 5%', maxWidth: '1200px', margin: '0 auto' }}>
                <div className="content-block" style={{ marginBottom: '4rem' }}>
                    <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '2rem' }}>About Us</h2>
                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        At 4CE Praetorian Security & Facility Services Pvt. Ltd., we don't just provide guards - we deliver peace of mind. With the perfect balance of discipline and professionalism, we ensure that people, property and assets are always protected.
                    </p>
                </div>

                <div className="vision-mission" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                    <div className="vm-card" style={{ background: 'var(--light-gray)', padding: '2rem', borderLeft: '5px solid var(--accent-color)' }}>
                        <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaBullseye style={{ color: 'var(--accent-color)' }} /> Our Mission
                        </h3>
                        <p>To create safer workplaces, homes and communities.</p>
                    </div>
                    <div className="vm-card" style={{ background: 'var(--light-gray)', padding: '2rem', borderLeft: '5px solid var(--accent-color)' }}>
                        <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaStar style={{ color: 'var(--accent-color)' }} /> Our Values
                        </h3>
                        <p>Reliability | Discipline | Professionalism | 24/7 Support</p>
                    </div>
                </div>
            </section>

            <section className="founder-section" style={{ padding: '5rem 5%', background: 'var(--white)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--primary-color)', fontSize: '2.5rem' }}>Our Founder</h2>

                    <div className="founder-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div className="founder-img">
                            <img src={founderImg} alt="Mr. Gurjinder Singh" style={{ width: '100%', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} />
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <h3 style={{ color: 'var(--primary-color)' }}>Mr. Gurjinder Singh</h3>
                                <p style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>Director</p>
                            </div>
                        </div>
                        <div className="founder-info">
                            <div className="military-exp" style={{ marginBottom: '2rem' }}>
                                <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Military Experience</h3>
                                <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>From the Battlefield to the Boardroom - Discipline Meets Professionalism.</p>
                                <p style={{ marginBottom: '1rem' }}>Mr. Gurjinder Singh served over 17 years in the Indian Army, wearing the maroon beret and was deployed across diverse terrains and insurgent zones including the Rajasthan deserts, Leh Ladakh, the Doda Sector and the Line of Control.</p>
                                <p style={{ marginBottom: '1rem' }}>Trained in para jumping and free-fall combat. Worked with Special Group, Rashtriya Rifles (counter-insurgency), National Security Guards (NSG), Special Task Force (STF) and DRDO Bangalore.</p>
                            </div>
                            <div className="corporate-exp">
                                <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Corporate Experience</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                                        <strong>Assistant General Manager:</strong> Complete operations.
                                    </li>
                                    <li style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                                        <strong>Senior Manager:</strong> Operations oversight for 260+ sites across Karnataka.
                                    </li>
                                    <li>
                                        <strong>Operations Manager:</strong> Managed 65+ sites, risk assessments and compliance.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="md-message" style={{ padding: '5rem 5%', background: 'var(--primary-color)', color: 'white' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '2rem', color: 'var(--accent-color)', fontSize: '2.5rem' }}>From the Desk of the Director</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.8' }}>
                        "After 17 years of service in the Indian Army and leading corporate security operations, I founded 4CE Praetorian with a clear vision - to bring discipline, commitment and professionalism to private security and facility management. Every service we provide serves one clear purpose: protecting lives, property and trust. This journey has only just begun."
                    </p>
                    <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                        With respect and commitment,<br />
                        Gurjinder Singh
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
