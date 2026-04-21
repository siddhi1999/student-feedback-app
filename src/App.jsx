import { useState } from "react";
import "./App.css";

function App() {

  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!studentName.trim() || !course.trim() || !feedback.trim()) {
      setError("Please fill in all fields!");
      return;
    }

    if (studentName.length > 30) {
      setError("Student name must be 30 characters or less!");
      return;
    }

    if (feedback.length < 5 || feedback.length > 200) {
      setError("Feedback must be between 5 and 200 characters!");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      studentName,
      course,
      feedback
    };

    setFeedbackList([...feedbackList, newFeedback]);
    
    setError("");
    setStudentName("");
    setCourse("");
    setFeedback("");

  };

  return(
      <div className = "container">
        <h1>Student Feedback App</h1>
        <p>Students can submit feedback about a course</p>

        {error ? <p style={{color:"red"}}>{error}</p> : null}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input 
              id="studentName" 
              type="text" 
              placeholder="Enter your Name" 
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="course">select a course</label>
            <select 
              id="course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">Select a course</option>
              <option value="Concept and Tools">Concept and Tools</option>
              <option value="Applied Cloud Computing">Applied Cloud Computing</option>
              <option value="Project Management">Project Management</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="feedback">Feedback</label>
            <textarea 
              id="feedback" 
              placeholder="Write feedback here (Length from 5 upto 200)"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>
          </div>
          <button type="submit">Submit Feedback</button>
        </form>

        <div className="feedback-list">
          <h2>Submitted Feedback</h2>
          {
            feedbackList.length === 0 ? (
              <p>No Feedback Submitted</p> 
            ) : (
              feedbackList.map((item) => (
                <div key={item.id} className="feedback-card">
                  <h3>{item.studentName}</h3>
                  <p><b>Course:</b> {item.course}</p>
                  <p><b>Feedback:</b> {item.feedback}</p>
                </div>
              ))
            )
          }
        </div>

      </div>
  )
} 

export default App;