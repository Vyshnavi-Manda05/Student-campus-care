import React from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import { Complaint } from '../types';

interface ComplaintListProps {
  complaints: Array<Complaint & { submittedAt: string | Date }>;
  title?: string;
}

const statusVariant = (status: Complaint['status']): string => {
  switch (status) {
    case 'Resolved':
      return 'success';
    case 'In Progress':
      return 'warning';
    default:
      return 'secondary';
  }
};

const urgencyVariant = (urgency: Complaint['urgency']): string => {
  switch (urgency) {
    case 'High':
      return 'danger';
    case 'Medium':
      return 'warning';
    default:
      return 'info';
  }
};

const formatDate = (d: string | Date): string => {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const ComplaintList: React.FC<ComplaintListProps> = ({ complaints, title = 'My Complaints' }) => {
  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-light">
        <strong>{title}</strong>
      </Card.Header>
      <Card.Body className="p-0">
        <Table responsive hover className="mb-0">
          <thead>
            <tr>
              <th>Category</th>
              <th>Description</th>
              <th>Urgency</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">No complaints yet.</td>
              </tr>
            ) : (
              complaints.map(c => (
                <tr key={c.id}>
                  <td>{c.category}</td>
                  <td style={{ maxWidth: 420 }}>
                    <span title={c.description}>{c.description}</span>
                  </td>
                  <td>
                    <Badge bg={urgencyVariant(c.urgency)}>{c.urgency}</Badge>
                  </td>
                  <td>
                    <Badge bg={statusVariant(c.status)}>{c.status}</Badge>
                  </td>
                  <td>{formatDate(c.submittedAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default ComplaintList;


