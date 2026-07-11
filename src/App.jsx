import {usestate} from react;
function App(){

  const[answers,setAnswers]=useState({});
   const handleAnswerChange = (questionId, answer) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };
  const handlesubmit=()=>{
    console.log("User Answers:",answers)
    //handles the api sends when Fast api is set
    

  }
  return(
    <div>
      <h1>Who you Really are</h1>
       <h2>Personality Assessment</h2>
        {questions.map((q) => (
        <div key={q.id}>
          <h3>{q.question}</h3>

          {q.options.map((option, index) => (
            <div key={index}>
              <label>
                <input
                  type="radio"
                  name={`question-${q.id}`}
                  value={option}
                  onChange={() =>
                    handleAnswerChange(q.id, option)
                  }
                />
                {option}
              </label>
            </div>
          ))}
        </div>
      ))}

<button onClick={handleSubmit}>
  Submit Answers
</button>
    </div>
  )
}
export default App;

