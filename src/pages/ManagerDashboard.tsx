import React, { useMemo, useState } from 'react';
import { Container, Row, Col, Card, Form, Table, Badge, Button } from 'react-bootstrap';
import { Complaint } from '../types';

type Status = Complaint['status'];
type Urgency = Complaint['urgency'];

const CATEGORIES = ['Electrical', 'Housekeeping', 'IT', 'Plumbing', 'Security', 'Other'];
const URGENCY: Urgency[] = ['Low', 'Medium', 'High'];
const STATUS: Status[] = ['Pending', 'In Progress', 'Resolved'];

const mockComplaints: Complaint[] = [
  {
    id: 'c1',
    studentId: 's1',
    category: 'Electrical',
    description: 'Light not working in Room 201',
    urgency: 'High',
    status: 'Pending',
    submittedAt: new Date(),
    assignedTo: 'Electrical'
  },
  {
    id: 'c2',
    studentId: 's2',
    category: 'Housekeeping',
    description: 'Spill in corridor near Lab 3',
    urgency: 'Medium',
    status: 'In Progress',
    submittedAt: new Date(),
    assignedTo: 'Housekeeping'
  }
];

const badgeForStatus = (status: Status): string => {
  switch (status) {
    case 'Resolved':
      return 'success';
    case 'In Progress':
      return 'warning';
    default:
      return 'secondary';
  }
};

const badgeForUrgency = (urgency: Urgency): string => {
  switch (urgency) {
    case 'High':
      return 'danger';
    case 'Medium':
      return 'warning';
    default:
      return 'info';
  }
};

const ManagerDashboard: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('');
  const [urgency, setUrgency] = useState<string>('');

  const filtered = useMemo(() => {
    return complaints.filter(c => {
      const matchesText = [c.category, c.description, c.status].some(v =>
        v.toLowerCase().includes(search.toLowerCase())
      );
      const matchesCategory = !category || c.category === category;
      const matchesUrgency = !urgency || c.urgency === urgency;
      return matchesText && matchesCategory && matchesUrgency;
    });
  }, [complaints, search, category, urgency]);

  const updateStatus = (id: string, status: Status) => {
    setComplaints(prev => prev.map(c => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <Container fluid className="py-4 min-vh-100">
      <Row className="mb-3">
        <Col>
          <h2 className="mb-1">Manager Dashboard</h2>
          <div className="text-muted">Review and update complaints in your department</div>
        </Col>
      </Row>

      <Row className="mb-3 g-3">
        <Col md={4}>
          <Form.Control
            placeholder="Search by text..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Select value={urgency} onChange={e => setUrgency(e.target.value)}>
            <option value="">All urgency</option>
            {URGENCY.map(u => (
              <option key={u} value={u}>{u}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-light"><strong>Assigned Complaints</strong></Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-muted py-4">No complaints match the filters.</td>
                    </tr>
                  ) : (
                    filtered.map(c => (
                      <tr key={c.id}>
                        <td>{c.category}</td>
                        <td style={{ maxWidth: 420 }}><span title={c.description}>{c.description}</span></td>
                        <td><Badge bg={badgeForUrgency(c.urgency)}>{c.urgency}</Badge></td>
                        <td><Badge bg={badgeForStatus(c.status)}>{c.status}</Badge></td>
                        <td>
                          <div className="d-flex gap-2">
                            <Form.Select
                              size="sm"
                              value={c.status}
                              onChange={e => updateStatus(c.id, e.target.value as Status)}
                              style={{ width: 160 }}
                            >
                              {STATUS.map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </Form.Select>
                            <Button size="sm" variant="outline-primary" onClick={() => updateStatus(c.id, c.status)}>
                              Save
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ManagerDashboard;


