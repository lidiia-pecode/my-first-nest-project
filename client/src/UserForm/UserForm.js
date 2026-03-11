import { useState } from 'react';
import { createUser } from '../api';
import './styles.css';

export default function UserForm({ onUserCreated }) {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [age, setAge] = useState(1);
  const [error, setError] = useState('');

  const [createdUser, setCreatedUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (bio.length < 10) {
      setError('Bio must be at least 10 characters long');
      return;
    }

    try {
      const newUser = await createUser({ name, bio, age });
      if (newUser && !newUser.message) {
        setCreatedUser(newUser);
        if (onUserCreated) onUserCreated();
        setName('');
        setBio('');
        setAge(0);
      } else {
        setError(newUser.message || 'Failed to create user');
      }
    } catch (err) {
      setError('An error occurred while creating the user');
    }
  };

  return (
    <div className="form-container">
      <h2 className="title">Add New User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        {error && <p className="error-msg">{error}</p>}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Brief Bio (min 10 chars)"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          min={1}
        />
        <button type="submit" className="submit-btn">
          Create User
        </button>
      </form>

      {createdUser && !error && (
        <p className="success-msg">
          ✨ User <b>{createdUser.name}</b> successfully created!
        </p>
      )}
    </div>
  );
}
