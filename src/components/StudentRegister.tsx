import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { RegisterFormData } from '../types';

interface StudentRegisterProps {
  onRegister: (formData: RegisterFormData) => void;
  onBackToLogin: () => void;
}

const StudentRegister: React.FC<StudentRegisterProps> = ({ onRegister, onBackToLogin }) => {
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentId: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormData, string>>>({});

  const validate = (): boolean => {
    const next: Partial<Record<keyof RegisterFormData, string>> = {};
    if (!formData.name.trim()) next.name = 'Name is required';
    if (!formData.email) next.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) next.email = 'Enter a valid email';
    if (!formData.studentId.trim()) next.studentId = 'Student ID is required';
    if (!formData.password) next.password = 'Password is required';
    else if (formData.password.length < 6) next.password = 'Min 6 characters';
    if (!formData.confirmPassword) next.confirmPassword = 'Confirm your password';
    else if (formData.confirmPassword !== formData.password) next.confirmPassword = 'Passwords do not match';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onRegister(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof RegisterFormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={7} lg={5}>
          <Card className="shadow">
            <Card.Header className="bg-success text-white text-center">
              <h3 className="mb-0">Campus Care</h3>
              <small>Student Registration</small>
            </Card.Header>
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} placeholder="Enter your full name" />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} placeholder="Enter your college email" />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Student ID</Form.Label>
                  <Form.Control name="studentId" value={formData.studentId} onChange={handleChange} isInvalid={!!errors.studentId} placeholder="e.g., CC2025-001" />
                  <Form.Control.Feedback type="invalid">{errors.studentId}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} isInvalid={!!errors.password} placeholder="Create a password" />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} isInvalid={!!errors.confirmPassword} placeholder="Re-enter your password" />
                  <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="success" type="submit" size="lg">Create Account</Button>
                  <Button variant="link" onClick={onBackToLogin} className="text-decoration-none">Back to login</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentRegister;


