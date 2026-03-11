import React from 'react';
import './styles.css';

export default function UserList({ users, onDeleteUser }) {
  return (
    <div className="user-list-container">
      <h2 className="list-title">
        Community Members <span className="count">{users?.length || 0}</span>
      </h2>
      <ul className="user-list">
        {users &&
          users.map((user) => (
            <li key={user.id} className="user-card">
              <div className="card-header">
                <div className="user-info">
                  <h1 className="user-name">{user.name}</h1>
                  <span className="user-age">{user.age} years old</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => onDeleteUser(user.id)}
                  title="Delete user"
                >
                  &times;
                </button>
              </div>
              <div className="card-body">
                <p className="user-bio">{user.bio}</p>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}
