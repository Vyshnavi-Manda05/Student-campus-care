import React, { useState } from 'react';
import { Card, Form, Row, Col, Button } from 'react-bootstrap';

type Urgency = 'Low' | 'Medium' | 'High';

export interface ComplaintFormInput {
  category: string;
  description: string;
  urgency: Urgency;
  file?: File | null;
}

interface ComplaintFormProps {
  onSubmit: (data: ComplaintFormInput) => void;
  isSubmitting?: boolean;
  categories?: string[];
}

const DEFAULT_CATEGORIES = ['Electrical', 'Housekeeping', 'IT', 'Plumbing', 'Security', 'Other'];

const ComplaintForm: React.FC<ComplaintFormProps> = ({ onSubmit, isSubmitting = false, categories = DEFAULT_CATEGORIES }) => {
  const [formData, setFormData] = useState<ComplaintFormInput>({
    category: '',
    description: '',
    urgency: 'Low',
    file: null
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ComplaintFormInput, string>>>({});

  const validate = (): boolean => {
    const next: Partial<Record<keyof ComplaintFormInput, string>> = {};

    if (!formData.category) next.category = 'Please select a category';
    if (!formData.description.trim()) next.description = 'Description is required';
    else if (formData.description.trim().length < 10) next.description = 'Please provide at least 10 characters';

    if (formData.file) {
      const maxSizeBytes = 5 * 1024 * 1024; // 5 MB
      if (formData.file.size > maxSizeBytes) next.file = 'File must be under 5MB';
      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowed.includes(formData.file.type)) next.file = 'Only JPEG, PNG, or WEBP images are allowed';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value } as ComplaintFormInput));
    if (errors[name as keyof ComplaintFormInput]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files.length > 0 ? e.target.files[0] : null;
    setFormData(prev => ({ ...prev, file }));
    setErrors(prev => ({ ...prev, file: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-light">
        <strong>Submit a Complaint</strong>
      </Card.Header>
      <Card.Body>
        <Form noValidate onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="complaintCategory">
                <Form.Label>Category</Form.Label>
                <Form.Select name="category" value={formData.category} onChange={handleChange} isInvalid={!!errors.category}>
                  <option value="">Select a category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="complaintUrgency">
                <Form.Label>Urgency</Form.Label>
                <Form.Select name="urgency" value={formData.urgency} onChange={handleChange}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="complaintDescription">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="description"
                  placeholder="Describe the issue with location, room number, etc."
                  value={formData.description}
                  onChange={handleChange}
                  isInvalid={!!errors.description}
                />
                <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="complaintFile">
                <Form.Label>Upload Photo (optional)</Form.Label>
                <Form.Control type="file" accept="image/*" onChange={handleFileChange} isInvalid={!!errors.file} />
                <Form.Control.Feedback type="invalid">{errors.file}</Form.Control.Feedback>
                <Form.Text muted>Accepted: JPEG, PNG, WEBP. Max 5MB.</Form.Text>
              </Form.Group>
            </Col>

            <Col xs={12} className="d-grid">
              <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ComplaintForm;


