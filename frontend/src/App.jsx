import React, { useState } from 'react';
import Register from './components/Register';

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {!showLogin ? (
        <Register goToLogin={() => setShowLogin(true)} />
      ) : (
        <div className="p-4 text-center">
          <h2 className="text-2xl mb-4">Login Page</h2>
          <button onClick={() => setShowLogin(false)} className="text-blue-600 underline">Back to Register</button>
        </div>
      )}
    </div>
  );
}

export default App;
