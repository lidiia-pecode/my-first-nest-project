const API_URL = 'http://localhost:3000';

export async function getUsers() {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
}
export async function getUserById(id) {
  const res = await fetch(`${API_URL}/users/${id}`);
  return res.json();
}

export async function createUser(user) {
  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  });
  return res.json();
}

export async function deleteUser(id) {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
  });
  return res.json();
}
