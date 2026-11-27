import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="page-content" style={{ padding: '8rem 5% 5rem', maxWidth: '1000px', margin: '0 auto', color: 'var(--primary-color)' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--accent-color)' }}>Privacy Policy</h1>
            <p style={{ marginBottom: '1rem' }}>Last Updated: December 2025</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>1. Introduction</h2>
                <p>Welcome to 4CE Praetorian Security & Facility Service Private Limited. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.</p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>2. Information We Collect</h2>
                <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Website or otherwise contacting us.</p>
                <ul style={{ listStyleType: 'disc', marginLeft: '2rem', marginTop: '1rem' }}>
                    <li>Name and Contact Data (Phone, Email, Address)</li>
                    <li>Credentials (for employee logins)</li>
                    <li>Payment Data (if applicable)</li>
                </ul>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>3. How We Use Your Information</h2>
                <p>We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent and/or for compliance with our legal obligations.</p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>4. Sharing Information</h2>
                <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.</p>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
