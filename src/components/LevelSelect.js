import React from 'react';

const LevelSelect = ({ onLevelSelect }) => {
  const levels = ['Beginner', 'Intermediate', 'Hard'];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Select Difficulty Level</h2>
      <div className="row justify-content-center">
        {levels.map((level) => (
          <div key={level} className="col-md-4 mb-3">
            <button
              className="btn btn-secondary text-white btn-lg w-100"
              onClick={() => onLevelSelect(level)}
            >
              {level}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LevelSelect;
