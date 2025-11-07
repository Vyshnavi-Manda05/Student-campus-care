import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

interface HeaderProps {
  onNavigate?: (view: 'login' | 'register' | 'dashboard' | 'manager' | 'admin') => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm" sticky="top">
      <Container fluid>
        <Navbar.Brand style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('login')}>
          Campus Care
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="cc-navbar" />
        <Navbar.Collapse id="cc-navbar">
          <Nav className="me-auto">
            <Nav.Link onClick={() => onNavigate?.('login')}>Login</Nav.Link>
            <Nav.Link onClick={() => onNavigate?.('register')}>Student Register</Nav.Link>
            <Nav.Link onClick={() => onNavigate?.('dashboard')}>Student Dashboard</Nav.Link>
            <Nav.Link onClick={() => onNavigate?.('manager')}>Manager Dashboard</Nav.Link>
            <Nav.Link onClick={() => onNavigate?.('admin')}>Admin Dashboard</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;


