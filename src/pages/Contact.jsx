import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', subject: '', message: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:8081/api/contact/submit', formData);
            toast.success('✅ Thank you! Your message has been saved. We will call you soon!');
            // Alert with company number
            alert('📞 Thank you for contacting SEACODE TECHNOLOGIES!\n\nYour details have been saved.\nOur team will reach out to you shortly.\n\nFor immediate assistance, call us at: +91 8148276474');
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (err) {
            toast.error('❌ Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <p className="section-subtitle">Get In Touch</p>
                <h1 className="section-title display-5">Contact Us</h1>
                <p className="text-muted">We'd love to hear from you. Reach out anytime!</p>
            </div>

            <Row className="g-4">
                <Col lg={4}>
                    <Card className="course-card p-4 mb-3">
                        <i className="bi bi-telephone-fill course-icon"></i>
                        <h5 className="fw-bold mt-3">Call Us</h5>
                        <p className="text-muted mb-0">+91 8148276474</p>
                        <p className="text-muted">+91 9047119991</p>
                    </Card>
                    <Card className="course-card p-4 mb-3">
                        <i className="bi bi-envelope-fill course-icon"></i>
                        <h5 className="fw-bold mt-3">Email Us</h5>
                        <p className="text-muted mb-0">seacodetechnology@gmail.com</p>
                        {/* <p className="text-muted">support@seacodetech.com</p> */}
                    </Card>
                    {/* <Card className="course-card p-4">
                        <i className="bi bi-geo-alt-fill course-icon"></i>
                        <h5 className="fw-bold mt-3">Visit Us</h5>
                        <p className="text-muted mb-0">
                            SEACODE TECHNOLOGIES,<br />
                            2nd Floor, Tech Park,<br />
                            OMR Road, Chennai - 600096
                        </p>
                    </Card> */}
                </Col>

                <Col lg={8}>
                    <div className="form-card">
                        <h4 className="fw-bold mb-4">Send us a Message</h4>
                        <Form onSubmit={handleSubmit}>
                            <Row className="g-3">
                                <Col md={6}>
                                    <Form.Label>Full Name *</Form.Label>
                                    <Form.Control
                                        name="name" required value={formData.name}
                                        onChange={handleChange} placeholder="Enter your name"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Email *</Form.Label>
                                    <Form.Control
                                        type="email" name="email" required value={formData.email}
                                        onChange={handleChange} placeholder="you@example.com"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Phone *</Form.Label>
                                    <Form.Control
                                        name="phone" required value={formData.phone}
                                        onChange={handleChange} placeholder="+91 XXXXX XXXXX"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Subject</Form.Label>
                                    <Form.Control
                                        name="subject" value={formData.subject}
                                        onChange={handleChange} placeholder="Course Enquiry"
                                    />
                                </Col>
                                <Col xs={12}>
                                    <Form.Label>Message *</Form.Label>
                                    <Form.Control
                                        as="textarea" rows={4} name="message" required
                                        value={formData.message} onChange={handleChange}
                                        placeholder="Tell us what you're looking for..."
                                    />
                                </Col>
                                <Col xs={12}>
                                    <Button type="submit" className="btn-custom w-100" disabled={loading}>
                                        {loading ? 'Sending...' : (
                                            <><i className="bi bi-send-fill me-2"></i>Send Message</>
                                        )}
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default Contact;