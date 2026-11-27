import { FaDumbbell, FaFireExtinguisher, FaBalanceScale, FaMedkit, FaBroadcastTower, FaUserMd } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Training = () => {
    return (
        <div className="training-page">
            <div className="page-header" style={{
                backgroundImage: 'url(/training_hero.png)',
                padding: '8rem 5%',
                textAlign: 'center',
                color: 'white',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 33, 71, 0.7)' }}></div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Excellence Through Training</h1>
                    <p style={{ fontSize: '1.2rem' }}>Setting the industry standard for disciplined and effective security personnel.</p>
                </div>
            </div>

            <section className="training-intro" style={{ padding: '5rem 5%', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
                <h2 style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}>Our Training Standards</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>At 4CE Praetorian, we believe that a security guard is only as good as their training. That's why every member of our force undergoes a rigorous training program that complies with PSARA (Private Security Agencies Regulation Act) guidelines and international best practices.</p>
            </section>

            <section className="curriculum" style={{ padding: '5rem 5%', background: 'var(--light-gray)' }}>
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--primary-color)' }}>Training Curriculum</h2>
                <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <FeatureCard icon={<FaDumbbell />} title="Physical Fitness" desc="Intensive physical conditioning to ensure guards are fit, agile and capable of handling physical challenges." />
                    <FeatureCard icon={<FaFireExtinguisher />} title="Fire Safety" desc="Hands-on training in fire prevention, evacuation procedures and using firefighting equipment." />
                    <FeatureCard icon={<FaBalanceScale />} title="Legal Aspects" desc="Understanding the legal rights and responsibilities of a security officer, including powers of arrest." />
                    <FeatureCard icon={<FaMedkit />} title="First Aid" desc="Certified first aid and CPR training to provide immediate assistance in medical emergencies." />
                    <FeatureCard icon={<FaBroadcastTower />} title="Communication" desc="Training in clear verbal communication, radio protocols and report writing." />
                    <FeatureCard icon={<FaUserMd />} title="Crisis Management" desc="Crowd control techniques, conflict de-escalation and emergency response protocols." />
                </div>
            </section>

            <section className="cta" style={{
                background: 'var(--primary-color)',
                textAlign: 'center',
                padding: '5rem 5%',
                position: 'relative',
                color: 'white'
            }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Added inline color and !important class equivalent to force white text */}
                    <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem', color: 'white' }}>Hire Trained Professionals</h2>
                    <Link to="/contact" className="btn" style={{ background: 'var(--accent-color)', color: 'var(--primary-color)', padding: '15px 30px', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Get in Touch</Link>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="feature-card" style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>{icon}</div>
        <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
        <p>{desc}</p>
    </div>
);

export default Training;
