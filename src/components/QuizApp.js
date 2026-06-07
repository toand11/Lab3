import React, { Component } from 'react';
import Question from './Question';
import Score from './Score';

class QuizApp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris"
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter"
        },
        {
          id: 3,
          question: "1 + 1 = ...?",
          options: ["2", "3", "4", "5"],
          answer: "2"
        },  
        // Thêm câu hỏi khác ở đây
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false
    };
  }

  handleAnswer = (selectedOption) => {
    const { questions, currentQuestion, score } = this.state;

   
    let updatedScore = score;
    if (selectedOption === questions[currentQuestion].answer) {
      updatedScore += 1;
    }


    if (currentQuestion + 1 < questions.length) {
      this.setState({
        currentQuestion: currentQuestion + 1,
        score: updatedScore
      });
    } else {
      this.setState({
        score: updatedScore,
        quizEnd: true
      });
    }
  }

  render() {
    const { questions, currentQuestion, quizEnd, score } = this.state;

    return (
      <div>
        {quizEnd ? (
          <Score score={score} total={questions.length} />
        ) : (
          <Question 
            question={questions[currentQuestion]} 
            onAnswer={this.handleAnswer} 
          />
        )}
      </div>
    );
  }
}

export default QuizApp;