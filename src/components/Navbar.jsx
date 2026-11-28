import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import logo from "../assets/SeaCode_Technologies.png";

const NavigationBar = () => {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home' },
    { path: '/courses', label: 'Courses' },
    { path: '/enrollment', label: 'Enrollment' },
    { path: '/enquire', label: 'Enquire' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <Navbar expand="lg" className="navbar-custom" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
          <img src={logo} alt="SeaCodeTech" height="40" style={{ marginRight: '10px' }} />
          SEACODE <span style={{ color: '#00a8e8' }}>TECHNOLOGIES</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {links.map((l) => (
              <Nav.Link
                key={l.path}
                as={Link}
                to={l.path}
                className={`nav-link-custom ${location.pathname === l.path ? 'active' : ''}`}
              >
                {l.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;