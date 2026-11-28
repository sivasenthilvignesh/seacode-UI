import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const courses = [
    { icon: 'bi-cup-hot-fill', title: 'Java Full Stack', desc: 'Master Java with frontend, backend, and databases.', duration: '4 Months', color: '#ff6b35' },
    { icon: 'bi bi-filetype-py', title: 'Python Full Stack', desc: 'Master Python with frontend, backend, and databases.', duration: '4 Months', color: '#3776AB' },
    { icon: 'bi-graph-up-arrow', title: 'Data Analytics with AI', desc: 'Analyze data using Python, Power BI, PostgreSQL, ML and AI techniques.', duration: '3 Months', color: '#6f42c1' },
    { icon: 'bi-robot', title: 'Java Selenium', desc: 'Automation testing with Selenium WebDriver, TestNG & frameworks.', duration: '3 Months', color: '#28a745' },
    { icon: 'bi-cpu-fill', title: 'AI & ML', desc: 'Deep dive into Machine Learning, Deep Learning and Neural Networks.', duration: '2 Months', color: '#007bff' },
    { icon: 'bi-palette-fill', title: 'Web Designing', desc: 'HTML, CSS, Bootstrap, JavaScript, React responsive design.', duration: '2 Months', color: '#e83e8c' },
    { icon: 'bi-server', title: 'Backend Development', desc: 'Spring Boot, Microservices, REST APIs, PostgreSQL.', duration: '3 Months', color: '#0a4d8c' },
    { icon: 'bi-diagram-3-fill', title: 'Agentic AI', desc: 'LLM agents, LangChain, RAG pipelines, Tool calling & Multi-Agent workflows', duration: '2 Months', color: '#0a4d8c' },
    { icon: 'bi-cup-hot', title: 'Core Java/Python', desc: 'Choose your track — Master OOPs, Data Structures, Multithreading, File Handling & Real-World Projects in Java or Python.', duration: '30 hours', color: '#ff6b35' },
];

const trainers = [
    { name: 'Umesh', role: 'Senior Java Architect', exp: '12+ Years', expertise: 'Java, Spring Boot, Microservices' },
    { name: 'Shubhangi R', role: 'AI/ML Specialist', exp: '8+ Years', expertise: 'Python, TensorFlow, Deep Learning, GenAI, ML' },
    { name: 'Raja', role: 'Full Stack Expert', exp: '10+ Years', expertise: 'React, Node.js, Python, Java' },
    { name: 'Vijay', role: 'Full Stack Expert', exp: '10+ Years', expertise: 'React, Node.js,Spring Boot, Microservices, Java' },
    { name: 'S.Vignesh', role: 'Data Analytics Lead', exp: '7+ Years', expertise: 'Power BI, SQL, Data Science' },
    { name: 'Sujitha', role: 'Web Design Specialist', exp: '6+ Years', expertise: 'HTML, CSS, Bootstrap, JavaScript, React' },
    { name: 'Kabil Raj', role: 'Senior Python Architect', exp: '15+ Years', expertise: 'Python, Django, Flask, FastAPI' }
];

