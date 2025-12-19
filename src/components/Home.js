import React from 'react';

const Home = ({ onLanguageSelect }) => {
  const languages = [
    { name: 'English', icon: 'fas fa-language', color: 'btn-primary' },
    { name: 'Hindi', icon: 'fas fa-om', color: 'btn-success' },
    { name: 'French', icon: 'fas fa-coffee', color: 'btn-warning' },
    { name: 'Spanish', icon: 'fas fa-pepper-hot', color: 'btn-danger' }
  ];

  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-gradient mb-3">
          <i className="fas fa-language me-3"></i>
          Language Learning Game
        </h1>
        <p style={{color:'yellow',fontSize:20}}>Choose a language to start your learning adventure!</p>
      </div>
      <div className="row justify-content-center g-4">
        {languages.map((lang) => (
          <div key={lang.name} className="col-md-3">
            <div className="card language-card h-100 border-0 shadow-lg hover-lift">
              <div className="card-body text-center p-4">
                <div className={`icon-circle ${lang.color} mb-3`}>
                  <i className={`${lang.icon} fa-3x text-dark`}></i>
                </div>
                <h5 className="card-title fw-bold">{lang.name}</h5>
                <button
                  className={`btn ${lang.color} btn-lg w-100 rounded-pill fw-bold`}
                  onClick={() => onLanguageSelect(lang.name)}
                >
                  Start Learning <i className="fas fa-arrow-right ms-2"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
