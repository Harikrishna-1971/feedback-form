import { useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}\nMessage: ${message}`);
  };

  return (
    <div>
      <h2>Feedback Form</h2>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      <textarea
        placeholder="Message"
        onChange={(e) => setMessage(e.target.value)}
      />
      <br /><br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default FeedbackForm;