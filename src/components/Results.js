import React from 'react';

const Results = ({ score, total, language, level, onRestart }) => {
  const percentage = (score / total) * 100;

  let message = '';
  let encouragement = '';

  if (percentage >= 80) {
    message = 'Excellent work!';
    encouragement = 'You\'re a language learning superstar! Keep up the great work!';
  } else if (percentage >= 60) {
    message = 'Good job!';
    encouragement = 'You\'re making great progress. Keep practicing to improve even more!';
  } else if (percentage >= 40) {
    message = 'Not bad!';
    encouragement = 'You\'re on the right track. A little more practice and you\'ll ace it next time!';
  } else {
    message = 'Keep trying!';
    encouragement = 'Learning takes time. Don\'t give up – every expert was once a beginner!';
  }

  return (
    <div className="container mt-5">
      <div className="card text-center">
        <div className="card-body">
          <h2 className="card-title mb-4">Quiz Complete!</h2>
          <h4 className="mb-3">{language} - {level}</h4>
          <h3 className="mb-3">Your Score: {score}/{total}</h3>
          <div className="progress mb-4" style={{ height: '30px' }}>
            <div
              className="progress-bar bg-success"
              role="progressbar"
              style={{ width: `${percentage}%` }}
              aria-valuenow={percentage}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              {Math.round(percentage)}%
            </div>
          </div>
          <h5 className="text-primary mb-3">{message}</h5>
          <p className="mb-4">{encouragement}</p>
          <button className="btn btn-primary btn-lg" onClick={onRestart}>
            Try Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
