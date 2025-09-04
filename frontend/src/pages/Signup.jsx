import React, { useEffect } from 'react';
import SignupForm from '../components/SignupForm';
import MainLayout from '../layouts/MainLayout';

const Signup = () => {
  useEffect(() => {
    document.title = 'Sign Up';
  }, []);

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Create Your Account</h1>
          <p className="text-gray-600 mb-6">Join us and start managing your tasks efficiently!</p>
          <SignupForm />
        </div>
      </div>
    </MainLayout>
  );
};

export default Signup;
