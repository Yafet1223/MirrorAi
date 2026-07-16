import { useState } from "react";
import { questions } from "./Questions.jsx";
import "./App.css";

function App() {
  const [answers, setAnswers] = useState({});
  const [otherText, setOtherText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
    // Reset otherText if focusArea is changed from 'Other'
    if (questionId === "focusArea" && answer !== "Other") {
      setOtherText("");
    }
  };

  // Calculate completion progress
  const answeredCount = questions.filter((q) => {
    const val = answers[q.id];
    if (q.id === "focusArea" && val === "Other") {
      return otherText.trim() !== "";
    }
    return val !== undefined && val !== "";
  }).length;
  const progressPercentage = Math.round((answeredCount / questions.length) * 100);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple validation check
    const unanswered = questions.filter((q) => {
      const val = answers[q.id];
      if (q.id === "focusArea" && val === "Other") {
        return otherText.trim() === "";
      }
      return val === undefined || val === "";
    });

    if (unanswered.length > 0) {
      setSubmitStatus("error");
      setErrorMessage("Please answer all questions before submitting.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    // Prepare submitted answers mapping
    const answersToSubmit = { ...answers };
    if (answers.focusArea === "Other") {
      answersToSubmit.focusArea = otherText;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answers: answersToSubmit,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status code ${response.status}`);
      }

      const data = await response.json();
      console.log("Success:", data);
      setSubmitStatus("success");
      // Reset form
      setAnswers({});
      setOtherText("");
    } catch (error) {
      console.error("Error submitting answers:", error);
      setSubmitStatus("error");
      setErrorMessage(error.message || "Failed to submit answers. Please check if the backend is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title-gradient">Mirror Mirror</h1>
        <p className="subtitle">Clarify your focus, routine, and accountability setup.</p>
      </header>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar-wrapper">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <div className="progress-text">
          {progressPercentage}% Complete ({answeredCount} of {questions.length} answered)
        </div>
      </div>

      {submitStatus === "success" ? (
        <div className="card success-card">
          <div className="success-icon">✓</div>
          <h2>Assessment Saved!</h2>
          <p>Your answers have been securely logged in the database.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => setSubmitStatus("idle")}
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="assessment-form">
          {questions.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined && answers[q.id] !== "";
            return (
              <div key={q.id} className={`card question-card ${isAnswered ? 'answered' : ''}`}>
                <div className="question-header">
                  <span className="question-number">0{idx + 1}</span>
                  <h3 className="question-title">{q.question}</h3>
                </div>

                <div className="question-body">
                  {/* RADIO BUTTON TYPES */}
                  {(q.type === "radio" || q.type === "radio-with-other") && (
                    <div className="options-grid">
                      {q.options.map((option) => {
                        const isSelected = answers[q.id] === option;
                        return (
                          <label 
                            key={option} 
                            className={`option-card ${isSelected ? "selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={option}
                              checked={isSelected}
                              onChange={() => handleAnswerChange(q.id, option)}
                              className="hidden-radio"
                            />
                            <div className="option-indicator"></div>
                            <span className="option-text">{option}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {/* CONDITIONAL TEXT BOX FOR OTHER */}
                  {q.type === "radio-with-other" && answers[q.id] === "Other" && (
                    <div className="conditional-input-container fade-in">
                      <label className="input-label">Please specify:</label>
                      <input
                        type="text"
                        className="form-input text-input"
                        value={otherText}
                        placeholder="What else are you working on?"
                        onChange={(e) => setOtherText(e.target.value)}
                        required
                      />
                    </div>
                  )}

                  {/* TEXTAREA TYPE */}
                  {q.type === "textarea" && (
                    <textarea
                      className="form-input textarea-input"
                      rows={3}
                      value={answers[q.id] || ""}
                      placeholder={q.placeholder}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    />
                  )}

                  {/* TEXT TYPE */}
                  {q.type === "text" && (
                    <input
                      type="text"
                      className="form-input text-input"
                      value={answers[q.id] || ""}
                      placeholder={q.placeholder}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    />
                  )}
                </div>
              </div>
            );
          })}

          {submitStatus === "error" && (
            <div className="error-alert">
              <strong>Error:</strong> {errorMessage}
            </div>
          )}

          <div className="form-actions">
            <button 
              type="submit" 
              className={`btn btn-submit ${isSubmitting ? "loading" : ""}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span> Saving...
                </>
              ) : (
                "Submit Setup"
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default App;


