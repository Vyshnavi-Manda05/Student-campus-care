import React, { useMemo, useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Form, Button } from 'react-bootstrap';
import { Complaint, User } from '../types';

type Status = Complaint['status'];

const MOCK_MANAGERS: User[] = [
  { id: 'm1', name: 'Alice Kumar', email: 'alice@campus.edu', role: 'manager', department: 'Electrical' },
  { id: 'm2', name: 'Rahul Singh', email: 'rahul@campus.edu', role: 'manager', department: 'Housekeeping' }
];

const MOCK_COMPLAINTS: Complaint[] = [
  { id: 'c101', studentId: 's1', category: 'Electrical', description: 'Projector flickering in Hall A', urgency: 'Medium', status: 'Pending', submittedAt: new Date('2025-10-02'), assignedTo: 'Electrical' },
  { id: 'c102', studentId: 's2', category: 'IT', description: 'WiFi down in Library floor 2', urgency: 'High', status: 'In Progress', submittedAt: new Date('2025-10-05'), assignedTo: 'IT' },
  { id: 'c103', studentId: 's3', category: 'Housekeeping', description: 'Trash overflow near cafeteria', urgency: 'Low', status: 'Resolved', submittedAt: new Date('2025-10-03'), assignedTo: 'Housekeeping' },
  { id: 'c104', studentId: 's4', category: 'Electrical', description: 'Light not working Lab 5', urgency: 'High', status: 'Pending', submittedAt: new Date('2025-10-08'), assignedTo: 'Electrical' }
];

const statusVariant = (status: Status): string => {
  switch (status) {
    case 'Resolved': return 'success';
    case 'In Progress': return 'warning';
    default: return 'secondary';
  }
};

const AdminDashboard: React.FC = () => {
  const [managers, setManagers] = useState<User[]>(MOCK_MANAGERS);
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);

  // Simple analytics: count by category this month
  const mostCommonIssues = useMemo(() => {
    const map = new Map<string, number>();
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    complaints.forEach(c => {
      const d = new Date(c.submittedAt);
      if (d.getMonth() === month && d.getFullYear() === year) {
        map.set(c.category, (map.get(c.category) || 0) + 1);
      }
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [complaints]);

  // Add manager (demo only)
  const [newMgr, setNewMgr] = useState({ name: '', email: '', department: '' });
  const addManager = () => {
    if (!newMgr.name || !newMgr.email || !newMgr.department) return;
    setManagers(prev => [
      { id: Math.random().toString(36).slice(2), name: newMgr.name, email: newMgr.email, role: 'manager', department: newMgr.department },
      ...prev
    ]);
    setNewMgr({ name: '', email: '', department: '' });
  };

  const updateComplaintStatus = (id: string, status: Status) => {
    setComplaints(prev => prev.map(c => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <Container fluid className="py-4 min-vh-100">
      <Row className="mb-3">
        <Col>
          <h2 className="mb-1">Admin Dashboard</h2>
          <div className="text-muted">Manage managers, departments, and view campus-wide complaints</div>
        </Col>
      </Row>

      <Row className="g-3">
        <Col lg={4}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-light"><strong>Analytics: Most Common Issues This Month</strong></Card.Header>
            <Card.Body>
              {mostCommonIssues.length === 0 ? (
                <div className="text-muted">No data for this month.</div>
              ) : (
                <Table size="sm" responsive className="mb-0">
                  <thead>
                    <tr>
                      <th>Category</th><th>Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mostCommonIssues.map(([cat, count]) => (
                      <tr key={cat}><td>{cat}</td><td>{count}</td></tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-light d-flex justify-content-between align-items-center">
              <strong>Managers</strong>
              <div className="d-flex gap-2">
                <Form.Control size="sm" placeholder="Name" value={newMgr.name} onChange={e => setNewMgr(m => ({ ...m, name: e.target.value }))} style={{ maxWidth: 160 }} />
                <Form.Control size="sm" type="email" placeholder="Email" value={newMgr.email} onChange={e => setNewMgr(m => ({ ...m, email: e.target.value }))} style={{ maxWidth: 220 }} />
                <Form.Control size="sm" placeholder="Department" value={newMgr.department} onChange={e => setNewMgr(m => ({ ...m, department: e.target.value }))} style={{ maxWidth: 160 }} />
                <Button size="sm" variant="primary" onClick={addManager}>Add</Button>
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
                <tbody>
                  {managers.map(m => (
                    <tr key={m.id}><td>{m.name}</td><td>{m.email}</td><td>{m.department}</td></tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-3 mt-1">
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-light"><strong>All Complaints</strong></Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Assigned Dept.</th>
                    <th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map(c => (
                    <tr key={c.id}>
                      <td>{c.category}</td>
                      <td style={{ maxWidth: 420 }}><span title={c.description}>{c.description}</span></td>
                      <td><Badge bg={c.urgency === 'High' ? 'danger' : c.urgency === 'Medium' ? 'warning' : 'info'}>{c.urgency}</Badge></td>
                      <td><Badge bg={statusVariant(c.status)}>{c.status}</Badge></td>
                      <td>{c.assignedTo || '-'}</td>
                      <td>
                        <Form.Select size="sm" value={c.status} onChange={e => updateComplaintStatus(c.id, e.target.value as Status)} style={{ width: 160 }}>
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </Form.Select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default AdminDashboard;


