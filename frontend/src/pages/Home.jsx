import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Tasks from '../components/Tasks';
import MainLayout from '../layouts/MainLayout';

const Home = () => {
  const authState = useSelector((state) => state.authReducer);
  const { isLoggedIn, user } = authState;

  useEffect(() => {
    document.title = isLoggedIn ? `${user.name}'s Dashboard` : 'Task Manager';
  }, [isLoggedIn, user]);

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        {!isLoggedIn ? (
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-10 rounded-lg shadow-lg max-w-lg">
            <h1 className="text-3xl font-bold">Welcome to Task Manager</h1>
            <p className="mt-4 text-lg">Organize your work efficiently and never miss a task!</p>
            <Link
              to="/signup"
              className="mt-6 inline-block bg-white text-blue-600 px-6 py-2 rounded-lg text-lg font-semibold hover:bg-gray-200 transition"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="w-full max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">Welcome, {user.name} 👋</h1>
            <div className="bg-white p-6 shadow-md rounded-lg">
              <Tasks />
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Home;
