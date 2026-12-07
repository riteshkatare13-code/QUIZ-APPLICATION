import "./QNA.css";
import { useQuiz } from "../../context";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const QuestionAndOptions = ({quizData}) => {

  const navigate = useNavigate();


  
  const { type, quiz } = quizData;


  const { index, score, quizDispatch, selectedOption } = useQuiz();

  const handleNextQuestionClick = () => {
    localStorage.setItem("index", index + 1)
    if(index !== quiz.length - 1){
      quizDispatch({
        type: "NEXT_QUESTION"
      })
    }else{
      quizDispatch({
        type: "SUBMIT"
      })
      navigate("/result")
    }
  }

  const handleOptionClick = (optionId, isCorrect) => {
    quizDispatch({
      type: "SET_SELECTED_OPTION",
      payload: { optionId, isCorrect }
    })
  }

  const handleQuizClick = () => {
    quizDispatch({
      type:"QUIT"
    })
    navigate("/")
  }
  

  useEffect(() => {
    localStorage.setItem("option", selectedOption);
    localStorage.setItem("Score", score)
  }, [selectedOption])

  return(
    <main className="d-flex justify-center qns-main">
      <section className="question-dialog container-flex">
        <h2 className="d-flex justify-center qns-title">
          {type}
        </h2>

        <div className="qns-score">
          <span>Question: {index + 1}/{quiz && quiz.length}</span>
          <span className="score">Score: {score}</span>
        </div>

        <div className="question">
          <span>Q{index + 1}: {quiz && quiz[index].question}</span>
        </div>

        <div className="options-box">
          {
            quiz && quiz[index].options.map(({ id, option, isCorrect }) => (
              <button
                key={id}
                disabled={Boolean(selectedOption)}
                className={`button option d-flex justify-center ${
                  selectedOption && isCorrect ? "Success" : ""
                } ${selectedOption && selectedOption === id && !isCorrect ? "error" : ""}`}
                onClick={() => handleOptionClick(id, isCorrect)}
              >
                {option}
              </button>
            ))
          }

        </div>

        <div className="nxt-btn-container">
          <div className="d-flex gap">
            <button className="play-btn button btn-secondary cursor" onClick={handleQuizClick}>Quit</button>
            <button className="nxt-qstn play-now-btn button btn-primary cursor" onClick={handleNextQuestionClick}>
              {
                index === quiz.length - 1 ? "Submit" : "Next Question"
              }
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}