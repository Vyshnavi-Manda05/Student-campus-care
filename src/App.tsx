import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import StudentLogin from './components/StudentLogin';
import StudentRegister from './components/StudentRegister';
import { LoginFormData, RegisterFormData } from './types';
import StudentDashboard from './pages/StudentDashboard';
import Header from './components/Header';
import ManagerDashboard from './pages/ManagerDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const allowedViews = ['login', 'register', 'dashboard', 'manager', 'admin'] as const;
  const envDefault = (process.env.REACT_APP_DEFAULT_VIEW || 'login') as typeof allowedViews[number];
  const initialView = (allowedViews as readonly string[]).includes(envDefault) ? envDefault : 'login';
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'dashboard' | 'manager' | 'admin'>(initialView);
  const [error, setError] = useState<string>('');

  const handleLogin = (formData: LoginFormData) => {
    console.log('Login attempt:', formData);
    setError('');
    if (formData.role === 'manager') {
      setCurrentView('manager');
    } else if (formData.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleSwitchToRegister = () => {
    setCurrentView('register');
    setError('');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
    setError('');
  };

  const handleRegister = (formData: RegisterFormData) => {
    console.log('Register attempt:', formData);
    // Simulate success -> go to login
    setCurrentView('login');
  };

  return (
    <div className="App">
      <Header onNavigate={(view) => setCurrentView(view)} />
      {currentView === 'login' && (
        <StudentLogin 
          onLogin={handleLogin}
          onSwitchToRegister={handleSwitchToRegister}
          error={error}
        />
      )}
      {currentView === 'dashboard' && <StudentDashboard />}
      {currentView === 'manager' && <ManagerDashboard />}
      {currentView === 'admin' && <AdminDashboard />}

      {currentView === 'register' && (
        <StudentRegister
          onRegister={handleRegister}
          onBackToLogin={handleBackToLogin}
        />
      )}
    </div>
  );
}

export default App;
