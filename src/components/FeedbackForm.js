import React from 'react';

export default function FeedbackForm() {
  return (
    <div>
      <h2>Submit Feedback</h2>
      <label>
        Course Name:
        <select>
          <option>Select Course</option>
        </select>
      </label>
      <br />
      <label>
        Instructor Name:
        <select>
          <option>Select Instructor</option>
        </select>
      </label>
      <br />
      <label>
        Rating:
        <span>⭐⭐⭐⭐⭐</span>
      </label>
      <br />
      <label>
        Comment:
        <textarea placeholder="Write your feedback here" />
      </label>
      <br />
      <button>Submit</button>
    </div>
  );
}
