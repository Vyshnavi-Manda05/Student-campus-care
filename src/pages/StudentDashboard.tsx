import React, { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import ComplaintForm, { ComplaintFormInput } from '../components/ComplaintForm';
import ComplaintList from '../components/ComplaintList';
import { Complaint } from '../types';

const StudentDashboard: React.FC = () => {
  const [lastSubmitted, setLastSubmitted] = useState<ComplaintFormInput | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const handleSubmit = (data: ComplaintFormInput) => {
    setLastSubmitted(data);
    // Push a mock complaint into local state for display
    const newComplaint: Complaint = {
      id: Math.random().toString(36).slice(2),
      studentId: 'demo-student',
      category: data.category,
      description: data.description,
      urgency: data.urgency,
      status: 'Pending',
      submittedAt: new Date(),
      imageUrl: undefined
    };
    setComplaints(prev => [newComplaint, ...prev]);
  };

  return (
    <Container fluid className="py-4 min-vh-100">
      <Row className="mb-3">
        <Col>
          <h2 className="mb-1">Student Dashboard</h2>
          <div className="text-muted">Submit a new complaint and track your requests.</div>
        </Col>
      </Row>

      {lastSubmitted && (
        <Row className="mb-3">
          <Col>
            <Alert variant="success" className="mb-0">
              Complaint submitted successfully (Category: {lastSubmitted.category}, Urgency: {lastSubmitted.urgency}).
            </Alert>
          </Col>
        </Row>
      )}

      <Row>
        <Col className="mb-3">
          <ComplaintForm onSubmit={handleSubmit} />
        </Col>
        <Col lg={12}>
          <ComplaintList complaints={complaints} title="My Recent Complaints" />
        </Col>
      </Row>
    </Container>
  );
};

export default StudentDashboard;


