// src/NameForm.jsx
import React, { useState } from 'react';

function NameForm() {
  const [inputName, setInputName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    setSubmittedName(inputName);
    setInputName('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Enter Your Name</h2>
      <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-4">
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Your name"
          className="px-4 py-2 border border-gray-300 rounded w-64"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>

      {submittedName && (
        <p className="mt-6 text-lg text-gray-800">
          Submitted Name: <span className="font-bold">{submittedName}</span>
        </p>
      )}
    </div>
  );
}

export default NameForm;
