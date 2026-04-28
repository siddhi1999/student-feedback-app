import { useState } from "react";
import "./App.css";

function App() {

  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState("Amy");

  const [showDependencyInfo, setShowDependencyInfo] = useState(true);  //A06 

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
      feedback,
      owner: currentUser,
    };

    setFeedbackList([...feedbackList, newFeedback]);
    
    setError("");
    setStudentName("");
    setCourse("");
    setFeedback("");

  };

  // const handleDelete = (id) => {
  //   const itemToDelete = feedbackList.find((item) => item.id === id);

  //   if (!itemToDelete) return;

  //   if (itemToDelete.owner !== currentUser) {
  //     alert("You are not allowed to delete this feedback.");
  //     return;
  //   }

  //   const updatedList = feedbackList.filter((item) => item.id !== id);
  //   setFeedbackList(updatedList);
  // };

  const handleDelete = (id) => {   //New code
    const updatedList = feedbackList.filter((item) => item.id !== id);
    setFeedbackList(updatedList);
  };

  return(
      <div className = "container">

        <div className="form-group">
          <label htmlFor="currentUser">Current User</label>
          <select
            id="currentUser"
            value={currentUser}
            onChange={(e) => setCurrentUser(e.target.value)}
          >
            <option value="Amy">Amy</option>
            <option value="Sid">Sid</option>
            <option value="John">John</option>
          </select>
        </div>

        <p><b>Logged in as:</b> {currentUser}</p>

        <h1>Student Feedback App</h1>
        <p>Students can submit feedback about a course</p>

        {error ? <p style={{color:"red"}}>{error}</p> : null}

        {showDependencyInfo && (
          <div
            style={{
              backgroundColor: "#e9f5ff",
              border: "1px solid #b6e0fe",
              padding: "16px",
              borderRadius: "8px",
              marginBottom: "20px"
            }}
          >
            <h3>A06: Vulnerable and Outdated Components</h3>
            <p>This app depends on third-party npm packages.</p>
            <p>Even if our own code is fine, an outdated dependency can create security risks.</p>
            <p>Developers use tools like npm audit to check for known package vulnerabilities.</p>
          </div>
        )}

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
                  <div 
                    dangerouslySetInnerHTML={{ __html: item.feedback}}
                  />
                  {
                    (item.owner === currentUser) && (
                      <>
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                      </>
                    )
                  }
                </div>
              ))
            )
          }
        </div>

      </div>
  )
} 

export default App;