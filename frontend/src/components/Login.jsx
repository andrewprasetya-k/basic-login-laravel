import React, { useState } from 'react';
import axios from 'axios';

function Login({ goToRegister }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8000/api/login', {
        name,
        password,
      }, {
        headers: { 'Content-Type': 'application/json' },
      });

      alert('Login success!');
      console.log(response.data);
    } catch (error) {
      console.error(error.response?.data);
      alert('Login failed: ' + (error.response?.data.message || 'Unknown error'));
    }
  };

  return (
    <div className="p-4 max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="bg-green-500 text-white p-2 rounded w-full">Login</button>
      </form>
      <p className="mt-4 text-sm">Don't have an account? <button onClick={goToRegister} className="text-blue-500 underline">Register</button></p>
    </div>
  );
}

export default Login;
