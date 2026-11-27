import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import { FaUserShield, FaClock, FaCertificate, FaBroadcastTower } from 'react-icons/fa';
import valDiscipline from '../assets/value_discipline.png';
import valSupport from '../assets/value_support.png';
import valReliability from '../assets/value_reliability.png';
import valProfessionalism from '../assets/value_professionalism.png';

const Home = () => {
    return (
        <div className="home-page">
            <HeroSlider />

            <section className="features" style={{ padding: '5rem 5%', background: 'var(--white)' }}>
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--primary-color)', fontSize: '2.5rem' }}>Why Choose Us?</h2>
                <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <FeatureCard icon={<FaClock />} title="Always On" desc="24/7 vigilance." />
                    <FeatureCard icon={<FaUserShield />} title="Trained & Verified" desc="Background-checked and certified staff." />
                    <FeatureCard icon={<FaBroadcastTower />} title="Smart Tech" desc="Manpower combined with technology." />
                    <FeatureCard icon={<FaCertificate />} title="Customized Solutions" desc="Tailor-made plans for every client." />
                </div>
            </section>

            <section className="about-preview" style={{ padding: '5rem 5%', background: 'var(--primary-color)' }}>
                <div className="about-container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div className="about-text">
                        <h2 style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>Your Trusted Partner in Safety & Facility Management</h2>
                        <p style={{ marginBottom: '1rem', lineHeight: '1.6', color: 'white' }}>
                            At 4CE Praetorian Security & Facility Services Pvt. Ltd., we don’t just provide guards - we deliver peace of mind. With the perfect balance of discipline and professionalism, we ensure that people, property and assets are always protected.
                        </p>
                        <p style={{ marginBottom: '2rem', lineHeight: '1.6', color: 'white' }}>
                            Our Mission : To create safer workplaces, homes and communities.
                        </p>
                        <Link to="/about" className="btn" style={{
                            padding: '12px 30px',
                            background: 'var(--accent-color)',
                            color: 'var(--primary-color)',
                            textDecoration: 'none',
                            borderRadius: '5px'
                        }}>Read More</Link>
                    </div>
                    <div className="about-img">
                        <img src="/hero_patrol.png" alt="Our Team" style={{ width: '100%', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} />
                    </div>
                </div>
            </section>

            <section className="values-section" style={{ padding: '5rem 5%', background: 'var(--white)', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--primary-color)' }}>Our Core Values</h2>
                <div className="values-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1.5rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <ValueCard
                        img={valDiscipline}
                        title="Discipline"
                        desc="Our team adheres to strict military-grade discipline, ensuring punctual, orderly and precise execution of all security protocols. We pride ourselves on maintaining the highest standards of conduct."
                    />
                    <ValueCard
                        img={valSupport}
                        title="24/7 Support"
                        desc="We provide round-the-clock vigilance and support, ensuring that your premises are protected every single minute. Our control room and rapid response teams are always alert to handle any emergency."
                    />
                    <ValueCard
                        img={valReliability}
                        title="Reliability"
                        desc="Trust is the foundation of security. You can count on our background-verified and rigorously trained personnel to deliver consistent and dependable protection, giving you complete peace of mind."
                    />
                    <ValueCard
                        img={valProfessionalism}
                        title="Professionalism"
                        desc="We represent your brand with dignity. Our guards are not just security personnel but ambassadors of safety, trained in soft skills, visitor management and corporate etiquette."
                    />
                </div>
            </section>

            <section className="cta" style={{
                padding: '5rem 5%',
                textAlign: 'center',
                background: 'var(--accent-color)'
            }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--primary-color)' }}>Ready to Secure Your Premises?</h2>
                    <Link to="/contact" className="btn" style={{
                        padding: '15px 40px',
                        background: 'var(--primary-color)',
                        color: 'var(--accent-color)',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        borderRadius: '5px',
                        fontSize: '1.1rem',
                        display: 'inline-block'
                    }}>Contact Us Today</Link>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="feature-card" style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '10px',
        textAlign: 'center',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        transition: '0.3s'
    }}>
        <div style={{ fontSize: '3rem', color: 'var(--accent-color)', marginBottom: '1rem' }}>{icon}</div>
        <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>{title}</h3>
        <p>{desc}</p>
    </div>
);

const ValueCard = ({ img, title, desc }) => (
    <div className="value-card" style={{
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s ease',
        background: 'white',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        textAlign: 'center'
    }}>
        <div style={{ width: '100%', padding: '0', background: '#fff' }}>
            <img src={img} alt={title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
        <div style={{ padding: '1.5rem', textAlign: 'center', flex: 1 }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '1.25rem' }}>{title}</h3>
            <p style={{ color: '#555', lineHeight: '1.6', fontSize: '0.9rem' }}>{desc}</p>
        </div>
    </div>
);

export default Home;
