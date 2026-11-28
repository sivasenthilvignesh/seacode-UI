import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <h5>
              <i className="bi bi-code-slash me-2"></i>SEACODE TECHNOLOGIES
            </h5>
            <p className="mt-3">Dive Deep. Build Smart.</p>
            <p>
              Empowering the next generation of developers with industry-ready
              skills and hands-on training.
            </p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled mt-3">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/enrollment">Enrollment</Link></li>
              <li><Link to="/enquire">Enquire</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Get in Touch</h5>
            <p className="mt-3">
              <i className="bi bi-telephone-fill me-2"></i> 9047119991
            </p>
            <p>
              <i className="bi bi-envelope-fill me-2"></i> seacodetechnology@gmail.com
            </p>
            <p>
              <i className="bi bi-geo-alt-fill me-2"></i> Chennai, Tamil Nadu, India
            </p>
            <div className="mt-3">
              {/* <a href="#" className="me-3"><i className="bi bi-linkedin fs-4"></i></a>
              <a href="#" className="me-3"><i className="bi bi-instagram fs-4"></i></a>
              <a href="#" className="me-3"><i className="bi bi-youtube fs-4"></i></a>
              <a href="#"><i className="bi bi-facebook fs-4"></i></a> */}
            </div>
          </Col>
        </Row>
        <hr className="mt-4" style={{ borderColor: '#1e3a5f' }} />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} SEACODE TECHNOLOGIES. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;