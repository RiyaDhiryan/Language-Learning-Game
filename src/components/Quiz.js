import React, { useState, useEffect, useRef } from 'react';
import questions from '../data/questions';

const Quiz = ({ language, level, onComplete, onQuit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const scoreRef = useRef(0);

  useEffect(() => {
    setQuizQuestions(questions[language][level]);
  }, [language, level]);

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
    if (index === quizQuestions[currentQuestionIndex].answer) {
      scoreRef.current += 1;
      setScore(prevScore => prevScore + 1);
    }
    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        onComplete(scoreRef.current, quizQuestions.length);
      }
    }, 2000);
  };

  if (quizQuestions.length === 0) return <div>Loading...</div>;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">{language} - {level} Quiz</h2>
      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title mb-0">Question {currentQuestionIndex + 1} of {quizQuestions.length}</h5>
            <button className="btn btn-outline-danger" onClick={() => onQuit(scoreRef.current, currentQuestionIndex + 1)}>Quit Quiz</button>
          </div>
          <div className="progress mb-3">
            <div
              className="progress-bar bg-success"
              role="progressbar"
              style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
              aria-valuenow={currentQuestionIndex + 1}
              aria-valuemin="0"
              aria-valuemax={quizQuestions.length}
            ></div>
          </div>
          <p className="card-text">{currentQuestion.question}</p>
          <div className="row">
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="col-md-6 mb-2">
                <button
                  className={`btn btn-outline-primary w-100 ${
                    showResult && index === currentQuestion.answer ? 'btn-success' :
                    showResult && index === selectedAnswer && index !== currentQuestion.answer ? 'btn-danger' : ''
                  }`}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                >
                  {option}
                </button>
              </div>
            ))}
          </div>
          {showResult && (
            <div className="mt-3">
              <p className={selectedAnswer === currentQuestion.answer ? 'text-success' : 'text-danger'}>
                {selectedAnswer === currentQuestion.answer ? 'Correct!' : `Wrong! The correct answer is: ${currentQuestion.options[currentQuestion.answer]}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
