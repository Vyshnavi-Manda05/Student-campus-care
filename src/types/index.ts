export interface User {
  id: string;
  email: string;
  role: 'student' | 'manager' | 'admin';
  name: string;
  department?: string;
}

export interface Complaint {
  id: string;
  studentId: string;
  category: string;
  description: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Pending' | 'In Progress' | 'Resolved';
  submittedAt: Date;
  assignedTo?: string;
  imageUrl?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
  role?: 'student' | 'manager' | 'admin';
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  studentId: string;
}
