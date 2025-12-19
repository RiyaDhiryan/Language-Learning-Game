import React, { useState } from 'react';
import Home from './components/Home';
import LevelSelect from './components/LevelSelect';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [score, setScore] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setCurrentView('level');
  };

  const handleLevelSelect = (level) => {
    setSelectedLevel(level);
    setCurrentView('quiz');
  };

  const handleQuizComplete = (finalScore, total) => {
    setScore(finalScore);
    setTotalAttempted(total);
    setCurrentView('results');
  };

  const handleQuitQuiz = (currentScore, attempted) => {
    setScore(currentScore);
    setTotalAttempted(attempted);
    setCurrentView('results');
  };

  const handleRestart = () => {
    setCurrentView('home');
    setSelectedLanguage('');
    setSelectedLevel('');
    setScore(0);
  };

  return (
    <div className="App">
      <div className="content">
        {currentView === 'home' && <Home onLanguageSelect={handleLanguageSelect} />}
        {currentView === 'level' && <LevelSelect onLevelSelect={handleLevelSelect} />}
        {currentView === 'quiz' && (
          <Quiz
            language={selectedLanguage}
            level={selectedLevel}
            onComplete={handleQuizComplete}
            onQuit={handleQuitQuiz}
          />
        )}
        {currentView === 'results' && (
          <Results
            score={score}
            total={totalAttempted}
            language={selectedLanguage}
            level={selectedLevel}
            onRestart={handleRestart}
          />
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;
