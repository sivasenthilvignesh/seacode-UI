import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const PHONE = '+919876543210'; // ← Change this to YOUR number (with country code, no spaces)

const Enquire = () => {
    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <p className="section-subtitle">Quick Enquiry</p>
                <h1 className="section-title display-5">Talk to Our Counsellor</h1>
                <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
                    Have questions about courses, fees, or batch timings?
                    Call us directly — our counsellors are available Mon–Sun, 9 AM to 9 PM.
                </p>
            </div>

            <Row className="justify-content-center">
                <Col lg={8}>
                    <div className="enquire-section">
                        <i className="bi bi-telephone-outbound-fill" style={{ fontSize: '5rem', color: '#00a8e8' }}></i>
                        <h2 className="fw-bold mt-3 mb-4">Call Us Now — It's Free!</h2>
                        <a href={`tel:${PHONE}`} className="phone-big">
                            <i className="bi bi-telephone-fill me-2"></i>+91 9047119991
                        </a>
                        <p className="mt-4 mb-4 fs-5">
                            Tap the number above to call us instantly from your mobile.
                        </p>
                        <a href={`tel:${PHONE}`} className="btn btn-custom btn-lg">
                            <i className="bi bi-telephone-fill me-2"></i>Call Now
                        </a>
                    </div>

                    <Row className="g-4 mt-4">
                        {[
                            { icon: 'bi-clock-history', title: 'Working Hours', desc: 'Mon – Sun: 9:00 AM – 9:00 PM' },
                            { icon: 'bi-chat-dots-fill', title: 'Free Counselling', desc: 'Get free career guidance from our experts' },
                            { icon: 'bi-whatsapp', title: 'WhatsApp', desc: '+91 9047119991' },
                        ].map((item, i) => (
                            <Col md={4} key={i}>
                                <div className="trainer-card">
                                    <i className={`bi ${item.icon} course-icon`}></i>
                                    <h5 className="fw-bold mt-3">{item.title}</h5>
                                    <p className="text-muted small mb-0">{item.desc}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>
        </Container>
    );
};

export default Enquire;