import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import MainLayout from '../layouts/MainLayout';

const Login = () => {
  const { state } = useLocation();
  const redirectUrl = state?.redirectUrl || null;

  useEffect(() => {
    document.title = 'Login';
  }, []);

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-4">Welcome back, please login</h1>
          <p className="text-gray-600 mb-6">Access your tasks and stay organized!</p>
          <LoginForm redirectUrl={redirectUrl} />
        </div>
      </div>
    </MainLayout>
  );
};

export default Login;
