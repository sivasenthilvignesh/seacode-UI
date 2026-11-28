import React from 'react';
import { Container, Row, Col, Card, Badge, Button, Accordion } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const courseDetails = [
    {
        title: 'Java Full Stack',
        icon: 'bi-cup-hot-fill',
        color: '#ff6b35',
        duration: '4 Months',
        level: 'Beginner to Advanced',
        desc: 'Become a complete full-stack developer mastering both Java and Python ecosystems along with modern frontend frameworks.',
        topics: ['Core Java & OOPs', 'Advanced Java (Servlets, JSP)', 'Spring Boot & REST APIs', 'Python Programming', 'React JS + Bootstrap', 'PostgreSQL & MongoDB', 'Git, Docker, CI/CD', '3 Real-time Projects'],
        careers: ['Full Stack Developer', 'Backend Developer', 'Software Engineer'],
    },
    {
        title: 'Python Full Stack',
        icon: 'bi bi-filetype-py',
        color: '#3776AB',
        duration: '4 Months',
        level: 'Beginner to Advanced',
        desc: 'Master Python with frontend, backend, and databases. Build real-world applications and deploy them.',
        topics: ['Core Python & OOPs', 'Advanced Python (NumPy, Pandas)', 'Django / Flask', 'Python Programming', 'React JS + Bootstrap', 'MySQL & MongoDB', 'Git, Docker, CI/CD', '3 Real-time Projects'],
        careers: ['Full Stack Developer', 'Backend Developer', 'Software Engineer'],
    },
    {
        title: 'Java Selenium',
        icon: 'bi-robot',
        color: '#28a745',
        duration: '3 Months',
        level: 'Intermediate',
        desc: 'Master automation testing using Selenium WebDriver with Java, TestNG, Maven and modern frameworks.',
        topics: ['Core Java for Testers', 'Selenium WebDriver', 'Locators & XPath', '(TDD) JUnit,TestNG Framework', 'Maven & Jenkins', 'Page Object Model', 'Cucumber (BDD)', 'Framework Design', 'Live Project Testing'],
        careers: ['Automation Test Engineer', 'QA Engineer', 'SDET'],
    },
    {
        title: 'Data Analytics with AI',
        icon: 'bi-graph-up-arrow',
        color: '#6f42c1',
        duration: '3 Months',
        level: 'Beginner to Advanced',
        desc: 'Analyze, visualize and predict data using Python, Power BI, SQL and AI-driven techniques.',
        topics: ['Python for Data Science', 'Pandas & NumPy', 'SQL & PostgreSQL', 'Power BI / Tableau', 'Statistics & Probability', 'Machine Learning Basics', 'AI-powered Dashboards', 'Real-world Datasets'],
        careers: ['Data Analyst', 'BI Developer', 'Data Scientist (Junior)'],
    },
    {
        title: 'AI & ML',
        icon: 'bi-cpu-fill',
        color: '#007bff',
        duration: '2 Months',
        level: 'Intermediate to Advanced',
        desc: 'Deep dive into artificial intelligence, machine learning, deep learning and neural networks with hands-on projects.',
        topics: ['Python & Math for ML', 'Supervised Learning', 'Unsupervised Learning', 'Deep Learning (TensorFlow)', 'NLP & Computer Vision', 'Model Deployment', 'MLOps Basics', 'Capstone Project'],
        careers: ['ML Engineer', 'AI Engineer'],
    },
    {
        title: 'Web Designing',
        icon: 'bi-palette-fill',
        color: '#e83e8c',
        duration: '2 Months',
        level: 'Beginner',
        desc: 'Create stunning, responsive websites using HTML, CSS, Bootstrap, JavaScript and React.',
        topics: ['HTML5 & CSS3', 'Bootstrap 5', 'JavaScript (ES6+)', 'Responsive Design', 'React JS Fundamentals', 'UI/UX Principles', 'Portfolio Website Project'],
        careers: ['Frontend Developer', 'UI Developer', 'Web Designer'],
    },
    {
        title: 'Backend Development',
        icon: 'bi-server',
        color: '#0a4d8c',
        duration: '3 Months',
        level: 'Intermediate to Advanced',
        desc: 'Build enterprise-grade backends with Spring Boot, Microservices, Spring Security and PostgreSQL.',
        topics: ['Core Java', 'Spring Framework', 'Spring Boot', 'Spring Security & JWT', 'Microservices Architecture', 'REST APIs', 'SQL & JPA', 'Docker & Kubernetes', 'Kafka Basics'],
        careers: ['Backend Developer', 'Java Developer', 'Microservices Engineer'],
    },
    {
        title: 'Agentic AI',
        icon: 'bi-diagram-3-fill',
        color: '#0a4d8c',
        duration: '2 Months',
        level: 'Intermediate to Advanced',
        desc: 'LLM agents, LangChain, RAG pipelines, Tool calling & Multi-Agent workflows for building autonomous AI systems.',
        topics: [
        'Python for AI',
        'LLM Fundamentals',
        'Prompt Engineering',
        'LangChain & LangGraph',
        'RAG & Vector Databases',
        'Function Calling & Tools',
        'Memory & Planning Agents',
        'Multi-Agent Systems (CrewAI / AutoGen)',
        'Agent Deployment & Monitoring'
    ],
        careers: ['ML Engineer', 'AI Engineer'],
    },
    {
        title: 'Core Java/Python',
        icon: 'bi-cup-hot',
        color: '#ff6b35',
        duration: '30 hours',
        level: 'Intermediate to Advanced',
        desc: 'Choose your track — Master OOPs, Data Structures, Multithreading, File Handling & Real-World Projects in Java or Python.',
        topics:  [
        'Programming Fundamentals',
        'Java 8,17',
        'OOP Concepts',
        'Data Structures',
        'Collections / Lists & Dicts',
        'Exception Handling',
        'File Handling & I/O',
        'Multithreading / Async Basics',
        'Modules & Packages',
        'Mini Project'
    ],
        careers: ['Software Developer', 'Junior Programmer', 'Backend Trainee'],
    },
];

