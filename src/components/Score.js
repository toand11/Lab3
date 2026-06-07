import React from 'react';
import './QuizApp.css';

class Score extends React.Component {
  render() {
    const { score } = this.props;
    return (
      <div className="quiz-container result-container">
        <h2>Your Score: {score}</h2>
        <button
          className="play-again-button"
          onClick={() => window.location.reload()}
        >
          Play Again
        </button>
      </div>
    );
  }
}

export default Score;