import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

const Home: React.FC = () => {
  return (
    <Container fluid className="py-5">
      {/* Hero Section */}
      <Row className="align-items-center gy-4 mb-5">
        <Col lg={6}>
          <h1 className="display-5 fw-bold mb-3">Campus Care</h1>
          <p className="lead text-muted mb-4">
            Report campus facility issues quickly and get them resolved fast. Keep your campus
            clean, safe, and running smoothly.
          </p>
          <div className="d-flex gap-2">
            <Button size="lg" variant="primary">Report an Issue</Button>
            <Button size="lg" variant="outline-secondary">Go to Dashboard</Button>
          </div>
        </Col>
        <Col lg={6}>
          <div className="p-4 bg-light rounded-3 border">
            <h5 className="mb-2">How it works</h5>
            <ol className="mb-0">
              <li>Submit your issue with details and an optional photo</li>
              <li>We route it to the right department automatically</li>
              <li>Track status: Pending → In Progress → Resolved</li>
            </ol>
          </div>
        </Col>
      </Row>

      {/* Quick Stats */}
      <Row className="gy-3">
        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <div className="text-muted">Total Issues Reported</div>
              <div className="display-6 fw-semibold">1,248</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <div className="text-muted">Resolved</div>
              <div className="display-6 fw-semibold text-success">1,052</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <div className="text-muted">Pending</div>
              <div className="display-6 fw-semibold text-warning">196</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;


