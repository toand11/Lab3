import React from 'react';
import './QuizApp.css';

class Question extends React.Component {
  render() {
    const { question, onAnswer } = this.props;
    return (
      <div className="quiz-container">
        <div className="question-text">{question.question}</div>
        <div className="options-container">
          {question.options.map((option) => (
            <button
              key={option}
              className="option-button"
              onClick={() => onAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

export default Question;