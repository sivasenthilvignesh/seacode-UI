import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';

const Enrollment = () => {
    const [form, setForm] = useState({
        name: '', phone: '', degree: '', yearOfPassout: '', email: '', course: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:8082/api/enrollment/register', form);
            toast.success('🎉 Enrollment successful! Check your email for demo details.');
            alert(
                `✅ Hello ${form.name}!\n\nYour enrollment is confirmed.\n\nA FREE DEMO class link will be sent to:\n📧 ${form.email}\n\nOur team will contact you at:\n📞 ${form.phone}\n\nThank you for choosing SEACODE TECHNOLOGIES!`
            );
            setForm({ name: '', phone: '', degree: '', yearOfPassout: '', email: '', course: '' });
        } catch (err) {
            toast.error('❌ Enrollment failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <p className="section-subtitle">Join Us</p>
                <h1 className="section-title display-5">Course Enrollment</h1>
                <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
                    Fill the form below to enroll and get a <strong>FREE Demo Class</strong>.
                    Our team will schedule your demo and email you the details.
                </p>
            </div>

            <Row className="justify-content-center">
                <Col lg={8}>
                    <div className="form-card">
                        <Form onSubmit={handleSubmit}>
                            <Row className="g-3">
                                <Col md={6}>
                                    <Form.Label>Full Name *</Form.Label>
                                    <Form.Control
                                        name="name" required value={form.name}
                                        onChange={handleChange} placeholder="Your full name"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Phone Number *</Form.Label>
                                    <Form.Control
                                        name="phone" required pattern="[0-9+ ]{10,15}"
                                        value={form.phone} onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Degree *</Form.Label>
                                    <Form.Control
                                        name="degree" required value={form.degree}
                                        onChange={handleChange} placeholder="B.E / B.Tech / B.Sc / MCA"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Year of Passout *</Form.Label>
                                    <Form.Control
                                        type="number" name="yearOfPassout" required
                                        min="1990" max="2030" value={form.yearOfPassout}
                                        onChange={handleChange} placeholder="2024"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Email Address *</Form.Label>
                                    <Form.Control
                                        type="email" name="email" required value={form.email}
                                        onChange={handleChange} placeholder="you@example.com"
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Select Course *</Form.Label>
                                    <Form.Select
                                        name="course" required value={form.course}
                                        onChange={handleChange}
                                    >
                                        <option value="">-- Choose a Course --</option>
                                        <option>Java Full Stack</option>
                                        <option>Python Full Stack</option>
                                        <option>Data Analytics with AI</option>
                                        <option>Java Selenium</option>
                                        <option>AI & ML</option>
                                        <option>Web Designing</option>
                                        <option>Backend Development</option>
                                        <option>Agentic AI</option>
                                        <option>Core Java/Python</option>
                                    </Form.Select>
                                </Col>
                                <Col xs={12}>
                                    <Form.Check
                                        type="checkbox" required
                                        label="I agree to be contacted by SEACODE TECHNOLOGIES for demo scheduling."
                                    />
                                </Col>
                                <Col xs={12}>
                                    <Button type="submit" className="btn-custom w-100 btn-lg" disabled={loading}>
                                        {loading ? 'Submitting...' : (
                                            <><i className="bi bi-mortarboard-fill me-2"></i>Enroll & Get Free Demo</>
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

export default Enrollment;