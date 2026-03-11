import React, { useState, useEffect, useCallback } from 'react';
import UserForm from './UserForm/UserForm';
import UserList from './UserList';
import { getUsers, deleteUser } from './api';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  const refreshUsers = useCallback(async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
  }, []);

  useEffect(() => {
    refreshUsers();
  }, [refreshUsers]);

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        setUsers((prev) => prev.filter((user) => user.id !== id));
      } catch (err) {
        console.error('Failed to delete user:', err);
        alert('Failed to delete user. Please try again.');
      }
    }
  };

  return (
    <div className="container">
      <h1 className="panel-title">Users Management</h1>
      <UserForm onUserCreated={refreshUsers} />
      <UserList users={users} onDeleteUser={handleDeleteUser} />
    </div>
  );
}

export default App;
