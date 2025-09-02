import React, { useState, useContext } from 'react';
import { UserContext } from './UserContext';
import { useNavigate } from 'react-router-dom';

export default function UseForm({ onResetQuiz }) {
  const [inputName, setInputName] = useState('');
  const { setName } = useContext(UserContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (inputName.trim()) {
      setName(inputName);

      onResetQuiz();
      navigate('/quiz');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="labelName">
        Name:
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Enter your name"
          required
        />
      </label>
      <button type="submit">Start Quiz</button>
    </form>
  );
}
