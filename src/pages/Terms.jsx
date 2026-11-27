import React from 'react';

const Terms = () => {
    return (
        <div className="page-content" style={{ padding: '8rem 5% 5rem', maxWidth: '1000px', margin: '0 auto', color: 'var(--primary-color)' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--accent-color)' }}>Terms & Conditions</h1>
            <p style={{ marginBottom: '1rem' }}>Last Updated: December 2025</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>1. Agreement to Terms</h2>
                <p>These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and 4CE Praetorian Security & Facility Service Private Limited ("Company", “we”, “us”, or “our”), concerning your access to and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the “Site”).</p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>2. Intellectual Property Rights</h2>
                <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.</p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>3. User Representations</h2>
                <p>By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary.</p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>4. Contact Us</h2>
                <p>In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:</p>
                <p style={{ fontWeight: 'bold', marginTop: '1rem' }}>4CE PRAETORIAN SECURITY & FACILITY SERVICE PRIVATE LIMITED</p>
                <p>New Delhi, India</p>
                <p>Phone: +91 98765 43210</p>
                <p>Email: info@4cepraetorian.com</p>
            </section>
        </div>
    );
};

export default Terms;
