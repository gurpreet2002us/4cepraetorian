import { FaUserShield, FaBroom, FaCalendarCheck, FaPlusCircle, FaCheckCircle, FaDog } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import facilityImg from '../assets/facility_management.jpg';

const Services = () => {
    return (
        <div className="services-page">
            <div className="page-header" style={{
                background: 'linear-gradient(rgba(0, 33, 71, 0.8), rgba(0, 33, 71, 0.8)), url(/hero.png) no-repeat center center/cover',
                padding: '5rem 5%',
                textAlign: 'center',
                color: 'white'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Services</h1>
                <p>Comprehensive Security & Facility Solutions</p>
            </div>

            <section className="services-list" style={{ padding: '5rem 5%', background: 'var(--light-gray)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '5rem' }}>

                    {/* Manned Guarding */}
                    <ServiceSection
                        title="Manned Guarding"
                        desc="Our guards are not just uniforms - they are trained protectors who represent safety and assurance. Each professional is trained in visitor management, access control patrolling and emergency evacuation drills."
                        items={[
                            "Assignment Manager",
                            "Security Officer",
                            "Armed Gunmen",
                            "Personal Security Officer",
                            "Chief Security Officer",
                            "Emergency Rescue Team",
                            "Escort Guards",
                            "Quick Response Team"
                        ]}
                        image="/hero_security.png"
                        icon={<FaUserShield />}
                        reversed={false}
                    />

                    {/* Facility Management */}
                    <ServiceSection
                        title="Facility Management"
                        desc="A clean workplace is a safe workplace. We deliver end-to-end facility management allowing you to focus on business growth. Our trained teams create clean, efficient and well-managed spaces."
                        items={[
                            "Facility Manager",
                            "Pest Control",
                            "Fire Safety",
                            "Sanitization",
                            "Fire Officer",
                            "Waste Management",
                            "Pantry Boys"
                        ]}
                        image={facilityImg}
                        icon={<FaBroom />}
                        reversed={true}
                    />

                    {/* Event Security */}
                    <ServiceSection
                        title="Event Security"
                        desc="Focus on your event, while we focus on safety. From private gatherings to large corporate events, we provide total security management ensuring smooth execution."
                        items={['VIP escorts', 'Bouncers', 'Close protection', 'Access control', 'Crowd management']}
                        image="/hero_patrol.png"
                        icon={<FaCalendarCheck />}
                        reversed={false}
                    />

                </div>
            </section>

            <section className="additional-services" style={{ padding: '5rem 5%', background: 'var(--white)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--primary-color)', fontSize: '2.5rem' }}>Additional Services</h2>
                    <div className="additional-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                        <AdditionalCard text="Monthly night checks & refresher training" icon={<FaCheckCircle />} />
                        <AdditionalCard text="Police & background verification" icon={<FaCheckCircle />} />
                        <AdditionalCard text="Regular backend team supervision" icon={<FaCheckCircle />} />
                        <AdditionalCard text="HR support & compliance sessions" icon={<FaCheckCircle />} />
                        <AdditionalCard text="Quarterly fire drills & security audits" icon={<FaCheckCircle />} />
                        <AdditionalCard text="Dog squad services*" icon={<FaDog />} subtext="*Terms and Conditions apply" />
                    </div>
                </div>
            </section>

            <section className="cta" style={{
                background: 'var(--primary-color)',
                padding: '5rem 5%',
                textAlign: 'center',
                color: 'white',
                position: 'relative',
            }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to upgrade your security?</h2>
                    <p style={{ marginBottom: '2rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>Contact us today for a free consultation.</p>
                    <Link to="/contact" className="btn" style={{ background: 'var(--accent-color)', color: 'var(--primary-color)', padding: '15px 30px', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Get Started</Link>
                </div>
            </section>
        </div>
    );
};

const ServiceSection = ({ title, desc, items, image, icon, reversed }) => (
    <div className="service-section" style={{
        display: 'flex',
        flexDirection: reversed ? 'row-reverse' : 'row',
        gap: '4rem',
        alignItems: 'center',
        background: 'white',
        padding: '3rem',
        borderRadius: '15px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
        flexWrap: 'wrap'
    }}>
        <div className="service-content" style={{ flex: 1, minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2.5rem', color: 'var(--accent-color)' }}>{icon}</span>
                <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', margin: 0 }}>{title}</h2>
            </div>
            <p style={{ marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '1.1rem' }}>{desc}</p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                {items.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaPlusCircle style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }} /> {item}
                    </li>
                ))}
            </ul>
        </div>
        <div className="service-image" style={{ flex: 1, minWidth: '300px' }}>
            <img src={image} alt={title} style={{ width: '100%', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} />
        </div>
    </div>
);

const AdditionalCard = ({ text, icon, subtext }) => (
    <div className="additional-card" style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        borderLeft: '4px solid var(--accent-color)'
    }}>
        <span style={{ fontSize: '1.5rem', color: 'var(--primary-color)' }}>{icon}</span>
        <div>
            <p style={{ fontWeight: '500' }}>{text}</p>
            {subtext && <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.2rem' }}>{subtext}</p>}
        </div>
    </div>
);

export default Services;
