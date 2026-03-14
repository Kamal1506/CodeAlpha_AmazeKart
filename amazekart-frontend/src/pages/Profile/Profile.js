import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return (
      <div className="container-custom py-10">
        <h1 className="section-title">Profile</h1>
        <p className="text-gray-700 dark:text-gray-300">
          Please <Link to="/login" className="text-primary font-medium">login</Link> to view your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">Profile</h1>
        <Link to="/orders" className="btn-outline text-sm">View Orders</Link>
      </div>

      <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Name</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{user.name}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Email</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{user.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Role</p>
            <p className="text-gray-800 dark:text-gray-200">{user.role || 'USER'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">User Id</p>
            <p className="text-gray-800 dark:text-gray-200 break-all">{user.userId || user.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