const Courses = () => {
    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <p className="section-subtitle">Our Programs</p>
                <h1 className="section-title display-5">Explore Our Courses</h1>
                <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
                    Industry-designed curriculum with hands-on projects, expert mentorship
                    and placement assistance.
                </p>
            </div>

            <Row className="g-4">
                {courseDetails.map((c, i) => (
                    <Col lg={6} key={i}>
                        <Card className="course-card p-4 h-100">
                            <div className="d-flex align-items-center mb-3">
                                <i className={`bi ${c.icon} me-3`} style={{ fontSize: '2.5rem', color: c.color }}></i>
                                <div>
                                    <h4 className="fw-bold mb-0">{c.title}</h4>
                                    <small className="text-muted">{c.level}</small>
                                </div>
                            </div>
                            <p className="text-muted">{c.desc}</p>

                            <div className="mb-3">
                                <Badge bg="primary" className="me-2">
                                    <i className="bi bi-clock me-1"></i>{c.duration}
                                </Badge>
                                <Badge bg="success">
                                    <i className="bi bi-award me-1"></i>Certification
                                </Badge>
                            </div>

                            <Accordion flush>
                                <Accordion.Item eventKey="0">
                                    <Accordion.Header>📚 Syllabus Covered</Accordion.Header>
                                    <Accordion.Body>
                                        <ul className="mb-0 ps-3">
                                            {c.topics.map((t, j) => (
                                                <li key={j} className="mb-1">{t}</li>
                                            ))}
                                        </ul>
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="1">
                                    <Accordion.Header>💼 Career Opportunities</Accordion.Header>
                                    <Accordion.Body>
                                        <ul className="mb-0 ps-3">
                                            {c.careers.map((t, j) => (
                                                <li key={j} className="mb-1">{t}</li>
                                            ))}
                                        </ul>
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>

                            <Button as={Link} to="/enrollment" className="btn-custom mt-3">
                                Enroll Now <i className="bi bi-arrow-right ms-1"></i>
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Courses;