const Home = () => {
    return (
        <>
            {/* HERO */}
            <section className="hero-section">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={7}>
                            <Badge bg="info" className="mb-3 px-3 py-2">
                                <i className="bi bi-stars me-1"></i> Welcome to SEACODE
                            </Badge>
                            <h1 className="hero-title">
                                Dive Deep. <br />
                                <span style={{ color: '#00a8e8' }}>Build Smart.</span>
                            </h1>
                            <p className="hero-tagline mt-4">
                                Industry-focused IT Training & Career Transformation
                            </p>
                            <p className="mt-3 fs-5" style={{ opacity: 0.9 }}>
                                Transform your career with our expert-led courses in Full Stack,
                                AI/ML, Data Analytics, and Backend Development. Learn from
                                industry veterans and land your dream job.
                            </p>
                            <div className="mt-4">
                                <Button as={Link} to="/enrollment" className="btn-custom me-3">
                                    <i className="bi bi-rocket-takeoff me-2"></i>Free Demo Class
                                </Button>
                                <Button as={Link} to="/courses" variant="outline-light" className="rounded-pill px-4 py-2">
                                    Explore Courses
                                </Button>
                            </div>
                            {/* <Row className="mt-5">
                                <Col xs={4}>
                                    <h3 className="fw-bold mb-0">5000+</h3>
                                    <small>Students Trained</small>
                                </Col>
                                <Col xs={4}>
                                    <h3 className="fw-bold mb-0">98.6%</h3>
                                    <small>Placement Rate</small>
                                </Col>
                                <Col xs={4}>
                                    <h3 className="fw-bold mb-0">765+</h3>
                                    <small>Students placed</small>
                                </Col>
                            </Row> */}
                        </Col>
                        <Col lg={5} className="text-center d-none d-lg-block">
                            <i className="bi bi-laptop" style={{ fontSize: '18rem', color: '#00a8e8', opacity: 0.15 }}></i>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* ABOUT */}
            <Container className="py-5 my-4">
                <Row className="text-center mb-5">
                    <Col>
                        <p className="section-subtitle">About Us</p>
                        <h2 className="section-title">Why Choose SEACODE TECHNOLOGIES?</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
                            We combine deep technical knowledge with smart, practical training
                            methods to make you industry-ready from day one.
                        </p>
                    </Col>
                </Row>
                <Row className="g-4">
                    {[
                        { icon: 'bi-people-fill', title: 'Expert Trainers', desc: 'Learn from professionals with 10+ years of real industry experience.' },
                        { icon: 'bi-briefcase-fill', title: 'Placement Support', desc: 'Resume optimization, LinkedIn profile setup, and application support to help you land your first role.' },
                        { icon: 'bi-laptop', title: 'Hands-on Projects', desc: 'Work on real-time projects to build a strong portfolio.' },
                        { icon: 'bi-award-fill', title: 'Certification', desc: 'Industry-recognized certificates on course completion.' },
                    ].map((item, i) => (
                        <Col md={3} sm={6} key={i}>
                            <Card className="course-card text-center p-4">
                                <i className={`bi ${item.icon} course-icon`}></i>
                                <h5 className="mt-3 fw-bold">{item.title}</h5>
                                <p className="text-muted small">{item.desc}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* COURSES */}
            <div style={{ background: '#f8fafc', padding: '60px 0' }}>
                <Container>
                    <Row className="text-center mb-5">
                        <Col>
                            <p className="section-subtitle">Our Programs</p>
                            <h2 className="section-title">Courses We Offer</h2>
                        </Col>
                    </Row>
                    <Row className="g-4">
                        {courses.map((c, i) => (
                            <Col lg={4} md={6} key={i}>
                                <Card className="course-card p-4">
                                    <i className={`bi ${c.icon} course-icon`} style={{ color: c.color }}></i>
                                    <h5 className="mt-3 fw-bold">{c.title}</h5>
                                    <p className="text-muted">{c.desc}</p>
                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                        <Badge bg="light" text="dark">
                                            <i className="bi bi-clock me-1"></i>{c.duration}
                                        </Badge>
                                        <Link to="/courses" className="text-decoration-none fw-semibold">
                                            Learn More <i className="bi bi-arrow-right"></i>
                                        </Link>
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>

            {/* TRAINERS */}
            <Container className="py-5 my-4">
                <Row className="text-center mb-5">
                    <Col>
                        <p className="section-subtitle">Meet Our Team</p>
                        <h2 className="section-title">Expert Trainers</h2>
                    </Col>
                </Row>
                <Row className="g-4">
                    {trainers.map((t, i) => (
                        <Col lg={3} md={6} key={i}>
                            <div className="trainer-card">
                                <div className="trainer-avatar">
                                    {t.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <h5 className="fw-bold mb-1">{t.name}</h5>
                                <p className="text-primary mb-2">{t.role}</p>
                                <Badge bg="success" className="mb-2">{t.exp} Experience</Badge>
                                <p className="text-muted small mb-0">{t.expertise}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* CTA */}
            <Container className="my-5">
                <div className="enquire-section">
                    <h2 className="fw-bold mb-3">Ready to Start Your Journey?</h2>
                    <p className="fs-5 mb-4">
                        Get a <strong>FREE Demo Class</strong> and experience our teaching style!
                    </p>
                    <Button as={Link} to="/enrollment" className="btn-custom">
                        <i className="bi bi-mortarboard-fill me-2"></i>Enroll Now
                    </Button>
                </div>
            </Container>
        </>
    );
};

export default Home;