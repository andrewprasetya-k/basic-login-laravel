import React, { useState } from 'react';
import axios from 'axios';

function Register({ goToLogin }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/register', {
        name,
        password,
        address
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      alert('Register success!');
      console.log(response.data);
      goToLogin();  // Ganti ke halaman login
    } catch (error) {
      console.error('Register error:', error.response?.data);
      alert('Register failed: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">Register</button>
      </form>
      <p className="mt-4 text-sm text-center">
        Already have an account?{' '}
        <button onClick={goToLogin} className="text-blue-600 underline">Login</button>
      </p>
    </div>
  );
}

export default Register;
